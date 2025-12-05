import {ChangeDetectionStrategy, Component} from '@angular/core';
import {HeaderComponent} from '../../components/header/header.component';
import {SharedService} from '../../services/shared.service';
import {Observable} from 'rxjs';
import {AsyncPipe, NgIf} from '@angular/common';
import {CommonErrorComponent} from '../../components/common-error/common-error.component';
import {IHTTPState} from '../../interfaces/http-state.interface';
import {IUser} from '../../interfaces/user.interface';
import {ICommonError} from '../../interfaces/common-error.interface';
import {CommonErrorService} from '../../services/common-error.service';

@Component({
  selector: 'app-desktop-template',
  standalone: true,
  imports: [HeaderComponent, NgIf, AsyncPipe, CommonErrorComponent],
  templateUrl: './desktop-template.component.html',
  styleUrl: './desktop-template.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class DesktopTemplateComponent {
  commonError$!: Observable<ICommonError | null>;
  user$!: Observable<IHTTPState<IUser>>;

  constructor(private sharedService: SharedService, private commonErrorService: CommonErrorService) {
    this.commonError$ = this.commonErrorService.commonError$;
    this.user$ = this.sharedService.user$;
  }
}
