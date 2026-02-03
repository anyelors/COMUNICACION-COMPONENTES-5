import { Component, inject } from '@angular/core';
import { Comunicacion } from '../../services/comunicacion';

@Component({
  selector: 'app-tienda1',
  imports: [],
  templateUrl: './tienda1.html',
  styleUrl: './tienda1.css',
})
export class Tienda1 {

  public _comunicacionService: Comunicacion = inject(Comunicacion);

}
