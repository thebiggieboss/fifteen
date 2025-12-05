import { BehaviorSubject, Observable } from 'rxjs';
import { map } from 'rxjs/operators';

export class Store<T> {
  private _state$!: BehaviorSubject<T>;
  get state$(): Observable<T> {
    return this._state$.asObservable();
  }

  constructor(state: T) {
    this._state$ = new BehaviorSubject<T>(state);
  }

  getState(): T {
    return this._state$.getValue();
  }

  setState(state: T): void {
    this._state$.next(state);
  }

  patchState(state: any): void {
    this._state$.next({
      ...this._state$.getValue(),
      ...state,
    });
  }

  select<T>(key: string): Observable<T> {
    return this.state$.pipe(map((state: any) => state[key]));
  }
}
