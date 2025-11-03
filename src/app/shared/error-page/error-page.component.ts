import { Component } from '@angular/core';

@Component({
  selector: 'app-error-page',
  templateUrl: './error-page.component.html',
 styles: [`
    /* Lienzo sin scroll */
:host{
  min-height: 100svh;          /* antes: height */
  box-sizing: border-box;
  display: grid;
  place-items: center;
  overflow: auto;              /* antes: clip */
  padding: clamp(12px, 2vw, 24px);   /* antes: 24px */
  color: #e5e7eb;
  background:
    radial-gradient(60% 80% at 12% 10%, rgba(168,85,247,.18), transparent 60%),
    radial-gradient(60% 80% at 88% 90%, rgba(239,68,68,.14), transparent 60%),
    linear-gradient(180deg,#0b1020,#0e1a33);
}
    .shell{ display: contents; }

    .card{
      width: min(1100px, 94vw);
      border-radius: 24px;
      padding: 28px;
      background: rgba(15,23,42,.55);
      border: 1px solid rgba(255,255,255,.08);
      box-shadow: 0 24px 80px rgba(0,0,0,.45);
      backdrop-filter: blur(8px) saturate(120%);
      -webkit-backdrop-filter: blur(8px) saturate(120%);
    }
    .badge{
      font-weight: 900;
      font-size: clamp(2.8rem, 8vw, 5rem);
      line-height: 1;
      background: linear-gradient(90deg,#a78bfa,#22d3ee);
      -webkit-background-clip: text; background-clip: text; color: transparent;
      margin-bottom: 6px;
    }
    h1{ margin: 0 0 6px; font-weight: 800; font-size: clamp(1.4rem, 3.2vw, 2rem); }
    .subtitle{ margin: 0 0 16px; opacity: .9; }

    /* Grid de tarjetas */
.hero-cta{
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); /* antes: 3 fijas */
  gap: clamp(10px, 1.6vw, 14px);
  margin: 12px 0 8px;
}

.tile{
  position: relative;
  border-radius: 18px;
  aspect-ratio: 16 / 9;
  max-height: 280px;           /* NUEVO: tope en pantallas medianas */
  overflow: hidden;
  display: flex;
  align-items: flex-end;
  padding: 12px;
  text-decoration: none;
  color: #fff;
  box-shadow: 0 10px 30px rgba(0,0,0,.35);
  transition: transform .15s ease, box-shadow .15s ease;
  isolation: isolate;
}

    .tile:hover{ transform: translateY(-2px); box-shadow: 0 16px 40px rgba(0,0,0,.4); }

.tile img{
  position: absolute; inset: 0;
  width: 100%; height: 100%;
  object-fit: contain;           /* si NO quieres recorte, vuelve a 'contain' */
  object-position: center;
  z-index: -1;
  filter: saturate(105%);
  background: #0b1020;
}
    .tile::before{
      content: "";
      position: absolute; inset: 0;
      background: linear-gradient(180deg, rgba(0,0,0,.0) 35%, rgba(0,0,0,.55) 100%);
      z-index: -1;
    }
.label{
  position: absolute;          /* NUEVO: se queda fija dentro de la tarjeta */
  left: 12px; bottom: 12px;
  background: rgba(17,24,39,.85);
  border: 1px solid rgba(255,255,255,.15);
  border-radius: 12px;
  padding: 8px 12px;
  font-weight: 800;
  letter-spacing: .2px;
  box-shadow: 0 6px 20px rgba(0,0,0,.35);
  backdrop-filter: blur(4px);
}

    .links{
      margin-top: 10px;
      display: flex; align-items: center; gap: 8px;
      opacity: .9; flex-wrap: wrap;
    }
    .links a{ color:#c7d2fe; text-decoration:none; }
    .links a:hover{ text-decoration:underline; }

@media (max-width: 1024px){
  .tile{ aspect-ratio: 4 / 3; max-height: 260px; }
}
@media (max-width: 768px){
  .hero-cta{ grid-template-columns: 1fr; }      /* 1 columna */
  .tile{ aspect-ratio: 3 / 2; max-height: min(50vh, 360px); }
}
@media (max-height: 700px){
  .tile{ max-height: 40vh; }                     /* pantallas bajas */
}
  `]
})
export class ErrorPageComponent {

}
