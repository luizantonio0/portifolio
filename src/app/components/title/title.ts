import { Component, Input } from '@angular/core';
import { UpperCasePipe } from '@angular/common';

@Component({
  selector: 'app-title',
  imports: [UpperCasePipe],
  templateUrl: './title.html',
  styleUrl: './title.css',
})
export class Title {
  @Input() text: string = '';
}
