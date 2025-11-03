import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-registro',
  templateUrl: './registro.component.html',
styles: [`
  /* ===== Lienzo con imagen de fondo (sin scroll fantasma) ===== */
  :host{
    min-height: 100svh;                 /* alto mínimo del viewport (safe en móvil) */
    box-sizing: border-box;
    display: grid;
    place-items: center;                /* centra la tarjeta */
    overflow: auto;                     /* solo habrá scroll si realmente no cabe */
    padding: clamp(12px, 2vw, 24px);
    color: #e5e7eb;

    /* Imagen + capa oscura para legibilidad */
    background-image:
      linear-gradient(0deg, rgba(0,0,0,.55), rgba(0,0,0,.55)),
      url('/assets/heroes/fondo_registro.jpg'); /* <-- tu imagen */
    background-size: cover;
    background-position: center;
    background-repeat: no-repeat;
    /* no usar background-attachment: fixed; para evitar micro-scroll */
  }

  /* Glow suave (opcional) */
  :host::after{
    content:"";
    position:absolute; inset:0; pointer-events:none;
    mask: radial-gradient(40% 40% at 85% 15%, #000 0 60%, transparent 70%);
    background: radial-gradient(closest-side, rgba(168,85,247,.18), transparent 70%);
    filter: blur(10px) saturate(120%);
  }

  /* ===== Tarjeta “glass” responsiva ===== */
  .card{
    width: min(520px, 92vw);
    border-radius: clamp(16px, 2.2vw, 22px);
    padding: clamp(16px, 2.2vw, 24px);
    background: rgba(15,23,42,.55);
    border: 1px solid rgba(255,255,255,.08);
    box-shadow: 0 24px 80px rgba(0,0,0,.45);
    backdrop-filter: blur(8px) saturate(120%);
    -webkit-backdrop-filter: blur(8px) saturate(120%);
  }

  h1{ margin: 0 0 6px; font-weight: 800; font-size: clamp(1.2rem, 3.2vw, 1.6rem); }
  p.subtitle{ margin: 0 0 14px; opacity: .9; font-size: clamp(.9rem, 2.4vw, 1rem); }

  /* ===== Formulario fluido ===== */
  form{ display: grid; gap: 12px; }
  .row{ display: grid; gap: 6px; }
  label{ font-size: .9rem; opacity: .9; }

  input{
    width: 100%;
    padding: 10px 12px;
    border-radius: 12px;
    outline: none;
    border: 1px solid rgba(255,255,255,.12);
    background: rgba(255,255,255,.06);
    color: #fff;
  }

  .actions{
    display: flex;
    gap: 12px;
    flex-wrap: wrap;                 /* evita que los botones se salgan en pantallas angostas */
    justify-content: flex-end;
    margin-top: 6px;
  }

  .btn{
    appearance: none;
    border: 0;
    border-radius: 12px;
    padding: 10px 14px;
    font-weight: 700;
    cursor: pointer;
    color: #fff;
    box-shadow: 0 6px 20px rgba(0,0,0,.25);
    transition: transform .12s ease, box-shadow .12s ease, background .12s ease;
  }
  .btn:hover{ transform: translateY(-1px); box-shadow: 0 10px 26px rgba(0,0,0,.28); }

  .primary{ background:#7c3aed; } .primary:hover{ background:#6d28d9; }
  .ghost{ background:transparent; border:1px solid rgba(255,255,255,.15); }

  /* ===== Breakpoints finos ===== */
  @media (max-width: 420px){
    .actions{ justify-content: stretch; }
    .actions .btn{ flex: 1; }        /* botones a lo ancho en móviles muy estrechos */
  }

  /* Si la pantalla es MUY baja, reduce padding para evitar scroll */
  @media (max-height: 650px){
    :host{ padding: 12px; }
    .card{ padding: 16px; }
  }
`]

})
export class RegistroComponent {
  constructor(private router: Router) {}
  onSubmit(){ this.router.navigate(['/auth/login']); }
}
