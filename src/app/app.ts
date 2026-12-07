import { Component, signal } from '@angular/core';
import { Header } from './core/header/header';
import { Footer } from './core/footer/footer';
import { Home } from './core/home/home';
import { ConferenceList } from './features/conference/conference-list/conference-list';
import { RouterOutlet } from '@angular/router';

@Component({
  imports: [RouterOutlet, Header, Home, Footer,ConferenceList],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('projet1');
}
