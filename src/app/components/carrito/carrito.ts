import { Component, inject } from '@angular/core';
import { CarritoService } from '../../services/carrito-service';

@Component({
  selector: 'app-carrito',
  imports: [],
  templateUrl: './carrito.html',
  styleUrl: './carrito.css',
})
export class Carrito {

  private _carritoService: CarritoService = inject(CarritoService);

  productos = this._carritoService.productos;
  total = this._carritoService.total;

  cambiarCantidad(id:number, cantidad:number) {
    this._carritoService.cambiarCantidad(id, cantidad);
  }

  eliminar(id:number){
    this._carritoService.eliminarProducto(id);
  }

}
