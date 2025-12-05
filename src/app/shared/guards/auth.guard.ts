import { Injectable } from '@angular/core';
import {
  CanActivate,
  GuardResult,
  MaybeAsync,
  Router
} from '@angular/router';
import { SharedService } from '../services/shared.service';
import { filter, map } from 'rxjs/operators';

@Injectable({ providedIn: 'root' })
export class AuthGuard implements CanActivate {
  constructor(
    private sharedService: SharedService,
    private router: Router,
  ) {}

  canActivate(): MaybeAsync<GuardResult> {
    return this.sharedService.user$.pipe(
      filter(user => !user.loading),
      map(
        user => user.entity !== null || this.router.createUrlTree(['/'])
      ),
    );
  }
}
