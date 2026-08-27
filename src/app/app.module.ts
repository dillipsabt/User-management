import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { EffectsModule } from '@ngrx/effects';
import { StoreModule } from '@ngrx/store';
import { StoreDevtoolsModule } from '@ngrx/store-devtools';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { AuthEffects } from './auth/auth.effects';
import { LoginComponent } from './auth/login.component';
import { authReducer } from './auth/auth.reducer';
import { UsersDashboardComponent } from './users/users-dashboard.component';
import { UsersEffects } from './users/users.effects';
import { usersReducer } from './users/users.reducer';

@NgModule({
  declarations: [
    AppComponent,
    LoginComponent,
    UsersDashboardComponent
  ],
  imports: [
    BrowserModule,
    HttpClientModule,
    FormsModule,
    ReactiveFormsModule,
    AppRoutingModule,
    StoreModule.forRoot({ auth: authReducer, users: usersReducer }),
    EffectsModule.forRoot([AuthEffects, UsersEffects]),
    StoreDevtoolsModule.instrument({ maxAge: 25 })
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
