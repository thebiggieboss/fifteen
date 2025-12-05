import {ChangeDetectionStrategy, Component} from '@angular/core';
import {AboutPageService} from './about-page.service';
import {Observable} from 'rxjs';
import {AsyncPipe} from '@angular/common';
import {DesktopTemplateComponent} from '../../../shared/templates/desktop-template/desktop-template.component';

@Component({
  selector: 'app-about-page',
  standalone: true,
  providers: [[AboutPageService]],
  imports: [AsyncPipe, DesktopTemplateComponent],
  templateUrl: './about-page.component.html',
  styleUrl: './about-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AboutPageComponent {
  count$!: Observable<string>;

  constructor(private aboutPageService: AboutPageService) {
    this.count$ = this.aboutPageService.count$;
  }

  increment(): void {
    this.aboutPageService.incrementCount();
  }
}
