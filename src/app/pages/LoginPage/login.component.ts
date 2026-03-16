import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  mode: 'login' | 'register' = 'login';

  username = '';
  email = '';
  password = '';
  message = '';
  error = '';

  constructor(private authService: AuthService, private router: Router) {
    if (this.authService.getCurrentUser()) {
      this.router.navigate(['/']);
    }
  }

  switchMode(newMode: 'login' | 'register') {
    this.mode = newMode;
    this.error = '';
    this.message = '';
  }

  submit() {
    this.error = '';
    this.message = '';
    if (this.mode === 'register') {
      if (!this.username.trim() || !this.email.trim() || !this.password.trim()) {
        this.error = 'Please fill all fields.';
        return;
      }
      const result = this.authService.register({ username: this.username.trim(), email: this.email.trim(), password: this.password });
      if (!result.success) {
        this.error = result.message;
        return;
      }
      this.message = 'Registration successful! Redirecting to booking...';
      setTimeout(() => this.router.navigate(['/booking']), 1000);
    } else {
      if (!this.email.trim() || !this.password.trim()) {
        this.error = 'Please enter your email and password.';
        return;
      }
      const result = this.authService.login(this.email.trim(), this.password);
      if (!result.success) {
        this.error = result.message;
        return;
      }
      this.message = 'Login successful! Redirecting to booking...';
      setTimeout(() => this.router.navigate(['/booking']), 1000);
    }
  }
}
