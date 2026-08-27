import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { delay, map, tap } from 'rxjs';
import * as AuthActions from './auth.actions';

@Injectable()
export class AuthEffects {
  login$ = createEffect(() => this.actions$.pipe(
    ofType(AuthActions.login),
    delay(250),
    map(({ username, password }) => username === 'admin' && password === 'admin123'
      ? AuthActions.loginSuccess({ username })
      : AuthActions.loginFailure({ error: 'Incorrect username or password.' }))
  ));

  loginSuccess$ = createEffect(() => this.actions$.pipe(
    ofType(AuthActions.loginSuccess),
    tap(({ username }) => {
      localStorage.setItem('user-management-session', username);
      this.router.navigateByUrl('/users');
    })
  ), { dispatch: false });

  logout$ = createEffect(() => this.actions$.pipe(
    ofType(AuthActions.logout),
    tap(() => {
      localStorage.removeItem('user-management-session');
      this.router.navigateByUrl('/login');
    })
  ), { dispatch: false });

  constructor(private actions$: Actions, private router: Router) {}
}
