import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Film } from '../model/film.model';
import { Genre } from '../model/genre.model';
import { Image } from '../model/image.model';
import { FilmService } from '../services/film.service';

@Component({
  selector: 'app-update-film',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './update-film.component.html',
  styles: ``
})
export class UpdateFilmComponent implements OnInit {
  currentFilm = new Film();
  genres!: Genre[];
  updatedGenreId!: number;
  myImage!: string;
  uploadedImage!: File;
  isImageUpdated: Boolean = false;

  constructor(
    private activatedRoute: ActivatedRoute,
    private router: Router,
    private filmService: FilmService
  ) {}

  ngOnInit(): void {
    this.filmService.listeGenres().subscribe((genres) => {
      this.genres = genres._embedded.genres;
    });

    this.filmService.consulterFilm(this.activatedRoute.snapshot.params['id']).subscribe((film) => {
      this.currentFilm = film;
      this.updatedGenreId = this.currentFilm.genre.idGenre;
      if (this.currentFilm.image?.idImage) {
        this.filmService.loadImage(this.currentFilm.image.idImage).subscribe((img: Image) => {
          this.myImage = 'data:' + img.type + ';base64,' + img.image;
        });
      }
    });
  }

  updateFilm() {
    this.currentFilm.genre = this.genres.find((genre) => genre.idGenre == this.updatedGenreId)!;
    if (this.isImageUpdated) {
      this.filmService.uploadImage(this.uploadedImage, this.uploadedImage.name).subscribe((img: Image) => {
        this.currentFilm.image = img;
        this.filmService.updateFilm(this.currentFilm).subscribe(() => {
          this.router.navigate(['films']);
        });
      });
    } else {
      this.filmService.updateFilm(this.currentFilm).subscribe(() => {
        this.router.navigate(['films']);
      });
    }
  }

  onImageUpload(event: any) {
    if (event.target.files && event.target.files.length) {
      this.uploadedImage = event.target.files[0];
      this.isImageUpdated = true;
      const reader = new FileReader();
      reader.readAsDataURL(this.uploadedImage);
      reader.onload = () => {
        this.myImage = reader.result as string;
      };
    }
  }

  onAddImageFilm() {
    this.filmService.uploadImageProd(this.uploadedImage, this.uploadedImage.name, this.currentFilm.idFilm).subscribe((img: Image) => {
      if (!this.currentFilm.images) {
        this.currentFilm.images = [];
      }
      this.currentFilm.images.push(img);
    });
  }

  supprimerImage(img: Image) {
    const conf = confirm('Etes-vous sûr ?');
    if (conf) {
      this.filmService.supprimerImage(img.idImage).subscribe(() => {
        const index = this.currentFilm.images.indexOf(img, 0);
        if (index > -1) {
          this.currentFilm.images.splice(index, 1);
        }
      });
    }
  }
}
