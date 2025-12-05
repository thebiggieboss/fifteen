import {Injectable} from '@angular/core';
import {CoreHttpService} from './core-http.service';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';
import {AuthService} from '../services/auth.service';
import {CommonErrorService} from '../services/common-error.service';

@Injectable()
export class AuthHttpService extends CoreHttpService {
  constructor(
    public override authService: AuthService,
    public override commonErrorService: CommonErrorService,
    public override httpClient: HttpClient,
  ) {
    super(authService, commonErrorService, httpClient);
  }

  login(): Observable<{ token: string }> {
    return this.get<{ token: string }>('/mocks/login.json');
    // TODO: Mock, error case
    // return this.get<{ token: string }>(
    //   '/mocks/login.json',
    //   {
    //     status: 400,
    //     error: {
    //       error: 'Incorrect password',
    //       messages: [],
    //       systemMessage: '001',
    //     },
    //   }
    // );
  }
}
