import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Genre } from '../model/genre.model';
import { FilmService } from '../services/film.service';
import { UpdateGenreComponent } from '../update-genre/update-genre.component';

@Component({
  selector: 'app-liste-genres',
  standalone: true,
  imports: [CommonModule, UpdateGenreComponent],
  templateUrl: './liste-genres.component.html',
  styles: ``
})
export class ListeGenresComponent implements OnInit {
  genres!: Genre[];
  updatedGenre: Genre = { idGenre: 0, nomGenre: '' };
  ajout: boolean = true;

  constructor(private filmService: FilmService) {}

  ngOnInit(): void {
    this.chargerGenres();
  }

  chargerGenres() {
    this.filmService.listeGenres().subscribe((genres) => {
      this.genres = genres._embedded.genres;
    });
  }

  genreUpdated(genre: Genre) {
    const request = this.ajout ? this.filmService.ajouterGenre(genre) : this.filmService.updateGenre(genre);

    request.subscribe(() => {
      this.chargerGenres();
      this.updatedGenre = { idGenre: 0, nomGenre: '' };
      this.ajout = true;
    });
  }

  updateGenre(genre: Genre) {
    this.updatedGenre = { ...genre };
    this.ajout = false;
  }
}
