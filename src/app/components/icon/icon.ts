import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-icon',
  imports: [],
  templateUrl: './icon.html',
  styleUrl: './icon.css',
})
export class Icon {
  @Input() iconSrc: string = 'example.png';
  @Input() iconAlt: string = '';


}
