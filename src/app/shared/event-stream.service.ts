import { inject, Injectable } from '@angular/core';
import { firstValueFrom, Observable, Subscriber } from 'rxjs';
import { AuthService } from '../auth/auth.service';

const RECONNECT_DELAY_MS = 3000;

/**
 * Reads a Server-Sent Events endpoint with fetch, since EventSource cannot send the
 * Authorization header. Reconnects on failure and refreshes the access token on 401.
 */
@Injectable({ providedIn: 'root' })
export class EventStreamService {
  private authService = inject(AuthService);

  connect<T>(url: string): Observable<T> {
    return new Observable<T>((subscriber) => {
      const controller = new AbortController();

      this.reconnectLoop(url, subscriber, controller.signal);

      return () => controller.abort();
    });
  }

  private async reconnectLoop<T>(
    url: string,
    subscriber: Subscriber<T>,
    signal: AbortSignal,
  ): Promise<void> {
    while (!signal.aborted) {
      try {
        await this.streamOnce(url, subscriber, signal);
      } catch {
        // connection lost, request failed, or re-authentication failed: retry below
      }
      await this.wait(RECONNECT_DELAY_MS, signal);
    }
  }

  private async streamOnce<T>(
    url: string,
    subscriber: Subscriber<T>,
    signal: AbortSignal,
  ): Promise<void> {
    let response = await this.request(url, signal);

    if (response.status === 401) {
      await firstValueFrom(this.authService.refresh());
      response = await this.request(url, signal);
    }

    if (!response.ok || !response.body) {
      throw new Error(`Stream request to ${url} failed with status ${response.status}`);
    }

    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    let buffer = '';

    for (;;) {
      const { value, done } = await reader.read();
      if (done) return;

      buffer += decoder.decode(value, { stream: true });

      let separatorIndex: number;
      while ((separatorIndex = buffer.indexOf('\n\n')) !== -1) {
        const rawEvent = buffer.slice(0, separatorIndex);
        buffer = buffer.slice(separatorIndex + 2);

        const dataLine = rawEvent.split('\n').find((line) => line.startsWith('data:'));
        if (!dataLine) continue;

        subscriber.next(JSON.parse(dataLine.slice('data:'.length).trim()));
      }
    }
  }

  private request(url: string, signal: AbortSignal): Promise<Response> {
    return fetch(url, {
      headers: { Authorization: `Bearer ${this.authService.getAccessToken()}` },
      cache: 'no-store',
      signal,
    });
  }

  private wait(ms: number, signal: AbortSignal): Promise<void> {
    return new Promise((resolve) => {
      const timeout = setTimeout(resolve, ms);
      signal.addEventListener('abort', () => {
        clearTimeout(timeout);
        resolve();
      });
    });
  }
}
