import { createReducer, on } from '@ngrx/store';
import * as AuthActions from './auth.actions';

export interface AuthState {
  username: string | null;
  loading: boolean;
  error: string | null;
}

export const initialAuthState: AuthState = {
  username: localStorage.getItem('user-management-session'),
  loading: false,
  error: null,
};

export const authReducer = createReducer(
  initialAuthState,
  on(AuthActions.login, (state) => ({ ...state, loading: true, error: null })),
  on(AuthActions.loginSuccess, (_, { username }) => ({ username, loading: false, error: null })),
  on(AuthActions.loginFailure, (state, { error }) => ({ ...state, loading: false, error })),
  on(AuthActions.logout, () => ({ username: null, loading: false, error: null }))
);
