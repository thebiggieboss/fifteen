import {Injectable} from '@angular/core';
import {ICommonError} from '../interfaces/common-error.interface';
import {Observable} from 'rxjs';
import {Store} from '../classes/store.class';

export interface ICommonErrorState {
  commonError: ICommonError | null;
}

export const defaultCommonErrorState = {
  commonError: null,
};

@Injectable({ providedIn: 'root' })
export class CommonErrorService {
  store = new Store<ICommonErrorState>(defaultCommonErrorState);
  commonError$: Observable<ICommonError | null> = this.store.select('commonError');

  setCommonError(commonError: ICommonError): void {
    this.store.patchState({ commonError });
  }
}