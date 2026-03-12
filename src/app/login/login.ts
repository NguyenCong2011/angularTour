import { Component } from '@angular/core';
import { HttpClientModule } from '@angular/common/http';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-login',
  imports: [FormsModule, CommonModule, HttpClientModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  username = '';
  password = '';
  errorMessagee = '';

  constructor(private http: HttpClient, private router: Router) { }

  login() {
    this.http.post('/api/login', {
      username: this.username,
      password: this.password
    }, { withCredentials: true })
      .subscribe({
        next: (res) => {
          console.log('SUCCESS', res);
          this.errorMessagee = '';
          this.router.navigate(['/']);
        },
        error: (err) => {
          console.log('mày bị lỗi rồi', err);
          this.errorMessagee = 'Sai tài khoản hoặc mật khẩu';
        }
      });
  }
}

