import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule, RouterOutlet } from '@angular/router';
import { MaterialModules } from '../../shared/material';
import { AuthStateService } from '../../core/services/auth-state.service';
import { ThemeService } from '../../core/services/theme.service';

@Component({
  selector: 'app-main-layout',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterModule, ...MaterialModules],
  template: `
    <mat-sidenav-container class="sidenav-container" dir="rtl">
      <mat-sidenav #sidenav mode="side" opened class="sidenav">
        <mat-toolbar class="brand-toolbar">
          <mat-icon>layers</mat-icon>
          <span>InternTrack</span>
        </mat-toolbar>

        <div class="menu-title">القائمة الرئيسية</div>

        <mat-nav-list class="nav-list">
          <!-- Admin Links -->
          <ng-container *ngIf="role === 'Admin'">
            <a mat-list-item routerLink="/dashboard" routerLinkActive="active-link">
              <mat-icon matListItemIcon>dashboard</mat-icon>
              <div matListItemTitle>لوحة القيادة</div>
            </a>
            <a mat-list-item routerLink="/students" routerLinkActive="active-link">
              <mat-icon matListItemIcon>people</mat-icon>
              <div matListItemTitle>الطلاب</div>
            </a>
            <a mat-list-item routerLink="/companies" routerLinkActive="active-link">
              <mat-icon matListItemIcon>business</mat-icon>
              <div matListItemTitle>الشركات</div>
            </a>
            <a mat-list-item routerLink="/offers" routerLinkActive="active-link">
              <mat-icon matListItemIcon>work</mat-icon>
              <div matListItemTitle>عروض التدريب</div>
            </a>
            <a mat-list-item routerLink="/applications" routerLinkActive="active-link">
              <mat-icon matListItemIcon>assignment</mat-icon>
              <div matListItemTitle>الطلبات</div>
            </a>
            <a mat-list-item routerLink="/supervisors" routerLinkActive="active-link">
              <mat-icon matListItemIcon>supervisor_account</mat-icon>
              <div matListItemTitle>المشرفين</div>
            </a>
            <a mat-list-item routerLink="/evaluations" routerLinkActive="active-link">
              <mat-icon matListItemIcon>assessment</mat-icon>
              <div matListItemTitle>التقييمات</div>
            </a>
            <a mat-list-item routerLink="/reports" routerLinkActive="active-link">
              <mat-icon matListItemIcon>description</mat-icon>
              <div matListItemTitle>التقارير</div>
            </a>
          </ng-container>

          <!-- Student Links -->
          <ng-container *ngIf="role === 'Student'">
            <a mat-list-item routerLink="/dashboard" routerLinkActive="active-link">
              <mat-icon matListItemIcon>dashboard</mat-icon>
              <div matListItemTitle>لوحة القيادة</div>
            </a>
            <a mat-list-item routerLink="/offers" routerLinkActive="active-link">
              <mat-icon matListItemIcon>work</mat-icon>
              <div matListItemTitle>عروض التدريب</div>
            </a>
            <a mat-list-item routerLink="/applications" routerLinkActive="active-link">
              <mat-icon matListItemIcon>assignment</mat-icon>
              <div matListItemTitle>الطلبات</div>
            </a>
            <a mat-list-item routerLink="/evaluations" routerLinkActive="active-link">
              <mat-icon matListItemIcon>assessment</mat-icon>
              <div matListItemTitle>التقييمات</div>
            </a>
          </ng-container>

          <!-- Supervisor Links -->
          <ng-container *ngIf="role === 'Supervisor'">
            <a mat-list-item routerLink="/dashboard" routerLinkActive="active-link">
              <mat-icon matListItemIcon>dashboard</mat-icon>
              <div matListItemTitle>لوحة القيادة</div>
            </a>
            <a mat-list-item routerLink="/students" routerLinkActive="active-link">
              <mat-icon matListItemIcon>people</mat-icon>
              <div matListItemTitle>الطلاب</div>
            </a>
            <a mat-list-item routerLink="/applications" routerLinkActive="active-link">
              <mat-icon matListItemIcon>assignment</mat-icon>
              <div matListItemTitle>الطلبات</div>
            </a>
            <a mat-list-item routerLink="/evaluations" routerLinkActive="active-link">
              <mat-icon matListItemIcon>assessment</mat-icon>
              <div matListItemTitle>التقييمات</div>
            </a>
            <a mat-list-item routerLink="/reports" routerLinkActive="active-link">
              <mat-icon matListItemIcon>description</mat-icon>
              <div matListItemTitle>التقارير</div>
            </a>
          </ng-container>

          <!-- Company Links -->
          <ng-container *ngIf="role === 'Company'">
            <a mat-list-item routerLink="/dashboard" routerLinkActive="active-link">
              <mat-icon matListItemIcon>dashboard</mat-icon>
              <div matListItemTitle>لوحة القيادة</div>
            </a>
            <a mat-list-item routerLink="/offers" routerLinkActive="active-link">
              <mat-icon matListItemIcon>work</mat-icon>
              <div matListItemTitle>عروض التدريب</div>
            </a>
            <a mat-list-item routerLink="/applications" routerLinkActive="active-link">
              <mat-icon matListItemIcon>assignment</mat-icon>
              <div matListItemTitle>الطلبات</div>
            </a>
          </ng-container>
        </mat-nav-list>

        <div class="user-profile" [matMenuTriggerFor]="userMenu">
          <img [src]="'https://ui-avatars.com/api/?name=' + displayName + '&background=333&color=fff'" alt="Avatar">
          <div class="user-info">
            <span class="user-name">{{ displayName }}</span>
            <span class="user-role">{{ displayRole }}</span>
          </div>
          <mat-icon>exit_to_app</mat-icon>
        </div>
        
        <mat-menu #userMenu="matMenu">
          <button mat-menu-item (click)="logout()">
            <mat-icon>logout</mat-icon>
            <span>تسجيل الخروج</span>
          </button>
        </mat-menu>

      </mat-sidenav>

      <mat-sidenav-content>
        <mat-toolbar class="top-toolbar">
          <button mat-icon-button (click)="sidenav.toggle()" class="menu-btn">
            <mat-icon>menu</mat-icon>
          </button>
          <span class="page-title">لوحة القيادة</span>
          
          <span class="spacer"></span>
          
          <div class="search-container">
            <mat-icon>search</mat-icon>
            <input type="text" placeholder="بحث...">
          </div>

          <button mat-icon-button class="theme-toggle-btn" (click)="themeService.toggle()" [title]="themeService.mode() === 'dark' ? 'تفعيل الوضع الفاتح' : 'تفعيل الوضع الداكن'">
            <mat-icon>{{ themeService.mode() === 'dark' ? 'light_mode' : 'dark_mode' }}</mat-icon>
          </button>

          <button mat-icon-button class="notification-btn">
            <mat-icon matBadge="0" matBadgeColor="warn" matBadgeSize="small">notifications_none</mat-icon>
          </button>
        </mat-toolbar>

        <div class="main-content">
          <router-outlet></router-outlet>
        </div>
      </mat-sidenav-content>
    </mat-sidenav-container>
  `,
  styleUrls: ['./main-layout.component.scss']
})
export class MainLayoutComponent {
  private router = inject(Router);
  public authState = inject(AuthStateService);
  public themeService = inject(ThemeService);

  get role() {
    return this.authState.role;
  }

  get displayName() {
    return this.authState.currentUser()?.displayName || 'User';
  }

  get displayRole() {
    switch (this.role) {
      case 'Admin': return 'Admin';
      case 'Supervisor': return 'Supervisor';
      case 'Student': return 'Student';
      case 'Company': return 'Company';
      default: return '';
    }
  }

  logout() {
    this.authState.clearToken();
    this.router.navigate(['/auth/login']);
  }
}
