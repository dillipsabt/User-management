import * as UsersActions from './users.actions';
import { initialUsersState, usersReducer } from './users.reducer';
import { User } from './user.model';

describe('usersReducer', () => {
  const user: User = { id: 1, username: 'Ava Stone', email: 'ava@example.com', jobRole: 'qa' };

  it('tracks loading and loaded records', () => {
    const loading = usersReducer(initialUsersState, UsersActions.loadUsers());
    expect(loading.loading).toBeTrue();
    const loaded = usersReducer(loading, UsersActions.loadUsersSuccess({ users: [user] }));
    expect(loaded.users).toEqual([user]);
    expect(loaded.loaded).toBeTrue();
    expect(loaded.loading).toBeFalse();
  });

  it('adds, updates, and removes users immutably', () => {
    const added = usersReducer(initialUsersState, UsersActions.addUserSuccess({ user }));
    const updatedUser = { ...user, username: 'Ava Reed' };
    const updated = usersReducer(added, UsersActions.updateUserSuccess({ user: updatedUser }));
    const removed = usersReducer(updated, UsersActions.deleteUserSuccess({ id: user.id }));
    expect(updated.users[0].username).toBe('Ava Reed');
    expect(removed.users).toEqual([]);
  });
});
