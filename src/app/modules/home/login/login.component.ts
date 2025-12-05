import { ChangeDetectionStrategy, Component } from '@angular/core';
import {AuthHttpService} from '../../../shared/http-services/auth-http.service';
import {LoginService} from './login.service';
import {Observable} from 'rxjs';
import {IFormControl} from '../../../shared/interfaces/form-control.interface';
import {AsyncPipe, NgIf} from '@angular/common';
import {FormsModule} from '@angular/forms';
import {map} from 'rxjs/operators';
import {IHTTPState} from '../../../shared/interfaces/http-state.interface';

@Component({
  selector: 'app-login',
  standalone: true,
  providers: [[LoginService, AuthHttpService]],
  imports: [AsyncPipe, FormsModule, NgIf],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class LoginComponent {
  userName$!: Observable<IFormControl<string>>;
  password$!: Observable<IFormControl<string>>;
  APIResponse$!: Observable<IHTTPState<{ token: string }>>;
  disabled$!: Observable<boolean>;
  APIError$!: Observable<string | null>;

  constructor(private loginService: LoginService) {
    this.userName$ = this.loginService.userName$;
    this.password$ = this.loginService.password$;
    this.APIResponse$ = this.loginService.APIResponse$;
    this.APIError$ = this.APIResponse$.pipe(
      map(APIResponse => APIResponse.error),
    );
    this.disabled$ = this.APIResponse$.pipe(
      map(APIResponse => APIResponse.loading)
    );
  }

  setUserNameValue(value: string | null): void {
    this.loginService.setUserNameValue({ value });
  }

  setPasswordValue(value: string | null): void {
    this.loginService.setPasswordValue({ value });
  }

  login(): void {
    this.loginService.login();
  }
}
