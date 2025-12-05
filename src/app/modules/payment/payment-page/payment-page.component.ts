import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-payment-page',
  standalone: true,
  imports: [],
  templateUrl: './payment-page.component.html',
  styleUrl: './payment-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class PaymentPageComponent {}
