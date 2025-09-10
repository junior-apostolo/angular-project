import { booleanAttribute, Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-card-button',
  templateUrl: './card-button.component.html',
  styleUrls: ['./card-button.component.scss']
})
export class CardButtonComponent {
  propBoolean: boolean = true;

  @Input({transform: booleanAttribute}) buttonDisbled: boolean = false;
  @Output('buttonClick') buttonClickEmitter = new EventEmitter<boolean>();

  onButtonClick() {
    console.log('Button clicked');
    this.buttonClickEmitter.emit(this.propBoolean);
  }
}
