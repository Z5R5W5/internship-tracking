import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MaterialModules } from '../../../../../shared/material';
import { AuthStateService } from '../../../../../core/services/auth-state.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, ...MaterialModules],
  template: `
    <div class="dashboard-container" dir="rtl">
      
      <!-- Student Dashboard -->
      <ng-container *ngIf="role === 'Student'">
        <div class="welcome-banner">
          <div class="welcome-title">مرحباً بك يا {{ displayName }}! <span class="wave">👋</span></div>
          <div class="welcome-subtitle">هنا يمكنك متابعة حالة طلبات التدريب الخاصة بك وتقييمات المشرفين.</div>
        </div>

        <div class="stats-grid">
          <div class="stat-card">
            <div class="stat-icon blue"><mat-icon>assignment</mat-icon></div>
            <div class="stat-value-row">
              <div class="stat-value">4</div>
            </div>
            <div class="stat-label">الطلبات المقدمة</div>
          </div>
          <div class="stat-card">
            <div class="stat-icon green"><mat-icon>check_circle</mat-icon></div>
            <div class="stat-value-row">
              <div class="stat-value">1</div>
            </div>
            <div class="stat-label">العروض المقبولة</div>
          </div>
          <div class="stat-card">
            <div class="stat-icon yellow"><mat-icon>assessment</mat-icon></div>
            <div class="stat-value-row">
              <div class="stat-value">2</div>
            </div>
            <div class="stat-label">تقييمات جديدة</div>
          </div>
        </div>
      </ng-container>

      <!-- Admin Dashboard -->
      <ng-container *ngIf="role === 'Admin'">
        <div class="stats-grid">
          <div class="stat-card">
            <div class="stat-value-row">
              <div class="stat-value">1,248</div>
              <div class="stat-badge positive">+12%</div>
            </div>
            <div class="stat-label">إجمالي الطلاب</div>
          </div>
          <div class="stat-card">
            <div class="stat-value-row">
              <div class="stat-value">156</div>
              <div class="stat-badge positive">+4%</div>
            </div>
            <div class="stat-label">الشركات الشريكة</div>
          </div>
          <div class="stat-card">
            <div class="stat-value-row">
              <div class="stat-value">342</div>
              <div class="stat-badge positive">+18%</div>
            </div>
            <div class="stat-label">العروض النشطة</div>
          </div>
          <div class="stat-card">
            <div class="stat-value-row">
              <div class="stat-value">89</div>
              <div class="stat-badge negative">-2%</div>
            </div>
            <div class="stat-label">الطلبات المعلقة</div>
          </div>
        </div>
      </ng-container>

      <!-- Supervisor Dashboard -->
      <ng-container *ngIf="role === 'Supervisor'">
        <div class="stats-grid">
          <div class="stat-card">
            <div class="stat-value-row">
              <div class="stat-value">24</div>
            </div>
            <div class="stat-label">الطلاب تحت إشرافي</div>
          </div>
          <div class="stat-card">
            <div class="stat-value-row">
              <div class="stat-value">7</div>
            </div>
            <div class="stat-label">التقييمات المعلقة</div>
          </div>
        </div>
      </ng-container>

      <!-- Company Dashboard -->
      <ng-container *ngIf="role === 'Company'">
        <div class="stats-grid">
          <div class="stat-card">
            <div class="stat-icon blue"><mat-icon>business</mat-icon></div>
            <div class="stat-value-row">
              <div class="stat-value">12</div>
            </div>
            <div class="stat-label">العروض المنشورة</div>
          </div>
          <div class="stat-card">
            <div class="stat-icon green"><mat-icon>assignment_turned_in</mat-icon></div>
            <div class="stat-value-row">
              <div class="stat-value">45</div>
            </div>
            <div class="stat-label">طلبات التقديم</div>
          </div>
        </div>
      </ng-container>
      <!-- Common Recent Activities -->
      <div class="activities-section">
        <h3 class="section-title">أحدث النشاطات</h3>
        <div class="activity-list">
          <div class="activity-item">
            <div class="activity-icon success">
              <mat-icon>check</mat-icon>
            </div>
            <div class="activity-content">
              <div class="activity-title">تحديث حالة طلب التدريب</div>
              <div class="activity-desc">تم قبول الطالب في شركة مايكروسوفت</div>
            </div>
            <div class="activity-time">منذ ساعتين</div>
          </div>

          <div class="activity-item">
            <div class="activity-icon info">
              <mat-icon>add</mat-icon>
            </div>
            <div class="activity-content">
              <div class="activity-title">إضافة عرض جديد</div>
              <div class="activity-desc">تم إضافة عرض "مطور واجهات" من شركة جوجل</div>
            </div>
            <div class="activity-time">منذ 5 ساعات</div>
          </div>
        </div>
      </div>
      
    </div>
  `,
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent {
  private authState = inject(AuthStateService);

  get role() {
    return this.authState.role;
  }

  get displayName() {
    return this.authState.currentUser()?.displayName?.split(' ')[0] || 'User';
  }
}
