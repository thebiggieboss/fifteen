import {Injectable} from '@angular/core';
import {Observable} from 'rxjs';
import {HttpClient} from '@angular/common/http';
import {CoreHttpService} from './core-http.service';
import {AuthService} from '../services/auth.service';
import {IUser} from '../interfaces/user.interface';
import {CommonErrorService} from '../services/common-error.service';

@Injectable({ providedIn: 'root' })
export class UserHttpService extends CoreHttpService {
  constructor(
    public override authService: AuthService,
    public override commonErrorService: CommonErrorService,
    public override httpClient: HttpClient,
  ) {
    super(authService, commonErrorService, httpClient);
  }

  getUser(): Observable<IUser> {
    return this.get<IUser>('/mocks/user.json');
    // TODO: Mock, Error case
    // return this.get<IUser>(
    //   '/mocks/user.json',
    //   {
    //     status: 403,
    //     error: {
    //       error: 'Session expired',
    //       messages: [],
    //       systemMessage: '001',
    //     },
    //   }
    // );
  }
}
