import {Injectable} from '@angular/core';
import {CoreHttpService} from './core-http.service';
import {AuthService} from '../services/auth.service';
import {CommonErrorService} from '../services/common-error.service';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';
import {IBill} from '../interfaces/bill.interface';

@Injectable()
export class BillHttpService extends CoreHttpService {
  constructor(
    public override authService: AuthService,
    public override commonErrorService: CommonErrorService,
    public override httpClient: HttpClient,
  ) {
    super(authService, commonErrorService, httpClient);
  }

  getListOfBills(): Observable<{ bills: IBill[] }> {
    return this.get<{ bills: IBill[] }>('/mocks/bills.json');
  }
}
