import {IHTTPState} from '../interfaces/http-state.interface';

export const defaultHttpState: IHTTPState<any> = {
  entity: null,
  loading: false,
  error: null,
};