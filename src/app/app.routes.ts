import { Routes } from '@angular/router';
import {HomePageComponent} from './modules/home/home-page/home-page.component';
import {PageNotFoundComponent} from './shared/components/page-not-found/page-not-found.component';
import {AuthGuard} from './shared/guards/auth.guard';
import {ERoutes} from './shared/enums/routes.enum';

export const routes: Routes = [
  {
    path: '',
    component: HomePageComponent
  },
  {
    path: ERoutes.ABOUT,
    loadChildren:
      () => import('./modules/about/about.routes').then(m => m.ABOUT_ROUTES),
  },
  {
    path: ERoutes.ACCOUNT,
    loadChildren:
      () => import('./modules/account/account.routes').then(m => m.ACCOUNT_ROUTES),
    canActivate: [AuthGuard],
  },
  {
    path: ERoutes.BILL,
    loadChildren:
      () => import('./modules/bill/bill.routes').then(m => m.BILL_ROUTES),
    canActivate: [AuthGuard],
  },
  {
    path: ERoutes.PAYMENT,
    loadChildren:
      () => import('./modules/payment/payment.routes').then(m => m.PAYMENT_ROUTES),
    canActivate: [AuthGuard],
  },
  {
    path: '**',
    pathMatch: 'full',
    component: PageNotFoundComponent
  }
];
