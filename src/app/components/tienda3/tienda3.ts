import { Component, inject } from '@angular/core';
import { Comunicacion } from '../../services/comunicacion';

@Component({
  selector: 'app-tienda3',
  imports: [],
  templateUrl: './tienda3.html',
  styleUrl: './tienda3.css',
})
export class Tienda3 {

  public _comunicacionService: Comunicacion = inject(Comunicacion);

}
