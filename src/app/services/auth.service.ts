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

@Injectable({ providedIn: 'root' })
export class AuthService {
  private activeUser: UserAccount | null = null;
  private app = !getApps().length ? initializeApp(environment.firebase) : getApp();
  private auth = getAuth(this.app);

  constructor() {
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

  async register(account: { username: string; email: string; password: string }): Promise<{ success: boolean; message: string }> {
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
    try {
      await signInWithEmailAndPassword(this.auth, email, password);
      return { success: true, message: 'Login successful.' };
    } catch (error: any) {
      return { success: false, message: 'Invalid email or password.' };
    }
  }

  async loginWithGoogle(): Promise<{ success: boolean; message: string }> {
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
    await signOut(this.auth);
    this.activeUser = null;
  }
}
