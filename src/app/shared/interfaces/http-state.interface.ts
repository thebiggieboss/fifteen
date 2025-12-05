export interface IHTTPState<T> {
  entity: T | null;
  loading: boolean;
  error: string | null;
}