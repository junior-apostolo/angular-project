import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-card',
  templateUrl: './card.component.html',
  styleUrls: ['./card.component.scss'],
})
export class CardComponent {
  @Input({required: true}) planPrice: number = 0;

  private _planType: string = '';

  get planType(): string {
    return this._planType;
  }

  @Input()
  set planType(value: string) {
    this._planType = value.toUpperCase();
  };

  buttonClicked(eventEmitted: boolean) {
    console.log(eventEmitted);
    console.log('Button click received in CardComponent');
  }
}
