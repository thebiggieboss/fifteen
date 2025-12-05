import { Injectable } from '@angular/core';
import { Store } from '../../../shared/classes/store.class';
import { Observable } from 'rxjs';

@Injectable()
export class AboutPageService {
  store = new Store<any>({ count: 0 });
  count$: Observable<string> = this.store.select<string>('count');

  incrementCount(): void {
    const state = this.store.getState();
    this.store.patchState({ count: state.count + 1 });
  }
}
