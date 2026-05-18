import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Film } from '../model/film.model';
import { Genre } from '../model/genre.model';
import { FilmService } from '../services/film.service';

@Component({
  selector: 'app-recherche-par-genre',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './recherche-par-genre.component.html',
  styles: ``
})
export class RechercheParGenreComponent implements OnInit {
  films!: Film[];
  idGenre!: number;
  genres!: Genre[];

  constructor(private filmService: FilmService) {}

  ngOnInit(): void {
    this.filmService.listeGenres().subscribe((genres) => {
      this.genres = genres._embedded.genres;
    });
  }

  onChange() {
    this.filmService.rechercherParGenre(this.idGenre).subscribe((films) => {
      this.films = films;
    });
  }
}
