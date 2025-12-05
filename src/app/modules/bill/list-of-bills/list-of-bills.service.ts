import {Injectable} from '@angular/core';
import {IHTTPState} from '../../../shared/interfaces/http-state.interface';
import {IBill} from '../../../shared/interfaces/bill.interface';
import {defaultHttpState} from '../../../shared/constants/default-http-state';
import {Store} from '../../../shared/classes/store.class';
import {BillHttpService} from '../../../shared/http-services/bill-http.service';
import {catchError, first, tap, throwError} from 'rxjs';

export interface IListOfBillsState {
  list: IHTTPState<IBill[]>;
}

export const defaultListOfBillsState: IListOfBillsState = {
  list: defaultHttpState,
};

@Injectable()
export class ListOfBillsService {
  store = new Store<IListOfBillsState>(defaultListOfBillsState);

  constructor(private billHttpService: BillHttpService) {}

  getList(): void {
    this.store.patchState({ list: { ...defaultHttpState, loading: true } });
    this.billHttpService.getListOfBills().pipe(
      first(),
      tap(
        response => this.store.patchState(
          { list: { ...defaultHttpState, entity: response.bills } },
        )
      ),
      catchError(error => {
        this.store.patchState({ list: { ...defaultHttpState, error } });
        return throwError(() => error);
      })
    ).subscribe();
  }
}