import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';
import { permissionGuard } from './core/guards/permission.guard';

/* AUTH PATH */
import { Login } from './features/auth/login/login';
import { Logout } from './features/auth/logout/logout';
import { ForgotPassword } from './features/auth/forgot-password/forgot-password';
import { ResetPassword } from './features/auth/reset-password/reset-password';
import { ResetedPassword } from './features/auth/reseted-password/reseted-password';

/* MAIN DASHBOARD */
import { Main } from './features/dashboard/main/main';
import { Layout } from './features/dashboard/layout/layout';



export const routes: Routes = [
  {
    path: 'login',
    component: Login
  },

  {
    path: 'logout',
    component: Logout
  },

  {
    path: 'forgot-password',
    component: ForgotPassword
  },

  {
    path: 'reset-password',
    component: ResetPassword
  },

  {
    path: 'password-reseted',
    component: ResetedPassword
  },

  {
    path: '',
    canActivate: [authGuard],
    component: Main,
    children: [
      {
        path: '',
        component: Layout
      },

      // ONLINE, AUTH LOGS
      {
        path: 'online-users',
        loadComponent: () =>
          import('./shared/services/online-users/online-users')
            .then(m => m.OnlineUsers),
        canActivate: [permissionGuard],
        data: { permission: 'admin.users.online' }
      },

      {
        path: 'auth-logs',
        loadComponent: () =>
          import('./shared/services/auth-logs/auth-logs')
            .then(m => m.AuthLogs),
        canActivate: [permissionGuard],
        data: { permission: 'admin.logs.view' }
      },

      {
        path: 'online-modal',
        loadComponent: () =>
          import('./shared/confirm-modals/confirm-online/confirm-online')
            .then(m => m.ConfirmOnline),
        canActivate: [permissionGuard],
        data: { permission: 'admin.users.online' }
      },

      // USERS
      {
        path: 'user/create',
        loadComponent: () =>
          import('./shared/users/user-create/user-create')
            .then(m => m.UserCreate),
        canActivate: [permissionGuard],
        data: { permission: 'admin.users.view' }
      },

      {
        path: 'user/list',
        loadComponent: () =>
          import('./shared/users/user-list/user-list')
            .then(m => m.UserList),
        canActivate: [permissionGuard],
        data: { permission: 'admin.users.view' }
      },

      {
        path: 'user/edit/:id',
        loadComponent: () =>
          import('./shared/users/user-edit/user-edit')
            .then(m => m.UserEdit),
        canActivate: [permissionGuard],
        data: { permission: 'admin.users.view' }
      },

      {
        path: 'edit/self/:id',
        loadComponent: () =>
          import('./shared/users/user-self/user-self')
            .then(m => m.UserSelf),
        canActivate: [permissionGuard],
        data: { permission: 'admin.users.view' }
      },

      {
        path: 'edit/password/:id',
        loadComponent: () =>
          import('./shared/users/user-password/user-password')
            .then(m => m.UserPassword),
        canActivate: [permissionGuard],
        data: { permission: 'admin.users.view' }
      },

      // ROLES & PERMISSIONS
      {
        path: 'role/list',
        loadComponent: () =>
          import('./shared/roles/role-list/role-list')
            .then(m => m.RoleList),
        canActivate: [permissionGuard],
        data: { permission: 'admin.users.view' }
      },

      {
        path: 'role/edit',
        loadComponent: () =>
          import('./shared/roles/role-edit/role-edit')
            .then(m => m.RoleEdit),
        canActivate: [permissionGuard],
        data: { permission: 'admin.users.view' }
      },

      // CONTACTS
      {
        path: 'contact/create',
        loadComponent: () =>
          import('./shared/contacts/contact-create/contact-create')
            .then(m => m.ContactCreate),
        canActivate: [permissionGuard],
        data: { permission: 'admin.users.view' }
      },

      {
        path: 'contact/list',
        loadComponent: () =>
          import('./shared/contacts/contact-list/contact-list')
            .then(m => m.ContactList),
        canActivate: [permissionGuard],
        data: { permission: 'admin.users.view' }
      },

      {
        path: 'contact/edit/:id',
        loadComponent: () =>
          import('./shared/contacts/contact-edit/contact-edit')
            .then(m => m.ContactEdit),
        canActivate: [permissionGuard],
        data: { permission: 'admin.users.view' }
      },

      // STATIONS OLD
      {
        path: 'station/list',
        loadComponent: () =>
          import('./shared/station-old/station-list/station-list')
            .then(m => m.StationList),
        canActivate: [permissionGuard],
        data: { permission: 'admin.users.view' }
      },

      {
        path: 'station/basic/:id',
        loadComponent: () =>
          import('./shared/station-old/station-edit/station-basic/station-basic')
            .then(m => m.StationBasic),
        canActivate: [permissionGuard],
        data: { permission: 'admin.users.view' }
      },

      {
        path: 'station/site/:id',
        loadComponent: () =>
          import('./shared/station-old/station-edit/station-site/station-site')
            .then(m => m.StationSite),
        canActivate: [permissionGuard],
        data: { permission: 'admin.users.view' }
      },

      {
        path: 'station/software/:id',
        loadComponent: () =>
          import('./shared/station-old/station-edit/station-software/station-software')
            .then(m => m.StationSoftware),
        canActivate: [permissionGuard],
        data: { permission: 'admin.users.view' }
      },

      {
        path: 'station/documentation/:id',
        loadComponent: () =>
          import('./shared/station-old/station-edit/station-documentation/station-documentation')
            .then(m => m.StationDocumentation),
        canActivate: [permissionGuard],
        data: { permission: 'admin.users.view' }
      },

      {
        path: 'station/duplicate/:id',
        loadComponent: () =>
          import('./shared/station-old/station-duplicate/station-basic/station-basic')
            .then(m => m.StationBasic),
        canActivate: [permissionGuard],
        data: { permission: 'admin.users.view' }
      },

      /* EXCHANGERS */
      {
        path: 'exchanger/list',
        loadComponent: () =>
          import('./shared/exchangers/exchanger-list/exchanger-list')
            .then(m => m.ExchangerList),
        canActivate: [permissionGuard],
        data: { permission: 'admin.users.view' }
      },

      {
        path: 'exchanger/basic',
        loadComponent: () =>
          import('./shared/exchangers/components/exchanger-basic-create/exchanger-basic-create')
            .then(m => m.ExchangerBasicCreate),
        canActivate: [permissionGuard],
        data: { permission: 'admin.users.view' }
      },

      {
        path: 'exchanger/basic/:id',
        loadComponent: () =>
          import('./shared/exchangers/components/exchanger-basic/exchanger-basic')
            .then(m => m.ExchangerBasic),
        canActivate: [permissionGuard],
        data: { permission: 'admin.users.view' }
      },

      {
        path: 'exchanger/site/:id',
        loadComponent: () =>
          import('./shared/exchangers/components/exchanger-site/exchanger-site')
            .then(m => m.ExchangerSite),
        canActivate: [permissionGuard],
        data: { permission: 'admin.users.view' }
      },

      {
        path: 'exchanger/software/:id',
        loadComponent: () =>
          import('./shared/exchangers/components/exchanger-software/exchanger-software')
            .then(m => m.ExchangerSoftware),
        canActivate: [permissionGuard],
        data: { permission: 'admin.users.view' }
      },

      {
        path: 'exchanger/documentation/:id',
        loadComponent: () =>
          import('./shared/exchangers/components/exchanger-documentation/exchanger-documentation')
            .then(m => m.ExchangerDocumentation),
        canActivate: [permissionGuard],
        data: { permission: 'admin.users.view' }
      },

      // SETTINGS
      {
        path: 'settings/create',
        loadComponent: () =>
          import('./shared/settings/settings-create/settings-create')
            .then(m => m.SettingsCreate),
        canActivate: [permissionGuard],
        data: { permission: 'admin.users.view'}
      },

      {
        path: 'settings/list',
        loadComponent: () =>
          import('./shared/settings/settings-list/settings-list')
            .then(m => m.SettingsList),
        canActivate: [permissionGuard],
        data: { permission: 'admin.users.view'}
      },

      {
        path: 'settings/edit/:id',
        loadComponent: () =>
          import('./shared/settings/settings-edit/settings-edit')
            .then(m => m.SettingsEdit),
        canActivate: [permissionGuard],
        data: { permission: 'admin.users.view'}
      },

      // SERVICE MODULES
      {
        path: 'service/list',
        loadComponent: () =>
          import('./shared/service-modul/service-modul-list/service-modul-list')
            .then(m => m.ServiceModulList),
        canActivate: [permissionGuard],
        data: { permission: 'admin.users.view'}
      },

      {
        path: 'service/create',
        loadComponent: () =>
          import('./shared/service-modul/service-modul-create/service-modul-create')
            .then(m => m.ServiceModulCreate),
        canActivate: [permissionGuard],
        data: { permission: 'admin.users.view'}
      },

      {
        path: 'service/edit/:id',
        loadComponent: () =>
          import('./shared/service-modul/service-modul-edit/service-modul-edit')
            .then(m => m.ServiceModulEdit),
        canActivate: [permissionGuard],
        data: { permission: 'admin.users.view'}
      },

      {
        path: 'service/email',
        loadComponent: () =>
          import('./shared/service-modul/service-email/service-email')
            .then(m => m.ServiceEmail),
        canActivate: [permissionGuard],
        data: { permission: 'admin.users.view'}
      }
    ]

  },

  {
    path: '',
    redirectTo: 'dashboard',
    pathMatch: 'full'
  }
];