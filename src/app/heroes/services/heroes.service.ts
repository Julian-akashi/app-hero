import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Heroe } from '../interfaces/heroes.interface';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { of } from 'rxjs';
import { map } from 'rxjs/operators';
@Injectable({
  providedIn: 'root'
})
export class HeroesService {
  private baseUrl: string = environment.baseUrl;

  constructor(private http: HttpClient) { }

  getHeroes(): Observable<Heroe[]> {
    return this.http.get<Heroe[]>(`${this.baseUrl}/heroes`);
  }


  getHeroePorId(id: string): Observable<Heroe> {
    return this.http.get<Heroe>(`${this.baseUrl}/heroes/${id}`);
  }

  // getSugerencias( termino: string ): Observable<Heroe[]> {
  //   return this.http.get<Heroe[]>(`${ this.baseUrl }/heroes?superhero=${ termino }&_limit=6`);
  // }

getSugerencias(termino: string) {
  const t = (termino ?? '').trim().toLowerCase();

  return this.http.get<Heroe[]>(`${this.baseUrl}/heroes`).pipe(
    map(arr =>
      arr
        .filter(h => h.superhero.toLowerCase().includes(t)) // se cambia el include si quisieramos que inicie con el termino el include es en cualquier con el otro termino
        // .slice(0, 6)
    )
  );
}
// getSugerencias(termino: string) {
//   const t = (termino ?? '').trim().toLowerCase();
//   if (!t) return of([]); // si está vacío, no regreses nada

//   return this.http.get<Heroe[]>(`${this.baseUrl}/heroes`).pipe(
//     map(arr =>
//       arr
//         .filter(h => h.superhero.toLowerCase().startsWith(t)) // o .includes(t)
//         .slice(0, 6)
//     )
//   );

agregarHeroe(heroe: Heroe): Observable<Heroe> {
    return this.http.post<Heroe>(`${this.baseUrl}/heroes`, heroe);
  }
  
  actualizarHeroe(heroe: Heroe): Observable<Heroe> {
    return this.http.put<Heroe>(`${this.baseUrl}/heroes/${heroe.id}`, heroe);
  }
    
  borrarHeroe(id:string): Observable<any> {
    return this.http.delete<any>(`${this.baseUrl}/heroes/${id}`);
  }
}

