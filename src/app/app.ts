import { Component, signal } from '@angular/core';
// import { RouterOutlet } from '@angular/router';
import { NavBar } from '../app/nav-bar/nav-bar';
import { Products } from './products/products';
import { Slider } from './slider/slider';
import { Footer } from './footer/footer';

@Component({
  selector: 'app-root',
  imports: [NavBar, Products, Slider, Footer],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('E-Commerce');
}
