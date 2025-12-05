import {Injectable} from '@angular/core';
import {IFormControl} from '../../../shared/interfaces/form-control.interface';
import {Store} from '../../../shared/classes/store.class';
import {catchError, first, Observable, tap, throwError} from 'rxjs';
import {SharedService} from '../../../shared/services/shared.service';
import {AuthHttpService} from '../../../shared/http-services/auth-http.service';
import {validateLoginUsername} from '../../../shared/functions/validators/validate-login-username';
import {IHTTPState} from '../../../shared/interfaces/http-state.interface';
import {defaultHttpState} from '../../../shared/constants/default-http-state';
import {AuthService} from '../../../shared/services/auth.service';
import {validateLoginPassword} from '../../../shared/functions/validators/validate-login-password';
import {formControlsHasErrors} from '../../../shared/functions/form-controls-has-errors';

export interface ILoginState {
  userName: IFormControl<string>;
  password: IFormControl<string>;
  APIResponse: IHTTPState<{ token: string }>;
}

export const defaultLoginState = {
  userName: { value: null, errors: null, disabled: false },
  password: { value: null, errors: null, disabled: false },
  APIResponse: defaultHttpState,
};

@Injectable()
export class LoginService {
  store = new Store<ILoginState>(defaultLoginState);
  userName$: Observable<IFormControl<string>> = this.store.select('userName');
  password$: Observable<IFormControl<string>> = this.store.select('password');
  APIResponse$: Observable<IHTTPState<{ token: string }>> = this.store.select('APIResponse');

  constructor(
    private sharedService: SharedService,
    private authHttpService: AuthHttpService,
    private authService: AuthService,
  ) {}

  setUserNameValue(payload: { value: string | null }): void {
    this.store.patchState({
      userName: { value: payload.value, errors: [], disabled: false }
    });
  }

  setPasswordValue(payload: { value: string | null }): void {
    this.store.patchState({
      password: { value: payload.value, errors: [], disabled: false }
    });
  }

  login(): void {
    const { userName, password } = this.validateLoginForm();
    this.store.patchState({ userName, password });
    if (formControlsHasErrors([userName, password])) {
      return;
    }
    this.store.patchState({ APIResponse: { ...defaultHttpState, loading: true } });
    this.authHttpService
      .login()
      .pipe(
        first(),
        tap(response =>
          this.store.patchState({
            APIResponse: { ...defaultHttpState, entity: response },
            userName: { value: null, errors: null, disabled: false },
          })
        ),
        tap(response => this.authService.setAuthToken(response.token)),
        tap(response => this.sharedService.fetchUser()),
        catchError(error => {
          this.store.patchState({ APIResponse: { ...defaultHttpState, error: error.error.error } });
          return throwError(() => error);
        }),
      ).subscribe();
  }

  validateLoginForm(): { userName: IFormControl<string>; password: IFormControl<string> } {
    const userName = validateLoginUsername(
      { ...this.store.getState().userName },
    );
    const password = validateLoginPassword(
      { ...this.store.getState().password },
    )
    return { userName, password };
  }
}
