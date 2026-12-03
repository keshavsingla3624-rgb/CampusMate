
import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'dashboard',
    pathMatch: 'full'
  },
  {
    path: 'dashboard',
    loadComponent: () => import('./pages/dashboard/dashboard.page').then(m => m.DashboardPage)
  },
  {
    path: 'students',
    loadComponent: () => import('./pages/students/students.page').then(m => m.StudentsPage)
  },
  {
    path: 'attendance',
    loadComponent: () => import('./pages/attendance/attendance.page').then(m => m.AttendancePage)
  },
  {
    path: 'fees',
    loadComponent: () => import('./pages/fees/fees.page').then(m => m.FeesPage)
  },
  {
    path: 'profile',
    loadComponent: () => import('./pages/profile/profile.page').then(m => m.ProfilePage)
  },
  {
    path: 'settings',
    loadComponent: () => import('./pages/settings/settings.page').then(m => m.SettingsPage)
  },
  {
    path: '**',
    redirectTo: 'dashboard'
  }
];
