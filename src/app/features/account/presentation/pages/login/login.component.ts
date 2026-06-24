import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../../data/services/auth.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { AuthStateService } from '../../../../../core/services/auth-state.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  template: `
    <div class="auth-wrapper" dir="rtl">
      <div class="auth-container">
        <h2 class="auth-title">تسجيل الدخول</h2>
        
        <form [formGroup]="loginForm" (ngSubmit)="onSubmit()">
          <div class="form-group roles-group">
            <label>نوع الحساب:</label>
            <div class="role-grid">
              <label class="role-card" [class.selected]="loginForm.get('role')?.value === 'Admin'">
                <input type="radio" formControlName="role" value="Admin">
                <span class="role-icon">🛡️</span>
                <span class="role-name">مدير النظام</span>
              </label>
              <label class="role-card" [class.selected]="loginForm.get('role')?.value === 'Student'">
                <input type="radio" formControlName="role" value="Student">
                <span class="role-icon">🎓</span>
                <span class="role-name">طالب</span>
              </label>
              <label class="role-card" [class.selected]="loginForm.get('role')?.value === 'Supervisor'">
                <input type="radio" formControlName="role" value="Supervisor">
                <span class="role-icon">👨‍🏫</span>
                <span class="role-name">مشرف</span>
              </label>
              <label class="role-card" [class.selected]="loginForm.get('role')?.value === 'Company'">
                <input type="radio" formControlName="role" value="Company">
                <span class="role-icon">🏢</span>
                <span class="role-name">شركة</span>
              </label>
            </div>
          </div>

          <div class="form-group">
            <input type="email" formControlName="email" placeholder="user@university.edu" dir="ltr" class="ltr-input">
            <div class="error-msg" *ngIf="loginForm.get('email')?.touched && loginForm.get('email')?.hasError('required')">
              البريد الإلكتروني مطلوب
            </div>
            <div class="error-msg" *ngIf="loginForm.get('email')?.touched && loginForm.get('email')?.hasError('email')">
              يرجى إدخال بريد إلكتروني صحيح
            </div>
          </div>

          <div class="form-group">
            <input type="password" formControlName="password" placeholder="••••••••" dir="ltr" class="ltr-input">
            <div class="error-msg" *ngIf="loginForm.get('password')?.touched && loginForm.get('password')?.invalid">
              كلمة المرور مطلوبة
            </div>
          </div>

          <div class="form-options">
            <label class="checkbox-container">
              <input type="checkbox">
              <span class="checkmark"></span>
              تذكرني
            </label>
            <a href="#" class="forgot-link">نسيت كلمة المرور؟</a>
          </div>

          <div class="actions">
            <button type="submit" class="submit-btn" [disabled]="loginForm.invalid">دخول</button>
          </div>

          <div class="links">
            <a routerLink="/auth/register">ليس لديك حساب؟ إنشاء حساب</a>
          </div>
        </form>
      </div>
    </div>
  `,
  styles: [`
    @import url('https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;900&display=swap');

    :host {
      display: block;
      min-height: 100vh;
      font-family: 'Cairo', sans-serif;
    }

    .auth-wrapper {
      display: flex;
      justify-content: center;
      align-items: center;
      min-height: 100vh;
      padding: 20px;
      background: #0a0a0f;
      position: relative;
      overflow: hidden;
    }

    /* Animated gradient orbs in background */
    .auth-wrapper::before {
      content: '';
      position: absolute;
      width: 600px;
      height: 600px;
      background: radial-gradient(circle, rgba(99, 102, 241, 0.15) 0%, transparent 70%);
      top: -150px;
      right: -150px;
      border-radius: 50%;
      animation: float 8s ease-in-out infinite;
    }

    .auth-wrapper::after {
      content: '';
      position: absolute;
      width: 500px;
      height: 500px;
      background: radial-gradient(circle, rgba(139, 92, 246, 0.12) 0%, transparent 70%);
      bottom: -100px;
      left: -100px;
      border-radius: 50%;
      animation: float 10s ease-in-out infinite reverse;
    }

    @keyframes float {
      0%, 100% { transform: translateY(0px) scale(1); }
      50% { transform: translateY(-30px) scale(1.05); }
    }

    .auth-container {
      width: 100%;
      max-width: 460px;
      padding: 48px 40px;
      background: rgba(255, 255, 255, 0.04);
      border: 1px solid rgba(255, 255, 255, 0.08);
      border-radius: 24px;
      backdrop-filter: blur(20px);
      -webkit-backdrop-filter: blur(20px);
      box-shadow:
        0 0 0 1px rgba(255,255,255,0.05),
        0 32px 80px rgba(0, 0, 0, 0.6),
        inset 0 1px 0 rgba(255,255,255,0.08);
      position: relative;
      z-index: 1;
    }

    .auth-title {
      text-align: center;
      font-size: 32px;
      font-weight: 900;
      margin-bottom: 36px;
      background: linear-gradient(135deg, #ffffff 0%, #a5b4fc 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      letter-spacing: -0.5px;
    }

    .form-group {
      margin-bottom: 20px;
    }

    .form-group > label {
      display: block;
      margin-bottom: 14px;
      font-size: 14px;
      color: rgba(255,255,255,0.6);
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 1px;
    }

    .roles-group { margin-bottom: 28px; }

    .role-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 10px;
    }

    .role-card {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 8px;
      padding: 18px 10px;
      background: rgba(255, 255, 255, 0.04);
      border: 1px solid rgba(255, 255, 255, 0.08);
      border-radius: 14px;
      cursor: pointer;
      transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1);
      user-select: none;
      position: relative;
      overflow: hidden;
    }

    .role-card::before {
      content: '';
      position: absolute;
      inset: 0;
      background: linear-gradient(135deg, rgba(99, 102, 241, 0.1), rgba(139, 92, 246, 0.1));
      opacity: 0;
      transition: opacity 0.25s ease;
    }

    .role-card:hover { border-color: rgba(99, 102, 241, 0.4); transform: translateY(-2px); }
    .role-card:hover::before { opacity: 1; }

    .role-card.selected {
      border-color: rgba(99, 102, 241, 0.7);
      background: rgba(99, 102, 241, 0.12);
      box-shadow: 0 0 20px rgba(99, 102, 241, 0.2), inset 0 1px 0 rgba(255,255,255,0.1);
    }

    .role-card.selected::before { opacity: 1; }

    .role-card input[type="radio"] { display: none; }

    .role-icon { font-size: 24px; line-height: 1; }

    .role-name {
      font-size: 12px;
      font-weight: 700;
      color: rgba(255,255,255,0.6);
      text-align: center;
    }

    .role-card.selected .role-name { color: #a5b4fc; }

    .form-group input[type="email"],
    .form-group input[type="password"] {
      width: 100%;
      padding: 16px 20px;
      background: rgba(255, 255, 255, 0.06);
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: 12px;
      color: #ffffff;
      font-size: 15px;
      box-sizing: border-box;
      outline: none;
      transition: all 0.25s ease;
      font-family: inherit;
    }

    .form-group input.ltr-input { text-align: right; }
    .form-group input.ltr-input::placeholder { text-align: right; }

    .form-group input:focus {
      background: rgba(99, 102, 241, 0.1);
      border-color: rgba(99, 102, 241, 0.6);
      box-shadow: 0 0 0 4px rgba(99, 102, 241, 0.1);
    }

    .form-group input::placeholder {
      color: rgba(255,255,255,0.3);
      font-size: 14px;
    }

    .error-msg {
      color: #f87171;
      font-size: 12px;
      margin-top: 8px;
      font-weight: 600;
    }

    .form-options {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 28px;
      margin-top: 8px;
    }

    .checkbox-container {
      display: flex;
      align-items: center;
      cursor: pointer;
      font-size: 13px;
      color: rgba(255,255,255,0.5);
      user-select: none;
      gap: 8px;
    }

    .checkbox-container input {
      cursor: pointer;
      width: 15px;
      height: 15px;
      accent-color: #6366f1;
      margin: 0;
    }

    .forgot-link {
      color: #a5b4fc;
      text-decoration: none;
      font-size: 13px;
      font-weight: 600;
      transition: color 0.2s ease;
    }

    .forgot-link:hover { color: #ffffff; }

    .actions { margin-top: 4px; }

    .submit-btn {
      width: 100%;
      padding: 17px;
      background: linear-gradient(135deg, #6366f1, #8b5cf6);
      color: #ffffff;
      border: none;
      border-radius: 12px;
      font-size: 17px;
      font-weight: 800;
      cursor: pointer;
      transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1);
      font-family: inherit;
      letter-spacing: 0.5px;
      position: relative;
      overflow: hidden;
      box-shadow: 0 8px 24px rgba(99, 102, 241, 0.35);
    }

    .submit-btn::before {
      content: '';
      position: absolute;
      inset: 0;
      background: linear-gradient(135deg, rgba(255,255,255,0.15), transparent);
      opacity: 0;
      transition: opacity 0.2s ease;
    }

    .submit-btn:hover:not(:disabled) {
      transform: translateY(-2px);
      box-shadow: 0 14px 32px rgba(99, 102, 241, 0.5);
    }

    .submit-btn:hover:not(:disabled)::before { opacity: 1; }

    .submit-btn:active:not(:disabled) {
      transform: scale(0.98) translateY(0);
      box-shadow: 0 4px 12px rgba(99, 102, 241, 0.3);
    }

    .submit-btn:disabled {
      background: rgba(255, 255, 255, 0.06);
      color: rgba(255,255,255,0.25);
      cursor: not-allowed;
      box-shadow: none;
    }

    .links {
      text-align: center;
      margin-top: 28px;
    }

    .links a {
      color: rgba(255,255,255,0.4);
      text-decoration: none;
      font-size: 14px;
      font-weight: 500;
      transition: color 0.2s ease;
    }

    .links a:hover { color: #a5b4fc; }
  `]
})
export class LoginComponent {
  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private authStateService = inject(AuthStateService);
  private router = inject(Router);
  private snackBar = inject(MatSnackBar);

  loginForm = this.fb.nonNullable.group({
    role: ['Student', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    password: ['', Validators.required]
  });

  onSubmit() {
    if (this.loginForm.valid) {
      const command = {
        email: this.loginForm.get('email')?.value,
        password: this.loginForm.get('password')?.value,
        role: this.loginForm.get('role')?.value
      };

      this.authService.login(command).subscribe({
        next: (response: any) => {
          // Extract token assuming .NET Identity returns an object with accessToken
          const token = response?.accessToken || response?.token || response;
          
          if (typeof token === 'string') {
            this.authStateService.setToken(token);
            this.snackBar.open('✓  تم تسجيل الدخول بنجاح', 'إغلاق', {
              duration: 3000,
              panelClass: ['snack-success']
            });
            this.router.navigate(['/dashboard']);
          } else {
            this.snackBar.open('خطأ غير متوقع في استلام بيانات الدخول', 'إغلاق', {
              duration: 3000,
              panelClass: ['snack-info']
            });
          }
        },
        error: (err) => {
          console.error('Login error', err);
          this.snackBar.open('✕  فشل تسجيل الدخول. يرجى التأكد من البريد الإلكتروني وكلمة المرور.', 'إغلاق', {
            duration: 4000,
            panelClass: ['snack-error']
          });
        }
      });
    }
  }
}
