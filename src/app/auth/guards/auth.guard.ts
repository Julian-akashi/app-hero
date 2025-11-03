import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivate, CanMatch, Route, Router, RouterStateSnapshot, UrlSegment } from '@angular/router';
import { Observable,tap } from 'rxjs';
import { AuthService } from '../services/auth.service';

@Injectable({
  providedIn: 'root'
})
export class Auth2Guard implements CanActivate, CanMatch {

  constructor(
    private authService: AuthService,
    private router: Router

  ) {}  
  canActivate(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot): Observable<boolean> | Promise<boolean > | boolean {

      return this.authService.verificarAutenticacion().pipe(
        tap( estaAutenticado=>{
          if( !estaAutenticado ){
            this.router.navigate(['./auth/login']);
            console.log('Bloqueado por el AuthGuard - canActivate');
          }
        })
      )
      //   if( this.authService.auth.id ){
    //   return true;
    // }
    // console.log('Bloqueado por el AuthGuard - canActivate');
    // return false;
  }
  canMatch(
    route: Route,
    segments: UrlSegment[]): Observable<boolean> | boolean {

      return this.authService.verificarAutenticacion().pipe(
        tap( estaAutenticado=>{
          if( !estaAutenticado ){
            this.router.navigate(['./auth/login']);
            console.log('Bloqueado por el AuthGuard - canMatch');
          }
        })
      )

    // if( this.authService.auth.id ){
    //   return true;
    // }
    // console.log('Bloqueado por el AuthGuard - canMatch');
    // return false;
  }
}
