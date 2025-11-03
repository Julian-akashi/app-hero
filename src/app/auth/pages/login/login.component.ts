import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
templateUrl: './login.component.html', 
styles: [`
  /* Pantalla completa sin scroll */
  :host{
    position: relative;
    height: 100svh;              /* viewport estable en móviles */
    box-sizing: border-box;      /* el padding no suma altura */
    display: grid;
    place-items: center;
    overflow: clip;              /* recorta todo overflow */
    margin: 0;
    padding: 0;

    /* Fondo con imagen + capa oscura para legibilidad */
    background-image:
      linear-gradient(0deg, rgba(0,0,0,.55), rgba(0,0,0,.55)),
      url('/assets/heroes/fondo_heroes.jpg'); /* tu ruta */
    background-size: cover;
    background-position: center;
    background-repeat: no-repeat;
    /* Quita el fixed para evitar scroll fantasma */
    /* background-attachment: fixed; */
    color: #e5e7eb;
  }

  /* Glow suave sin generar overflow */
  :host::after{
    content: "";
    position: absolute; inset: 0;
    pointer-events: none;
    mask: radial-gradient(40% 40% at 85% 15%, #000 0 60%, transparent 70%);
    background: radial-gradient(closest-side, rgba(168,85,247,.18), transparent 70%);
    filter: blur(10px) saturate(120%);
  }

  .login-shell{
    /* contenedor centrado; si quieres separación, usa gap aquí, no en :host */
    display: contents;
  }

  .login-card{
    width: min(560px, 92vw);
    border-radius: 22px;
    background: rgba(15, 23, 42, .55);
    box-shadow: 0 24px 80px rgba(0,0,0,.45);
    backdrop-filter: blur(8px) saturate(120%);
    -webkit-backdrop-filter: blur(8px) saturate(120%);
    border: 1px solid rgba(255,255,255,.08);
    color: #e5e7eb;
    padding-bottom: 8px;         /* espacio interno del card */
  }

  mat-card-header{
    padding: 20px 24px 8px 24px;
  }

  mat-card-title{ font-size: 1.6rem; font-weight: 800; letter-spacing: .2px; }
  mat-card-subtitle{ opacity: .9; }

  .actions{
    display: flex; gap: 12px; justify-content: flex-end;
    padding: 8px 16px 16px;
  }

  @media (max-width: 480px){
    .actions{ justify-content: stretch; }
    .actions > *{ flex: 1; }
  }
`]

})
export class LoginComponent {
  constructor(private router: Router, private authService: AuthService) {}

  login(){
    this.authService.login().subscribe(resp => {
      if(resp?.id) this.router.navigate(['./heroes']);
    });
  }

  ingresarSinLogin(){
    this.authService.logout();
    this.router.navigate(['./heroes']);
  }
  paginaprincipal(){
    this.router.navigate(['./'])
  }
}
