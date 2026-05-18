import { Component, OnInit } from '@angular/core';
import { Router, RouterLink, RouterOutlet } from '@angular/router';
import { AuthService } from './services/auth.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterLink, RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  constructor(
    public authService: AuthService,
    private router: Router
  ) {}

  onLogout() {
    this.authService.logout();
  }

  ngOnInit() {
    this.authService.loadToken();
    const publicRoutes = ['/login', '/register', '/verifEmail'];
    if (
      (!this.authService.getToken() || this.authService.isTokenExpired()) &&
      !publicRoutes.includes(this.router.url)
    ) {
      this.router.navigate(['/login']);
    }
  }
}
