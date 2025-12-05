import { ChangeDetectionStrategy, Component } from '@angular/core';
import {Observable} from 'rxjs';
import {AsyncPipe} from '@angular/common';
import {ICommonError} from '../../interfaces/common-error.interface';
import {CommonErrorService} from '../../services/common-error.service';

@Component({
  selector: 'app-common-error',
  standalone: true,
  imports: [AsyncPipe],
  templateUrl: './common-error.component.html',
  styleUrl: './common-error.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class CommonErrorComponent {
  commonError$!: Observable<ICommonError | null>;

  constructor(private commonErrorService: CommonErrorService) {
    this.commonError$ = this.commonErrorService.commonError$;
  }
}
