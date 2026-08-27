import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReactiveFormsModule } from '@angular/forms';
import { provideMockStore } from '@ngrx/store/testing';
import { LoginComponent } from './login.component';

describe('LoginComponent', () => {
  let component: LoginComponent;
  let fixture: ComponentFixture<LoginComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [ReactiveFormsModule],
      declarations: [LoginComponent],
      providers: [provideMockStore()]
    });
    fixture = TestBed.createComponent(LoginComponent);
    component = fixture.componentInstance;
  });

  it('marks invalid credentials as invalid', () => {
    component.loginForm.setValue({ username: 'a', password: 'x' });
    component.submit();
    expect(component.loginForm.invalid).toBeTrue();
    expect(component.loginForm.controls.username.touched).toBeTrue();
  });

  it('accepts valid mock credentials', () => {
    component.loginForm.setValue({ username: 'admin', password: 'admin123' });
    expect(component.loginForm.valid).toBeTrue();
  });
});
