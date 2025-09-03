import { Component, OnInit } from '@angular/core';

import { CommonModule } from '@angular/common';
import { UsersService } from '../../services/users-service';
import { Iuser } from '../../interfaces/iuser';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-users',
  standalone: true,
  imports: [CommonModule, TranslateModule],
  templateUrl: './users.component.html',
  styleUrls: ['./users.component.css'],
})
export class UsersComponent implements OnInit {
  users: Iuser[] = [];
  error = '';

  constructor(private usersService: UsersService) {}
  ngOnInit(): void {
    this.usersService.getAllusers().subscribe({
      next: (res) => {
        this.users = res;
      },
      error: (err) => {
        console.error(err);
        alert('something wrong');
      },
    });
  }
}
