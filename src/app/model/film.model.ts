import { Genre } from './genre.model';
import { Image } from './image.model';

export class Film {
  idFilm!: number;
  nomFilm!: string;
  prixFilm!: number;
  dateCreation!: Date;
  genre!: Genre;
  image!: Image;
  images!: Image[];
  imageStr!: string;
  imagePath!: string;
}
