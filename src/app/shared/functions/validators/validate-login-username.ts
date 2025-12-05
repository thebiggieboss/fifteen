import {IFormControl} from '../../interfaces/form-control.interface';

export function validateLoginUsername(userName: IFormControl<string>): IFormControl<string> {
  if (userName.value === null || userName.value === '') {
    userName.errors = ['Required'];
  }
  return userName;
}
