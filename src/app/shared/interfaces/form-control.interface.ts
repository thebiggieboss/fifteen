export interface IFormControl<T> {
  value: T | null;
  errors: string[] | null;
  disabled: boolean;
}
