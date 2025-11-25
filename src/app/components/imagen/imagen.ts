import { Component } from '@angular/core';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-imagen',
  imports: [],
  templateUrl: './imagen.html',
  styleUrl: './imagen.css',
})
export class Imagen {
  imageUrl: string | null = null;
  fileImage: File  | null = null;
  //prediccion$: Observable<any[]|null>;
  //loading$: Observable<boolean>;
  //error$:Observable<string|null>;
}
