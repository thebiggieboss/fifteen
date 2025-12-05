import {ChangeDetectionStrategy, Component, OnInit} from '@angular/core';
import {DesktopTemplateComponent} from '../../templates/desktop-template/desktop-template.component';
import {commonErrors} from '../../constants/common-errors';
import {CommonErrorService} from '../../services/common-error.service';

@Component({
  selector: 'app-page-not-found',
  standalone: true,
  imports: [DesktopTemplateComponent],
  templateUrl: './page-not-found.component.html',
  styleUrl: './page-not-found.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class PageNotFoundComponent implements OnInit {
  constructor(private commonErrorService: CommonErrorService) {}

  ngOnInit() {
    this.commonErrorService.setCommonError(commonErrors[404]);
  }
}
