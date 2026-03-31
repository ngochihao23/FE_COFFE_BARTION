import { Component, OnInit } from '@angular/core';
import { UserService } from '../Service/user.service.'// điều chỉnh lại đúng đường dẫn nếu khác

@Component({
  selector: 'app-user',
  templateUrl: './user.component.html',
  styleUrls: ['./user.component.css']
})
export class UserComponent implements OnInit {
  users: any[] = [];
  searchText: string = '';

  constructor(private userService: UserService) {}

  ngOnInit() {
    this.users = this.userService.getUsers();
  }

  get filteredUsers() {
    const keyword = this.searchText?.toLowerCase() || '';
    return this.users.filter(user =>
      user.username.toLowerCase().includes(keyword) ||
      user.fullname.toLowerCase().includes(keyword) ||
      user.email.toLowerCase().includes(keyword)
    );
  }

  onAddUser() {
    console.log('Add user');
  }

  onEditUser() {
    console.log('Edit user');
  }

  onDeleteUser() {
    console.log('Delete user');
  }
}
