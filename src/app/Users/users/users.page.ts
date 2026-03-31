// src/app/Users/users/users.page.ts
import { Component } from '@angular/core';
import {UserComponent} from "./user.component.service";

@Component({
  selector: 'app-users-page',
  template: `
    <app-user></app-user>`,
  imports: [
    UserComponent
  ],
  styleUrls: ['./users.page.css']
})
export class UsersPage {}
