// src/app/Users/users/users.module.ts
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UsersPage } from './users.page';
@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    UsersPage,
    // Import UserModule để dùng UserComponent
  ]
})
export class UsersModule {}
