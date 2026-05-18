import { Routes } from '@angular/router';
import { AddFilmComponent } from './add-film/add-film.component';
import { ListeGenresComponent } from './liste-genres/liste-genres.component';
import { FilmsComponent } from './films/films.component';
import { ForbiddenComponent } from './forbidden/forbidden.component';
import { produitGuard } from './guards/produit.guard';
import { LoginComponent } from './login/login.component';
import { RegisterComponent } from './register/register.component';
import { RechercheParGenreComponent } from './recherche-par-genre/recherche-par-genre.component';
import { RechercheParNomComponent } from './recherche-par-nom/recherche-par-nom.component';
import { UpdateFilmComponent } from './update-film/update-film.component';
import { VerifEmailComponent } from './verif-email/verif-email.component';

export const routes: Routes = [
  { path: 'films', component: FilmsComponent },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'verifEmail', component: VerifEmailComponent },
  { path: 'app-forbidden', component: ForbiddenComponent },
  { path: 'add-film', component: AddFilmComponent, canActivate: [produitGuard] },
  { path: 'updateFilm/:id', component: UpdateFilmComponent },
  { path: 'rechercheParGenre', component: RechercheParGenreComponent },
  { path: 'rechercheParNom', component: RechercheParNomComponent },
  { path: 'listeGenres', component: ListeGenresComponent },
  { path: '', redirectTo: 'films', pathMatch: 'full' }
];
