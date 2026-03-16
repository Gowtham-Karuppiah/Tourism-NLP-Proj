import { Injectable } from '@angular/core';

export interface UserAccount {
  username: string;
  email: string;
  password: string;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private usersKey = 'travelhub_users';
  private activeKey = 'travelhub_current_user';

  getRegisteredUsers(): UserAccount[] {
    const data = localStorage.getItem(this.usersKey);
    if (!data) return [];
    try {
      return JSON.parse(data) as UserAccount[];
    } catch {
      return [];
    }
  }

  saveRegisteredUsers(users: UserAccount[]) {
    localStorage.setItem(this.usersKey, JSON.stringify(users));
  }

  register(account: UserAccount): { success: boolean; message: string } {
    const users = this.getRegisteredUsers();
    if (users.some(u => u.email.toLowerCase() === account.email.toLowerCase())) {
      return { success: false, message: 'Email already registered. Please login.' };
    }
    users.push(account);
    this.saveRegisteredUsers(users);
    this.setCurrentUser(account);
    return { success: true, message: 'Registration successful.' };
  }

  login(email: string, password: string): { success: boolean; message: string } {
    const users = this.getRegisteredUsers();
    const user = users.find(u => u.email.toLowerCase() === email.toLowerCase() && u.password === password);
    if (!user) {
      return { success: false, message: 'Invalid email or password.' };
    }
    this.setCurrentUser(user);
    return { success: true, message: 'Login successful.' };
  }

  getCurrentUser(): UserAccount | null {
    const data = localStorage.getItem(this.activeKey);
    if (!data) return null;
    try {
      return JSON.parse(data) as UserAccount;
    } catch {
      return null;
    }
  }

  setCurrentUser(user: UserAccount) {
    localStorage.setItem(this.activeKey, JSON.stringify(user));
  }

  logout() {
    localStorage.removeItem(this.activeKey);
  }
}
