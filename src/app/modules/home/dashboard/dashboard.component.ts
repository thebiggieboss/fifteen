import { ChangeDetectionStrategy, Component } from '@angular/core';
import {DashboardService} from './dashboard.service';
import {ListOfBillsComponent} from '../../bill/list-of-bills/list-of-bills.component';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  providers: [[DashboardService]],
  imports: [
    ListOfBillsComponent
  ],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class DashboardComponent {

}
