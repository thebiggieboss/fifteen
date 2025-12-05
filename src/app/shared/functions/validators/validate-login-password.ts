import {IFormControl} from '../../interfaces/form-control.interface';

export function validateLoginPassword(password: IFormControl<string>): IFormControl<string> {
  if (password.value === null || password.value === '') {
    password.errors = ['Required'];
    return password;
  }
  if (password.value.length < 8) {
    password.errors = ['Minimum length is 8 characters'];
    return password;
  }
  return password;
}
