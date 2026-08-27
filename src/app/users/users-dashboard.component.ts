import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import * as AuthActions from '../auth/auth.actions';
import { User, JobRole } from './user.model';
import * as UsersActions from './users.actions';
import { selectAllUsers, selectUsersError, selectUsersLoading, selectUsersSaving } from './users.selectors';

@Component({
  selector: 'app-users-dashboard',
  templateUrl: './users-dashboard.component.html',
  styleUrls: ['./users-dashboard.component.css']
})
export class UsersDashboardComponent implements OnInit {
  readonly users$: Observable<User[]> = this.store.select(selectAllUsers);
  readonly loading$ = this.store.select(selectUsersLoading);
  readonly saving$ = this.store.select(selectUsersSaving);
  readonly error$ = this.store.select(selectUsersError);
  readonly roles: JobRole[] = ['tech', 'id', 'gd', 'qa'];
  showForm = false;
  editingUser: User | null = null;
  searchTerm = '';
  userForm = this.formBuilder.group({
    username: ['', [Validators.required, Validators.minLength(3)]],
    email: ['', [Validators.required, Validators.email]],
    jobRole: ['tech' as JobRole, Validators.required]
  });

  constructor(private formBuilder: FormBuilder, private store: Store) {}

  ngOnInit(): void { this.store.dispatch(UsersActions.loadUsers()); }

  openCreate(): void { this.editingUser = null; this.userForm.reset({ username: '', email: '', jobRole: 'tech' }); this.showForm = true; }
  openEdit(user: User): void { this.editingUser = user; this.userForm.setValue({ username: user.username, email: user.email, jobRole: user.jobRole }); this.showForm = true; }
  closeForm(): void { this.showForm = false; this.editingUser = null; }
  save(): void {
    if (this.userForm.invalid) { this.userForm.markAllAsTouched(); return; }
    const user = this.userForm.getRawValue() as { username: string; email: string; jobRole: JobRole };
    if (this.editingUser) this.store.dispatch(UsersActions.updateUser({ id: this.editingUser.id, changes: user }));
    else this.store.dispatch(UsersActions.addUser({ user }));
    this.closeForm();
  }
  remove(user: User): void { if (confirm(`Remove ${user.username} from the workspace?`)) this.store.dispatch(UsersActions.deleteUser({ id: user.id })); }
  logout(): void { this.store.dispatch(AuthActions.logout()); }
  filteredUsers(users: User[]): User[] { const term = this.searchTerm.trim().toLowerCase(); return term ? users.filter((user) => `${user.username} ${user.email} ${user.jobRole}`.toLowerCase().includes(term)) : users; }
}
