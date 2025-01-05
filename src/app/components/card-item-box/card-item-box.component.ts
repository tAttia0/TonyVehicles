import { Component, Input } from '@angular/core';

export enum E_FONT_SIZE {
  small = "x-small",
  medium = "medium",
}
@Component({
  selector: 'app-card-item-box',
  standalone: true,
  templateUrl: './card-item-box.component.html',
  styleUrls: ['./card-item-box.component.scss'],
})
export class CardItemBoxComponent {

  @Input({ required: true }) title: string = ''
  @Input({ required: true }) value: string = ''
  @Input({ required: false }) FontSize: E_FONT_SIZE = E_FONT_SIZE.small

}
