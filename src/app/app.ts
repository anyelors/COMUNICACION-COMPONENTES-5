import { Component, signal } from '@angular/core';
import { Carrito } from "./components/carrito/carrito";
import { Alimentacion } from "./components/alimentacion/alimentacion";

@Component({
  selector: 'app-root',
  imports: [Carrito, Alimentacion],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  
}
