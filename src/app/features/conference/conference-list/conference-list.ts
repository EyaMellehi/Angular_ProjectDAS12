import { Component, inject, signal } from '@angular/core';
import { Conference } from '../../../Model/conference';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Card } from '../../../core/card/card';
import { ConferenceService } from '../../../services/conference-service';
@Component({
  imports: [CommonModule,FormsModule,Card],
  selector: 'app-conference-list',
  styleUrl: './conference-list.css',
  templateUrl: './conference-list.html',
})
export class ConferenceList {
  x=signal(2);
  searchItem='';
  favList=signal<Conference[]>([]);
  list=signal<Conference[]>([]);
  confserviceInject=inject(ConferenceService);//examen
  
  constructor(private confService: ConferenceService) {
    console.log(this.x());
    this.x.set(3);
    console.log(this.x());
    this.x.update(x => x + 1);
    console.log(this.x());
    this.list.set(this.confService.getConferenceList());
  }
  addToFavorites(conf:Conference) {
    if (this.favList().includes(conf)) {
      return alert('This conference is already in your favorites list.');
    }
    
    return this.favList().push(conf);
  }
  
addLike(id: number) {
  this.list.update(
    confs =>confs.map(c =>c.id === id? { ...c, nbLikes: c.nbLikes + 1 }: c));
}

  filter() {
    return this.list().filter(conf => conf.titre.toLowerCase().includes(this.searchItem.toLowerCase()));
  }
}
