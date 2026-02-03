import { computed, Injectable, signal } from '@angular/core';
import { Producto } from '../models/auxiliar';

@Injectable({
  providedIn: 'root',
})
export class CarritoService {

  //private _productos = signal<Producto[]>([]);
  private _productos = signal<Array <Producto>>([]);

  // Variable productos de solo lectura
  productos = this._productos.asReadonly();

  total = computed(() => {
    return this._productos().reduce((acc, prod) => acc + prod.precio * prod.cantidad, 0);
  });

  // Método para agregar productos al carrito
  agregarProducto(producto: Producto): void {
   this._productos.update((pc) => {
      const existe = pc.find((p) => p.id === producto.id);
      if (existe) {
        return pc.map((p) =>
          p.id === producto.id
            ? { ...p, cantidad: p.cantidad + producto.cantidad }
            : p
        );
      } else {
        return [...pc, producto];
      }
    }); 
  }

  // Método para eliminar productos del carrito
  eliminarProducto(id: number): void {
    this._productos.update((pc) => pc.filter((p) => p.id !== id));
  }

  // Método para cambiar la cantidad de un producto en el carrito
  cambiarCantidad(id: number, cantidad: number): void {
    return this._productos.update((pc) =>
      pc.map((p) =>
        p.id === id ? { ...p, cantidad } : p
      )
    );
  }

  // Método para vaciar el carrito
  vaciarCarrito(){
    this._productos.set([]);
  }
  
}
