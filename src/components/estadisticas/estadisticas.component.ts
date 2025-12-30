import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface EstadisticaAforo {
  fecha: string;
  aforo: number;
  citas: number;
}

@Component({
  selector: 'app-estadisticas',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './estadisticas.component.html',
  styleUrls: ['./estadisticas.component.css']
})
export class EstadisticasComponent {
  vistaActual: 'diario' | 'semanal' | 'mensual' = 'diario';
  
  // Datos de ejemplo para estadísticas
  estadisticasDiarias: EstadisticaAforo[] = [
    { fecha: '2024-01-15', aforo: 85, citas: 12 },
    { fecha: '2024-01-16', aforo: 92, citas: 15 },
    { fecha: '2024-01-17', aforo: 78, citas: 10 },
    { fecha: '2024-01-18', aforo: 95, citas: 18 },
    { fecha: '2024-01-19', aforo: 88, citas: 14 },
    { fecha: '2024-01-20', aforo: 75, citas: 9 },
    { fecha: '2024-01-21', aforo: 82, citas: 11 }
  ];

  estadisticasSemanales: EstadisticaAforo[] = [
    { fecha: 'Semana 1', aforo: 82, citas: 65 },
    { fecha: 'Semana 2', aforo: 88, citas: 72 },
    { fecha: 'Semana 3', aforo: 91, citas: 78 },
    { fecha: 'Semana 4', aforo: 85, citas: 69 }
  ];

  estadisticasMensuales: EstadisticaAforo[] = [
    { fecha: 'Octubre', aforo: 78, citas: 245 },
    { fecha: 'Noviembre', aforo: 85, citas: 268 },
    { fecha: 'Diciembre', aforo: 92, citas: 289 },
    { fecha: 'Enero', aforo: 88, citas: 275 }
  ];

  cambiarVista(vista: 'diario' | 'semanal' | 'mensual') {
    this.vistaActual = vista;
  }

  getEstadisticasActuales(): EstadisticaAforo[] {
    switch (this.vistaActual) {
      case 'diario':
        return this.estadisticasDiarias;
      case 'semanal':
        return this.estadisticasSemanales;
      case 'mensual':
        return this.estadisticasMensuales;
      default:
        return this.estadisticasDiarias;
    }
  }

  getPromedioAforo(): number {
    const estadisticas = this.getEstadisticasActuales();
    const suma = estadisticas.reduce((acc, est) => acc + est.aforo, 0);
    return Math.round(suma / estadisticas.length);
  }

  getTotalCitas(): number {
    const estadisticas = this.getEstadisticasActuales();
    return estadisticas.reduce((acc, est) => acc + est.citas, 0);
  }

  getMaxAforo(): EstadisticaAforo {
    const estadisticas = this.getEstadisticasActuales();
    return estadisticas.reduce((max, est) => est.aforo > max.aforo ? est : max);
  }

  getColorAforo(aforo: number): string {
    if (aforo >= 90) return '#e74c3c'; // Rojo - muy alto
    if (aforo >= 75) return '#f39c12'; // Naranja - alto
    if (aforo >= 50) return '#f1c40f'; // Amarillo - medio
    return '#27ae60'; // Verde - bajo
  }

  getBarHeight(aforo: number): string {
    return `${aforo}%`;
  }
}