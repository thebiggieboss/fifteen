import {IFormControl} from '../interfaces/form-control.interface';

export function formControlsHasErrors(formControls: IFormControl<any>[]): boolean {
  return formControls.some(fc => fc.errors?.length)
}