import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Comunicacion {

  precio = signal<number>(456); //precio: number = 456;

  cambiarPrecio(nuevoPrecio: number) {
    this.precio.set(nuevoPrecio); //this.precio = nuevoPrecio;
  }
  
}
