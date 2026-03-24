import { Injectable } from '@angular/core';
import { initializeApp, getApp, getApps } from 'firebase/app';
import { 
  getAuth, 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword, 
  signOut,
  onAuthStateChanged,
  signInWithPopup,
  GoogleAuthProvider,
  User 
} from 'firebase/auth';
import { environment } from '../../environments/environment';

export interface UserAccount {
  username: string;
  email: string;
  uid: string;
}

interface LocalUserAccount extends UserAccount {
  password: string;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly sessionKey = 'auth_session';
  private readonly usersKey = 'localUsers';
  private activeUser: UserAccount | null = null;
  private readonly firebaseEnabled = Boolean(
    environment.firebase.apiKey &&
    environment.firebase.authDomain &&
    environment.firebase.projectId &&
    environment.firebase.appId
  );
  private app = this.firebaseEnabled
    ? (!getApps().length ? initializeApp(environment.firebase) : getApp())
    : null;
  private auth = this.app ? getAuth(this.app) : null;

  constructor() {
    if (!this.auth) {
      this.activeUser = this.readSession();
      return;
    }

    onAuthStateChanged(this.auth, (user) => {
      if (user) {
        this.activeUser = {
          username: user.displayName || 'User',
          email: user.email || '',
          uid: user.uid
        };
      } else {
        this.activeUser = null;
      }
    });
  }

  private readLocalUsers(): LocalUserAccount[] {
    try {
      const raw = localStorage.getItem(this.usersKey);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  private writeLocalUsers(users: LocalUserAccount[]) {
    localStorage.setItem(this.usersKey, JSON.stringify(users));
  }

  private persistSession(user: UserAccount) {
    localStorage.setItem(this.sessionKey, JSON.stringify(user));
  }

  private clearSession() {
    localStorage.removeItem(this.sessionKey);
  }

  private readSession(): UserAccount | null {
    try {
      const raw = localStorage.getItem(this.sessionKey);
      if (!raw) return null;
      const parsed = JSON.parse(raw) as UserAccount;
      if (!parsed?.uid || !parsed?.email) return null;
      return parsed;
    } catch {
      return null;
    }
  }

  async register(account: { username: string; email: string; password: string }): Promise<{ success: boolean; message: string }> {
    if (!this.auth) {
      const users = this.readLocalUsers();
      const normalizedEmail = account.email.trim().toLowerCase();
      if (users.some((u) => u.email.toLowerCase() === normalizedEmail)) {
        return { success: false, message: 'Email already registered. Please login.' };
      }

      const user: LocalUserAccount = {
        username: account.username.trim() || 'User',
        email: normalizedEmail,
        uid: `local-${Date.now()}`,
        password: account.password
      };

      users.push(user);
      this.writeLocalUsers(users);

      this.activeUser = { username: user.username, email: user.email, uid: user.uid };
      this.persistSession(this.activeUser);

      return { success: true, message: 'Registration successful.' };
    }

    try {
      await createUserWithEmailAndPassword(this.auth, account.email, account.password);
      return { success: true, message: 'Registration successful.' };
    } catch (error: any) {
      if (error.code === 'auth/email-already-in-use') {
        return { success: false, message: 'Email already registered. Please login.' };
      }
      return { success: false, message: error.message || 'Registration failed.' };
    }
  }

  async login(email: string, password: string): Promise<{ success: boolean; message: string }> {
    if (!this.auth) {
      const normalizedEmail = email.trim().toLowerCase();
      const user = this.readLocalUsers().find(
        (u) => u.email.toLowerCase() === normalizedEmail && u.password === password
      );

      if (!user) {
        return { success: false, message: 'Invalid email or password.' };
      }

      this.activeUser = { username: user.username, email: user.email, uid: user.uid };
      this.persistSession(this.activeUser);
      return { success: true, message: 'Login successful.' };
    }

    try {
      await signInWithEmailAndPassword(this.auth, email, password);
      return { success: true, message: 'Login successful.' };
    } catch (error: any) {
      return { success: false, message: 'Invalid email or password.' };
    }
  }

  async loginWithGoogle(): Promise<{ success: boolean; message: string }> {
    if (!this.auth) {
      return { success: false, message: 'Google login is unavailable in local auth mode.' };
    }

    const provider = new GoogleAuthProvider();
    try {
      await signInWithPopup(this.auth, provider);
      return { success: true, message: 'Google Login successful.' };
    } catch (error: any) {
      return { success: false, message: error.message || 'Google Login failed.' };
    }
  }

  getCurrentUser(): UserAccount | null {
    return this.activeUser;
  }

  async logout() {
    if (!this.auth) {
      this.activeUser = null;
      this.clearSession();
      return;
    }

    await signOut(this.auth);
    this.activeUser = null;
    this.clearSession();
  }
}
