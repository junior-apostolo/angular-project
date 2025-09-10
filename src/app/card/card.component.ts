import { booleanAttribute, Component, Input, numberAttribute } from '@angular/core';

function transformPlanType(value: string) {
  return value.trim().toUpperCase();
}

@Component({
  selector: 'app-card',
  templateUrl: './card.component.html',
  styleUrls: ['./card.component.scss'],
})
export class CardComponent {
  @Input({required: true, transform: numberAttribute}) planPrice: number = 0;
  @Input({transform: (value: string) => transformPlanType(value)}) planType: string = '';

  buttonClicked(eventEmitted: boolean) {
    console.log(eventEmitted);
    console.log('Button click received in CardComponent');
  }
}
