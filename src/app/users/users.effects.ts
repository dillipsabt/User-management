import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { catchError, exhaustMap, map, mergeMap, of } from 'rxjs';
import * as UsersActions from './users.actions';
import { UsersService } from './users.service';

@Injectable()
export class UsersEffects {
  loadUsers$ = createEffect(() => this.actions$.pipe(
    ofType(UsersActions.loadUsers),
    exhaustMap(() => this.usersService.getUsers().pipe(
      map((users) => UsersActions.loadUsersSuccess({ users })),
      catchError(() => of(UsersActions.loadUsersFailure({ error: 'Unable to load users. Ensure the local API is running.' })))
    ))
  ));

  addUser$ = createEffect(() => this.actions$.pipe(
    ofType(UsersActions.addUser),
    mergeMap(({ user }) => this.usersService.createUser(user).pipe(
      map((createdUser) => UsersActions.addUserSuccess({ user: createdUser })),
      catchError(() => of(UsersActions.userMutationFailure({ error: 'Unable to create the user. Please try again.' })))
    ))
  ));

  updateUser$ = createEffect(() => this.actions$.pipe(
    ofType(UsersActions.updateUser),
    mergeMap(({ id, changes }) => this.usersService.updateUser(id, changes).pipe(
      map((user) => UsersActions.updateUserSuccess({ user })),
      catchError(() => of(UsersActions.userMutationFailure({ error: 'Unable to update the user. Please try again.' })))
    ))
  ));

  deleteUser$ = createEffect(() => this.actions$.pipe(
    ofType(UsersActions.deleteUser),
    mergeMap(({ id }) => this.usersService.deleteUser(id).pipe(
      map(() => UsersActions.deleteUserSuccess({ id })),
      catchError(() => of(UsersActions.userMutationFailure({ error: 'Unable to delete the user. Please try again.' })))
    ))
  ));

  constructor(private actions$: Actions, private usersService: UsersService) {}
}
