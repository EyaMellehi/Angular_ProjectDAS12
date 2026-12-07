//l'ensemble des routes relatives à la fonctionnalité "conference"
import { Routes } from '@angular/router';
import { ConferenceList } from './conference-list/conference-list';
import { ConfDetails } from './conf-details/conf-details';

export const confRoutes: Routes = [
  { path: 'list', loadComponent: () => import('./conference-list/conference-list').then(m => m.ConferenceList) },
  {path: ':id', loadComponent: () => import('./conf-details/conf-details').then(m => m.ConfDetails)}, 

];  