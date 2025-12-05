import { ChangeDetectionStrategy, Component } from '@angular/core';
import {AsyncPipe, NgIf} from '@angular/common';
import {Observable} from 'rxjs';
import {IHTTPState} from '../../interfaces/http-state.interface';
import {SharedService} from '../../services/shared.service';
import {Router} from '@angular/router';
import {ERoutes} from '../../enums/routes.enum';
import {IUser} from '../../interfaces/user.interface';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [AsyncPipe, NgIf],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class HeaderComponent {
  user$!: Observable<IHTTPState<IUser>>;

  constructor(
    private sharedService: SharedService,
    private router: Router,
  ) {
    this.user$ = this.sharedService.user$;
  }

  navToHome(): void {
    this.router.navigate([ERoutes.HOME])
  }

  navToAbout(): void {
    this.router.navigate([ERoutes.ABOUT])
  }

  navToAccount(): void {
    this.router.navigate([ERoutes.ACCOUNT]);
  }
}
