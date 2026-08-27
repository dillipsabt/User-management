import { createAction, props } from '@ngrx/store';
import { User, UserPayload } from './user.model';

export const loadUsers = createAction('[Users] Load');
export const loadUsersSuccess = createAction('[Users] Load Success', props<{ users: User[] }>());
export const loadUsersFailure = createAction('[Users] Load Failure', props<{ error: string }>());
export const addUser = createAction('[Users] Add', props<{ user: UserPayload }>());
export const addUserSuccess = createAction('[Users] Add Success', props<{ user: User }>());
export const updateUser = createAction('[Users] Update', props<{ id: number; changes: UserPayload }>());
export const updateUserSuccess = createAction('[Users] Update Success', props<{ user: User }>());
export const deleteUser = createAction('[Users] Delete', props<{ id: number }>());
export const deleteUserSuccess = createAction('[Users] Delete Success', props<{ id: number }>());
export const userMutationFailure = createAction('[Users] Mutation Failure', props<{ error: string }>());
