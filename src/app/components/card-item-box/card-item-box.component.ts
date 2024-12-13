import { Component, Input, input } from '@angular/core';

@Component({
  selector: 'app-card-item-box',
  standalone:true,
  templateUrl: './card-item-box.component.html',
  styleUrls: ['./card-item-box.component.scss'],
})
export class CardItemBoxComponent {

  @Input({ required: true }) title: string = ''
  @Input({ required: true }) value: string = ''

}
