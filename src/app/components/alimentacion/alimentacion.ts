import { Component, inject, signal } from '@angular/core';
import { CarritoService } from '../../services/carrito-service';
import { Producto } from '../../models/auxiliar';

@Component({
  selector: 'app-alimentacion',
  imports: [],
  templateUrl: './alimentacion.html',
  styleUrl: './alimentacion.css',
})
export class Alimentacion {

  private _carritoService:CarritoService = inject(CarritoService);

  aguaFontabella:Producto={
    id:345,
    nombre:"Agua Mineral",
    precio:1.75,
    cantidad:2
  }
  
  arrozSos:Producto={
    id:124,
    nombre:"Arroz SOS",
    precio:2.20,
    cantidad:1
  }

  chocolateSuchard:Producto={
    id:3456,
    nombre:"Chocolate Suchard",
    precio:1.80,
    cantidad:5
  }

  //productos:Array<Producto> = [this.aguaFontabella, this.arrozSos, this.chocolateSuchard];
  productos = signal<Array <Producto>>([this.aguaFontabella, this.arrozSos, this.chocolateSuchard]);

  agregarProducto(elProducto:Producto){
    this._carritoService.agregarProducto(elProducto)
  }

}
