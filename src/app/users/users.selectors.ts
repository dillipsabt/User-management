import { createFeatureSelector, createSelector } from '@ngrx/store';
import { UsersState } from './users.reducer';

export const selectUsersState = createFeatureSelector<UsersState>('users');
export const selectAllUsers = createSelector(selectUsersState, ({ users }) => users);
export const selectUsersLoading = createSelector(selectUsersState, ({ loading }) => loading);
export const selectUsersLoaded = createSelector(selectUsersState, ({ loaded }) => loaded);
export const selectUsersSaving = createSelector(selectUsersState, ({ saving }) => saving);
export const selectUsersError = createSelector(selectUsersState, ({ error }) => error);
