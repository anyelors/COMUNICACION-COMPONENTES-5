import { Component, inject, OnInit } from '@angular/core';
import { Comunicacion } from '../../services/comunicacion';

@Component({
  selector: 'app-tienda2',
  imports: [],
  templateUrl: './tienda2.html',
  styleUrl: './tienda2.css',
})
export class Tienda2 implements OnInit{

  public _comunicacionService: Comunicacion = inject(Comunicacion);

  ngOnInit(): void {
    this._comunicacionService.precio.set(56000);
  }

}
