import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Imagen } from "./components/imagen/imagen";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Imagen],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('frontend_taller');
}
