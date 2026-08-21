import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.sass']
})
export class LoginComponent {

  email = '';
  password = '';
  errorMessage = '';

  constructor(
    private router: Router
  ) {}

  login(): void {
    this.errorMessage = '';
    if (
      this.email === 'admin@movieflix.com' &&
      this.password === '123456'
    ) {
      // Guardamos que el usuario inició sesión
      localStorage.setItem('isLoggedIn', 'true');
      // Lo llevamos a seleccionar perfil
      this.router.navigate(['/profiles']);
    } else {
      this.errorMessage = 'Correo o contraseña incorrectos';
    }
  }

}