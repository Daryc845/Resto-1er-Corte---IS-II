import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { Router } from '@angular/router';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';

// 🚨 IMPORTACION CRÍTICA: Importa la interfaz desde su modulo (ajusta la ruta si es necesario)
import { AuthResponse } from './auth-response.interface'; 


@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  userid = '';
  password = '';
  // Esta variable almacenará y mostrará el mensaje exacto de Django
  message = ''; 

  constructor(private http: HttpClient, private router: Router) {}

  // ------------------------------------------------------------------
  // METODO DE AUTENTICACION
  // ------------------------------------------------------------------
  authUser() {
    if (!this.userid.trim() || !this.password.trim()) {
      this.message = '⚠️ Debe completar todos los campos.';
      return;
    }
    this.message = 'Autenticando...';
    
    // 🚨 TIPADO: Usamos <AuthResponse> en el método post
    this.http.post<AuthResponse>(
      'http://127.0.0.1:8080/LOGINMICROSERVICE/login/Authuser',
      { userid: this.userid, password: this.password },
      { headers: { 'Content-Type': 'application/json' } }
    ).subscribe({
      next: (res) => {
        // 🚨 CAMBIO CLAVE: Muestra el mensaje de Django directamente
        this.message = res.message + (res.userCreated ? ' ✅' : ' ❌');
        if (res.userCreated) {
          setTimeout(() => {
            this.router.navigate(['/customer']).then(
              success => console.log('Navegación exitosa:', success),
              error => console.error('Error en navegación:', error)
            );
          }, 1500);
        }
      },
      error: (err: HttpErrorResponse) => {
        // Manejo de errores para capturar el mensaje de error del backend
        if (err.error && typeof err.error === 'object' && 'message' in err.error) {
          this.message = 'Error: ' + err.error.message;
        } else if (err.status === 0) {
          this.message = 'Error de red: Conexión rechazada o fallo de CORS.';
        } else {
          this.message = `Error ${err.status}: ${err.statusText}`;
        }
      }
    });
  }

  // ------------------------------------------------------------------
  // METODO DE CREACION DE USUARIO
  // ------------------------------------------------------------------
  createUser() {
    if (!this.userid.trim() || !this.password.trim()) {
      this.message = '⚠️ Debe completar todos los campos.';
      return;
    }
    this.message = 'Creando usuario...';
    
    // 🚨 TIPADO: Usamos <AuthResponse> en el método post
    this.http.post<AuthResponse>(
      'http://127.0.0.1:8080/LOGINMICROSERVICE/login/Createuser',
      { userid: this.userid, password: this.password },
      { headers: { 'Content-Type': 'application/json' } }
    ).subscribe({
      next: (res) => {
        // 🚨 CAMBIO CLAVE: Muestra el mensaje de Django directamente
        this.message = res.message + (res.userCreated ? ' ✅' : ' ❌');
      },
      error: (err: HttpErrorResponse) => {
        if (err.error && typeof err.error === 'object' && 'message' in err.error) {
          this.message = 'Error: ' + err.error.message;
        } else if (err.status === 0) {
          this.message = 'Error de red: Conexión rechazada o fallo de CORS.';
        } else {
          this.message = `Error ${err.status}: ${err.statusText}`;
        }
      }
    });
  }
}