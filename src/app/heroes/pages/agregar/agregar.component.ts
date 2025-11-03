import { Component, OnInit } from '@angular/core';
import { Heroe, Publisher } from '../../interfaces/heroes.interface';
import { HeroesService } from '../../services/heroes.service';
import { ActivatedRoute, Router } from '@angular/router';
import { switchMap } from 'rxjs/operators';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatDialog } from '@angular/material/dialog';
import { ConfirmarComponent } from '../../components/confirmar/confirmar.component';
@Component({
  selector: 'app-agregar',
  templateUrl: './agregar.component.html',
styles: [`
  img{
    width: 100%;
    max-height: 60vh;  /* 60% del alto de la ventana */
    object-fit: contain;  /* muestra todo, puede dejar bordes */
    border-radius: 8px;
    display: block;
  }
`]
})
export class AgregarComponent implements OnInit {
  publishers=[
    {
      id:'DC Comics',
      desc:'DC - Comics'
    },
    {
      id:'Marvel Comics',
      desc:'Marvel - Comics'
    }
  ]

  heroe: Heroe={
    superhero:'',
    alter_ego:'',
    characters:'',
    first_appearance:'',
    publisher: Publisher.DCComics,
    alt_img:''
  }
  constructor(private heroesService: HeroesService,
              private activatedRoute: ActivatedRoute,
              private router: Router,
              private snackbar: MatSnackBar,
              public dialog: MatDialog
  ) { }
  
  ngOnInit(): void {
    if(!this.router.url.includes('editar')){
      return;
    }
    this.activatedRoute.params
    .pipe(
      switchMap(({id})=>this.heroesService.getHeroePorId(id))
    )
    .subscribe(heroe=>this.heroe=heroe);
  }
  guardar(){
    if(this.heroe.superhero.trim().length===0){
      return;
    }
    if(this.heroe.id){
      // actualizar
      this.heroesService.actualizarHeroe(this.heroe).subscribe(heroe=>{
       this.mostrarSnackbar('Registro actualizado');
      });
    }else{
      // crear
      this.heroesService.agregarHeroe(this.heroe).subscribe(heroe=>{

        this.router.navigate(['/heroes/editar',heroe.id]);
        this.mostrarSnackbar('Registro creado');
    });
    }

  }

  borrarHeroe(){
    const dialog = this.dialog.open(ConfirmarComponent,{
      width:'500px',
      height:'150px',
      data:this.heroe
    });

    dialog.afterClosed().subscribe(
      (result)=>{
        if(result){
          this.heroesService.borrarHeroe(this.heroe.id!)
          .subscribe(resp=>{
            this.router.navigate(['/heroes']);
          });
        }
      }
    );  


    // this.heroesService.borrarHeroe(this.heroe.id!).subscribe(resp=>{
    //   this.router.navigate(['/heroes']);
    // });
 }

  mostrarSnackbar(mensaje:string){
    this.snackbar.open(mensaje,'ok!',{
      duration:2500
    });
  }
}
