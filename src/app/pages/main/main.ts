import { Component } from '@angular/core';
import { Title } from "../../components/title/title";
import { ActorPicture } from "../../components/actor-picture/actor-picture";
import { MainButton } from "../../components/main-button/main-button";
import { Icon } from '../../components/icon/icon';

@Component({
  selector: 'app-main',
  imports: [Title, ActorPicture, MainButton, Icon],
  templateUrl: './main.html',
  styleUrl: './main.css',
})
export class Main {

}
