import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Film } from '../model/film.model';
import { Genre } from '../model/genre.model';
import { Image } from '../model/image.model';
import { FilmService } from '../services/film.service';

@Component({
  selector: 'app-add-film',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './add-film.component.html',
  styles: ``
})
export class AddFilmComponent implements OnInit {
  newFilm = new Film();
  genres!: Genre[];
  newIdGenre!: number;
  uploadedImage!: File;
  imagePath: any;

  constructor(
    private filmService: FilmService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.filmService.listeGenres().subscribe((genres) => {
      this.genres = genres._embedded.genres;
      if (this.genres.length > 0) {
        this.newIdGenre = this.genres[0].idGenre;
      }
    });
  }

  addFilm() {
    this.filmService.uploadImage(this.uploadedImage, this.uploadedImage.name).subscribe((img: Image) => {
      this.newFilm.image = img;
      this.newFilm.genre = this.genres.find((genre) => genre.idGenre == this.newIdGenre)!;
      this.filmService.ajouterFilm(this.newFilm).subscribe((film) => {
        this.filmService.uploadImageFS(this.uploadedImage, this.uploadedImage.name, film.idFilm).subscribe(() => {
          this.router.navigate(['films']);
        });
      });
    });
  }

  onImageUpload(event: any) {
    this.uploadedImage = event.target.files[0];

    const reader = new FileReader();
    reader.readAsDataURL(this.uploadedImage);
    reader.onload = () => {
      this.imagePath = reader.result;
    };
  }
}
