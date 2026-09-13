import { inject, Injectable } from '@angular/core';
import { firstValueFrom, Observable, Subscriber } from 'rxjs';
import { environment } from 'src/environments/environment';
import { AuthService } from '../../auth/auth.service';
import { InitiativeItem } from './initiative.types';

const RECONNECT_DELAY_MS = 3000;

@Injectable({ providedIn: 'root' })
export class InitiativeStreamService {
  private apiUrl = environment.beApiUrl;
  private authService = inject(AuthService);

  connect(): Observable<InitiativeItem[]> {
    return new Observable<InitiativeItem[]>((subscriber) => {
      const controller = new AbortController();

      this.reconnectLoop(subscriber, controller.signal);

      return () => controller.abort();
    });
  }

  private async reconnectLoop(
    subscriber: Subscriber<InitiativeItem[]>,
    signal: AbortSignal,
  ): Promise<void> {
    while (!signal.aborted) {
      try {
        await this.streamOnce(subscriber, signal);
      } catch {
        // connection lost, request failed, or re-authentication failed: retry below
      }
      await this.wait(RECONNECT_DELAY_MS, signal);
    }
  }

  private async streamOnce(
    subscriber: Subscriber<InitiativeItem[]>,
    signal: AbortSignal,
  ): Promise<void> {
    let response = await this.request(signal);

    if (response.status === 401) {
      await firstValueFrom(this.authService.refresh());
      response = await this.request(signal);
    }

    if (!response.ok || !response.body) {
      throw new Error(`Initiative stream request failed with status ${response.status}`);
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

  private request(signal: AbortSignal): Promise<Response> {
    return fetch(`${this.apiUrl}/initiative/stream`, {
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
