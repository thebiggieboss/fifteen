import {Injectable} from '@angular/core';
import {Store} from '../classes/store.class';
import {catchError, first, Observable, tap, throwError} from 'rxjs';
import {UserHttpService} from '../http-services/user-http.service';
import {IHTTPState} from '../interfaces/http-state.interface';
import {defaultHttpState} from '../constants/default-http-state';
import {IUser} from '../interfaces/user.interface';

export interface ISharedState {
  user: IHTTPState<IUser>;
}

export const defaultSharedState: ISharedState = {
  user: defaultHttpState,
}

@Injectable({ providedIn: 'root' })
export class SharedService {
  store = new Store<ISharedState>(defaultSharedState);
  user$: Observable<IHTTPState<IUser>> = this.store.select('user');

  constructor(private userHttpService: UserHttpService) {}

  fetchUser(): void {
    this.store.patchState({ user: { ...defaultHttpState, loading: true } })
    this.userHttpService.getUser().pipe(
      first(),
      tap(response => this.store.patchState({ user: { ...defaultHttpState, entity: response } })),
      catchError(error => {
        this.store.patchState({ user: { ...defaultHttpState, error: error.error } });
        return throwError(() => error);
      }),
    ).subscribe();
  }
}
