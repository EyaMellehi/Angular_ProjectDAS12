import { Component, input ,output} from '@angular/core';
import { Conference } from '../../Model/conference';
import { CommonModule } from '@angular/common';

@Component({
  imports: [CommonModule],
  selector: 'app-card',
  styleUrl: './card.css',
  templateUrl: './card.html',
})
export class Card {
  conf=input.required<Conference>();
  likerFromCard = output<number>();
  addToFavoritesFromCard=output<Conference>();
}
