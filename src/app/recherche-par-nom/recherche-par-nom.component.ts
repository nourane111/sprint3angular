import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Film } from '../model/film.model';
import { SearchFilterPipe } from '../search-filter.pipe';
import { FilmService } from '../services/film.service';

@Component({
  selector: 'app-recherche-par-nom',
  standalone: true,
  imports: [FormsModule, CommonModule, SearchFilterPipe],
  templateUrl: './recherche-par-nom.component.html',
  styles: ``
})
export class RechercheParNomComponent implements OnInit {
  nomFilm!: string;
  films!: Film[];
  allFilms!: Film[];
  searchTerm!: string;

  constructor(private filmService: FilmService) {}

  ngOnInit(): void {
    this.filmService.listeFilms().subscribe((films) => {
      this.films = films;
      this.allFilms = films;
    });
  }

  rechercherFilms() {
    if (this.nomFilm) {
      this.filmService.rechercherParNom(this.nomFilm).subscribe((films) => {
        this.films = films;
      });
    } else {
      this.filmService.listeFilms().subscribe((films) => {
        this.films = films;
      });
    }
  }

  onKeyUp(filterText: string) {
    this.films = this.allFilms.filter((item) => item.nomFilm.toLowerCase().includes(filterText.toLowerCase()));
  }
}
