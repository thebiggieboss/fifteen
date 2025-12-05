import {ChangeDetectionStrategy, Component, OnInit} from '@angular/core';
import {ListOfBillsService} from './list-of-bills.service';
import {BillHttpService} from '../../../shared/http-services/bill-http.service';

@Component({
  selector: 'app-list-of-bills',
  standalone: true,
  providers: [[ListOfBillsService, BillHttpService]],
  imports: [],
  templateUrl: './list-of-bills.component.html',
  styleUrl: './list-of-bills.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ListOfBillsComponent implements OnInit {
  constructor(private listOfBillsService: ListOfBillsService) {}

  ngOnInit() {
    this.listOfBillsService.getList();
  }
}
