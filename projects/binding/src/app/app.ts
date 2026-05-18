import { Component } from '@angular/core';
import { BindingComponent } from './binding/binding';

@Component({
  selector: 'app-root',
  imports: [BindingComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {}
