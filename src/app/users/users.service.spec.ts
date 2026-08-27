import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { User } from './user.model';
import { UsersService } from './users.service';

describe('UsersService', () => {
  let service: UsersService;
  let controller: HttpTestingController;
  const user: User = { id: 3, username: 'Sam Lee', email: 'sam@example.com', jobRole: 'tech' };

  beforeEach(() => {
    TestBed.configureTestingModule({ imports: [HttpClientTestingModule] });
    service = TestBed.inject(UsersService);
    controller = TestBed.inject(HttpTestingController);
  });

  afterEach(() => controller.verify());

  it('reads the collection and an individual user', () => {
    service.getUsers().subscribe((users) => expect(users).toEqual([user]));
    controller.expectOne('http://localhost:3000/users').flush([user]);
    service.getUser(3).subscribe((result) => expect(result).toEqual(user));
    controller.expectOne('http://localhost:3000/users/3').flush(user);
  });

  it('sends create, update, and delete requests', () => {
    service.createUser({ username: user.username, email: user.email, jobRole: user.jobRole }).subscribe();
    controller.expectOne({ method: 'POST', url: 'http://localhost:3000/users' }).flush(user);
    service.updateUser(user.id, { username: 'Sam Reed', email: user.email, jobRole: user.jobRole }).subscribe();
    controller.expectOne({ method: 'PUT', url: 'http://localhost:3000/users/3' }).flush(user);
    service.deleteUser(user.id).subscribe();
    controller.expectOne({ method: 'DELETE', url: 'http://localhost:3000/users/3' }).flush(null);
    expect(service).toBeTruthy();
  });
});
