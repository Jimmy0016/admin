import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {
  currentDate = new Date();
  citasHoy = 5;
  aforoHoy = 75;

  constructor(private router: Router) {}

  verCitas() {
    this.router.navigate(['/citas-detalle']);
  }

  verEstadisticas() {
    this.router.navigate(['/estadisticas']);
  }

  navegarA(ruta: string) {
    this.router.navigate([ruta]);
  }
}