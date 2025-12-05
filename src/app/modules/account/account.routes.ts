import {Route} from '@angular/router';
import {AccountPageComponent} from './account-page/account-page.component';

export const ACCOUNT_ROUTES: Route[] = [
  {
    path: '',
    component: AccountPageComponent,
  }
];
