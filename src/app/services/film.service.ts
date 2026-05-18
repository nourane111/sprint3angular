import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, map } from 'rxjs';
import { environment } from '../../environments/environment';
import { Film } from '../model/film.model';
import { GenreWrapper } from '../model/genre-wrapper.model';
import { Genre } from '../model/genre.model';
import { Image } from '../model/image.model';

const httpOptions = {
  headers: new HttpHeaders({ 'Content-Type': 'application/json' })
};

interface GenreApi {
  idGenre: number;
  nomGenre: string;
}

interface GenreWrappedApi {
  _embedded?: {
    genres?: GenreApi[];
  };
}

@Injectable({
  providedIn: 'root'
})
export class FilmService {
  apiURL: string = environment.apiURL;
  apiURLGen: string = environment.apiURLGen;
  apiURLGenRest: string = environment.apiURLGenRest;

  constructor(private http: HttpClient) {}

  listeFilms(): Observable<Film[]> {
    return this.http.get<Film[]>(`${this.apiURL}/all`);
  }

  ajouterFilm(film: Film): Observable<Film> {
    const filmToCreate = {
      ...film,
      idFilm: undefined
    };
    return this.http.post<Film>(`${this.apiURL}/addprod`, filmToCreate, httpOptions);
  }

  supprimerFilm(id: number) {
    const url = `${this.apiURL}/delprod/${id}`;
    return this.http.delete(url, httpOptions);
  }

  consulterFilm(id: number): Observable<Film> {
    const url = `${this.apiURL}/getbyid/${id}`;
    return this.http.get<Film>(url);
  }

  updateFilm(film: Film): Observable<Film> {
    return this.http.put<Film>(`${this.apiURL}/updateprod`, film, httpOptions);
  }

  listeGenres(): Observable<GenreWrapper> {
    return this.http.get<GenreWrappedApi>(this.apiURLGenRest).pipe(
      map((response) => ({
        _embedded: {
          genres: (response._embedded?.genres ?? []).map((genre) => ({
            idGenre: genre.idGenre,
            nomGenre: genre.nomGenre
          }))
        }
      }))
    );
  }

  consulterGenre(id: number): Observable<Genre> {
    const url = `${this.apiURLGen}/${id}`;
    return this.http.get<Genre>(url);
  }

  ajouterGenre(genre: Genre): Observable<Genre> {
    const genreToCreate = {
      ...genre,
      idGenre: undefined
    };
    return this.http.post<Genre>(this.apiURLGen, genreToCreate, httpOptions);
  }

  updateGenre(genre: Genre): Observable<Genre> {
    const url = `${this.apiURLGen}/${genre.idGenre}`;
    return this.http.put<Genre>(url, genre, httpOptions);
  }

  rechercherParGenre(idGenre: number): Observable<Film[]> {
    const url = `${this.apiURL}/prodscat/${idGenre}`;
    return this.http.get<Film[]>(url);
  }

  rechercherParNom(nom: string): Observable<Film[]> {
    const url = `${this.apiURL}/filmsByName/${nom}`;
    return this.http.get<Film[]>(url);
  }

  uploadImage(file: File, filename: string): Observable<Image> {
    const imageFormData = new FormData();
    imageFormData.append('image', file, filename);
    const url = `${this.apiURL}/image/upload`;
    return this.http.post<Image>(url, imageFormData);
  }

  loadImage(id: number): Observable<Image> {
    const url = `${this.apiURL}/image/get/info/${id}`;
    return this.http.get<Image>(url);
  }

  uploadImageProd(file: File, filename: string, idFilm: number): Observable<Image> {
    const imageFormData = new FormData();
    imageFormData.append('image', file, filename);
    const url = `${this.apiURL}/image/uplaodImageProd/${idFilm}`;
    return this.http.post<Image>(url, imageFormData);
  }

  supprimerImage(id: number) {
    const url = `${this.apiURL}/image/delete/${id}`;
    return this.http.delete(url, httpOptions);
  }

  uploadImageFS(file: File, filename: string, idFilm: number): Observable<any> {
    const imageFormData = new FormData();
    imageFormData.append('image', file, filename);
    const url = `${this.apiURL}/image/uploadFS/${idFilm}`;
    return this.http.post(url, imageFormData);
  }
}
