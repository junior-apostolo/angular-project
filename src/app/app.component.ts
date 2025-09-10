import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  cardPlanType: string = 'Simples';
  cardPlanPrice: number = 500;

  handlePlanType(value: string) {
    this.cardPlanType = value;
  }
}
