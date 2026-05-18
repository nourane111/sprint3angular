import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-binding',
  imports: [FormsModule],
  templateUrl: './binding.html',
  styleUrl: './binding.css'
})
export class BindingComponent {
  protected titre: string = 'Apprendre le Databinding dans Angular 10';
  protected status: boolean = true;
  protected nom: string = 'nadhem bel hadj';

  protected changerTitre(): void {
    this.titre = 'Mon nouveau titre';
  }
}
