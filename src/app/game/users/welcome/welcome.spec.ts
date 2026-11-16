import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { Subject } from 'rxjs';
import { UsersService } from '../users.service';
import { User } from '../users.types';
import { Welcome } from './welcome';

describe('Welcome', () => {
  let registered: Subject<User>;
  let register: ReturnType<typeof vi.fn>;
  let navigate: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    registered = new Subject<User>();
    register = vi.fn(() => registered.asObservable());
    TestBed.configureTestingModule({
      imports: [Welcome],
      providers: [provideRouter([]), { provide: UsersService, useValue: { register } }],
    });
    navigate = vi.spyOn(TestBed.inject(Router), 'navigate').mockResolvedValue(true);
  });

  function render() {
    const fixture = TestBed.createComponent(Welcome);
    fixture.detectChanges();
    return fixture;
  }

  function button(fixture: ReturnType<typeof render>, label: string): HTMLButtonElement {
    const buttons = [...(fixture.nativeElement as HTMLElement).querySelectorAll('button')];
    return buttons.find((b) => b.textContent?.includes(label))!;
  }

  it.each([
    ['Giocatore', 'player', '/game/sheet'],
    ['Master', 'master', '/game/initiative'],
  ])('choosing %s registers the role and opens %s', (label, role, path) => {
    const fixture = render();

    button(fixture, label).click();
    registered.next({ id: 1, userId: 'u1', roles: [role] });

    expect(register).toHaveBeenCalledExactlyOnceWith(role);
    expect(navigate).toHaveBeenCalledExactlyOnceWith([path]);
  });

  it('disables both choices while registering', () => {
    const fixture = render();

    button(fixture, 'Giocatore').click();
    fixture.detectChanges();

    expect(button(fixture, 'Giocatore').disabled).toBe(true);
    expect(button(fixture, 'Master').disabled).toBe(true);
  });

  it('shows an error and re-enables the choices when registration fails', () => {
    const fixture = render();

    button(fixture, 'Master').click();
    registered.error(new Error('down'));
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('Impossibile completare la registrazione');
    expect(button(fixture, 'Master').disabled).toBe(false);
    expect(navigate).not.toHaveBeenCalled();
  });
});
