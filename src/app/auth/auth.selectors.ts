import { createFeatureSelector, createSelector } from '@ngrx/store';
import { AuthState } from './auth.reducer';

export const selectAuthState = createFeatureSelector<AuthState>('auth');
export const selectUsername = createSelector(selectAuthState, ({ username }) => username);
export const selectIsAuthenticated = createSelector(selectUsername, (username) => Boolean(username));
export const selectAuthLoading = createSelector(selectAuthState, ({ loading }) => loading);
export const selectAuthError = createSelector(selectAuthState, ({ error }) => error);
