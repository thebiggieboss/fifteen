import { ChangeDetectionStrategy, Component } from '@angular/core';
import {ListOfBillsComponent} from '../list-of-bills/list-of-bills.component';

@Component({
  selector: 'app-bill-page',
  standalone: true,
  imports: [
    ListOfBillsComponent
  ],
  templateUrl: './bill-page.component.html',
  styleUrl: './bill-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class BillPageComponent {}
