import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../../data/services/auth.service';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  template: `
    <div class="auth-wrapper" dir="rtl">
      <div class="auth-container">
        <h2 class="auth-title">إنشاء حساب طالب</h2>
        
        <form [formGroup]="registerForm" (ngSubmit)="onSubmit()">
          <div class="form-group roles-group">
            <label>نوع الحساب:</label>
            <div class="role-grid">
              <label class="role-card" [class.selected]="registerForm.get('role')?.value === 'Admin'">
                <input type="radio" formControlName="role" value="Admin">
                <span class="role-icon">🛡️</span>
                <span class="role-name">مدير النظام</span>
              </label>
              <label class="role-card" [class.selected]="registerForm.get('role')?.value === 'Student'">
                <input type="radio" formControlName="role" value="Student">
                <span class="role-icon">🎓</span>
                <span class="role-name">طالب</span>
              </label>
              <label class="role-card" [class.selected]="registerForm.get('role')?.value === 'Supervisor'">
                <input type="radio" formControlName="role" value="Supervisor">
                <span class="role-icon">👨‍🏫</span>
                <span class="role-name">مشرف</span>
              </label>
              <label class="role-card" [class.selected]="registerForm.get('role')?.value === 'Company'">
                <input type="radio" formControlName="role" value="Company">
                <span class="role-icon">🏢</span>
                <span class="role-name">شركة</span>
              </label>
            </div>
          </div>


          <div class="form-group">
            <label>الاسم الكامل</label>
            <input type="text" formControlName="displayName" placeholder="أحمد محمد">
            <div class="error-msg" *ngIf="registerForm.get('displayName')?.touched && registerForm.get('displayName')?.invalid">
              الاسم الكامل مطلوب
            </div>
          </div>

          <div class="form-group">
            <label>البريد الإلكتروني الجامعي</label>
            <input type="email" formControlName="email" placeholder="user@university.edu" dir="ltr" class="ltr-input">
            <div class="error-msg" *ngIf="registerForm.get('email')?.touched && registerForm.get('email')?.hasError('required')">
              البريد الإلكتروني مطلوب
            </div>
            <div class="error-msg" *ngIf="registerForm.get('email')?.touched && registerForm.get('email')?.hasError('email')">
              يرجى إدخال بريد إلكتروني صحيح
            </div>
          </div>

          <div class="form-group">
            <label>كلمة المرور</label>
            <input type="password" formControlName="password" placeholder="••••••••" dir="ltr" class="ltr-input">
            <div class="error-msg" *ngIf="registerForm.get('password')?.touched && registerForm.get('password')?.invalid">
              كلمة المرور مطلوبة
            </div>
          </div>

          <div class="actions">
            <button type="submit" class="submit-btn" [disabled]="registerForm.invalid">تسجيل</button>
          </div>

          <div class="links">
            <a routerLink="/auth/login">لديك حساب بالفعل؟ تسجيل الدخول</a>
          </div>
        </form>
      </div>
    </div>
  `,
  styles: [`
    :host {
      display: block;
      min-height: 100vh;
      background-color: #121212;
      color: #ffffff;
      font-family: 'Cairo', 'Roboto', sans-serif;
    }

    .auth-wrapper {
      display: flex;
      justify-content: center;
      align-items: center;
      min-height: 100vh;
      padding: 20px;
    }

    .auth-container {
      width: 100%;
      max-width: 450px;
      padding: 40px 20px;
    }

    .auth-title {
      text-align: center;
      font-size: 36px;
      font-weight: 700;
      margin-bottom: 40px;
      color: #ffffff;
    }

    .form-group {
      margin-bottom: 24px;
    }

    .form-group label {
      display: block;
      margin-bottom: 12px;
      font-size: 15px;
      color: #e0e0e0;
      font-weight: 600;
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
      padding: 16px 10px;
      background-color: #1e1e1e;
      border: 2px solid #333;
      border-radius: 10px;
      cursor: pointer;
      transition: all 0.2s ease;
      user-select: none;
    }

    .role-card:hover { border-color: #555; background-color: #252525; }
    .role-card.selected { border-color: #ffffff; background-color: #2a2a2a; }
    .role-card input[type="radio"] { display: none; }
    .role-icon { font-size: 26px; line-height: 1; }
    .role-name { font-size: 13px; font-weight: 600; color: #cccccc; text-align: center; }
    .role-card.selected .role-name { color: #ffffff; }

    .form-group input {
      width: 100%;
      padding: 18px 20px;
      background-color: #333333;
      border: 1px solid transparent;
      border-radius: 6px;
      color: #ffffff;
      font-size: 16px;
      box-sizing: border-box;
      outline: none;
      transition: all 0.3s ease;
      font-family: inherit;
    }

    .form-group input.ltr-input {
      text-align: right;
    }

    .form-group input.ltr-input::placeholder {
      text-align: right;
    }

    .form-group input:focus {
      background-color: #3a3a3a;
      border-color: #555555;
    }

    .form-group input::placeholder {
      color: #9e9e9e;
      font-size: 15px;
    }

    .error-msg {
      color: #ff5252;
      font-size: 13px;
      margin-top: 8px;
      font-weight: 500;
    }

    .actions {
      margin-top: 40px;
    }

    .submit-btn {
      width: 100%;
      padding: 18px;
      background-color: #000000;
      color: #ffffff;
      border: none;
      border-radius: 6px;
      font-size: 18px;
      font-weight: 700;
      cursor: pointer;
      transition: background-color 0.3s ease, transform 0.1s ease;
      font-family: inherit;
    }

    .submit-btn:hover:not(:disabled) {
      background-color: #111111;
    }

    .submit-btn:active:not(:disabled) {
      transform: scale(0.98);
    }

    .submit-btn:disabled {
      background-color: #1a1a1a;
      color: #666666;
      cursor: not-allowed;
    }

    .links {
      text-align: center;
      margin-top: 30px;
    }

    .links a {
      color: #aaaaaa;
      text-decoration: none;
      font-size: 15px;
      font-weight: 500;
      transition: color 0.3s ease;
    }

    .links a:hover {
      color: #ffffff;
    }
  `]
})
export class RegisterComponent {
  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private router = inject(Router);
  private snackBar = inject(MatSnackBar);

  registerForm = this.fb.nonNullable.group({
    role: ['Student', Validators.required],
    displayName: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    password: ['', Validators.required]
  });

  onSubmit() {
    if (this.registerForm.valid) {
      this.authService.register(this.registerForm.getRawValue()).subscribe({
        next: () => {
          this.snackBar.open('تم إنشاء الحساب بنجاح. يرجى تسجيل الدخول.', 'إغلاق', { duration: 3000 });
          this.router.navigate(['/auth/login']);
        },
        error: (err) => {
          console.error('Registration error', err);
          this.snackBar.open('فشل إنشاء الحساب. يرجى المحاولة مرة أخرى.', 'إغلاق', { duration: 4000 });
        }
      });
    }
  }
}
