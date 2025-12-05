import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DesktopTemplateComponent } from '../../../shared/templates/desktop-template/desktop-template.component';
import { AccountPageService } from './account-page.service';

@Component({
  selector: 'app-account-page',
  standalone: true,
  providers: [[AccountPageService]],
  imports: [DesktopTemplateComponent],
  templateUrl: './account-page.component.html',
  styleUrl: './account-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AccountPageComponent {}
