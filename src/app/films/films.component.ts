import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Film } from '../model/film.model';
import { Image } from '../model/image.model';
import { AuthService } from '../services/auth.service';
import { FilmService } from '../services/film.service';

@Component({
  selector: 'app-films',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './films.component.html',
  styles: ``
})
export class FilmsComponent implements OnInit {
  films!: Film[];
  apiurl: string = 'http://localhost:8083/films/api';

  constructor(
    private filmService: FilmService,
    public authService: AuthService
  ) {}

  ngOnInit(): void {
    this.chargerFilms();
  }

  chargerFilms() {
    this.filmService.listeFilms().subscribe((films) => {
      this.films = films;
      this.films.forEach((film) => {
        if (film.images && film.images.length > 0) {
          film.imageStr = 'data:' + film.images[0].type + ';base64,' + film.images[0].image;
        } else if (film.image && film.image.idImage) {
          this.filmService.loadImage(film.image.idImage).subscribe((img: Image) => {
            film.imageStr = 'data:' + img.type + ';base64,' + img.image;
          });
        }
      });
    });
  }

  supprimerFilm(film: Film) {
    const conf = confirm('Etes-vous sûr ?');
    if (conf) {
      this.filmService.supprimerFilm(film.idFilm).subscribe(() => this.chargerFilms());
    }
  }
}
