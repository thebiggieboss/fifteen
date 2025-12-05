import {ChangeDetectionStrategy, Component} from '@angular/core';
import {DesktopTemplateComponent} from '../../../shared/templates/desktop-template/desktop-template.component';
import {HomePageService} from './home-page.service';
import {LoginComponent} from '../login/login.component';
import {SharedService} from '../../../shared/services/shared.service';
import {Observable} from 'rxjs';
import {IHTTPState} from '../../../shared/interfaces/http-state.interface';
import {AsyncPipe, NgIf} from '@angular/common';
import {IUser} from '../../../shared/interfaces/user.interface';
import {DashboardComponent} from '../dashboard/dashboard.component';

@Component({
  selector: 'app-home-page',
  standalone: true,
  providers: [[HomePageService]],
  imports: [DesktopTemplateComponent, LoginComponent, NgIf, AsyncPipe, DashboardComponent],
  templateUrl: './home-page.component.html',
  styleUrl: './home-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomePageComponent {
  user$!: Observable<IHTTPState<IUser>>;

  constructor(private sharedService: SharedService) {
    this.user$ = this.sharedService.user$;
  }
}
