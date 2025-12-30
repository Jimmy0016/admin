import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface CitaDetalle {
  id: number;
  cliente: string;
  telefono: string;
  hora: string;
  servicio: string;
  estado: 'confirmado' | 'no_confirmado' | 'no_asistira' | 'atendido';
  valor: number;
  duracion: number; // en minutos
  notas?: string;
}

@Component({
  selector: 'app-citas-detalle',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './citas-detalle.component.html',
  styleUrls: ['./citas-detalle.component.css']
})
export class CitasDetalleComponent {
  fechaSeleccionada = new Date();
  
  citasDelDia: CitaDetalle[] = [
    {
      id: 1,
      cliente: 'María García',
      telefono: '300-123-4567',
      hora: '09:00',
      servicio: 'Corte de cabello',
      estado: 'confirmado',
      valor: 25000,
      duracion: 45,
      notas: 'Cliente prefiere corte en capas'
    },
    {
      id: 2,
      cliente: 'Juan Pérez',
      telefono: '301-234-5678',
      hora: '10:30',
      servicio: 'Tinte completo',
      estado: 'no_confirmado',
      valor: 45000,
      duracion: 120
    },
    {
      id: 3,
      cliente: 'Ana López',
      telefono: '302-345-6789',
      hora: '14:00',
      servicio: 'Manicure',
      estado: 'atendido',
      valor: 20000,
      duracion: 60,
      notas: 'Servicio completado satisfactoriamente'
    },
    {
      id: 4,
      cliente: 'Carlos Rodríguez',
      telefono: '303-456-7890',
      hora: '15:30',
      servicio: 'Corte y barba',
      estado: 'confirmado',
      valor: 35000,
      duracion: 75
    },
    {
      id: 5,
      cliente: 'Laura Martínez',
      telefono: '304-567-8901',
      hora: '17:00',
      servicio: 'Tratamiento facial',
      estado: 'no_asistira',
      valor: 40000,
      duracion: 90,
      notas: 'Cliente canceló por enfermedad'
    }
  ];

  cambiarEstado(cita: CitaDetalle, nuevoEstado: CitaDetalle['estado']) {
    cita.estado = nuevoEstado;
  }

  getEstadoClass(estado: string): string {
    const clases = {
      'confirmado': 'estado-confirmado',
      'no_confirmado': 'estado-pendiente',
      'no_asistira': 'estado-cancelado',
      'atendido': 'estado-completado'
    };
    return clases[estado as keyof typeof clases] || '';
  }

  getEstadoLabel(estado: string): string {
    const labels = {
      'confirmado': 'Confirmado',
      'no_confirmado': 'No Confirmado',
      'no_asistira': 'No Asistirá',
      'atendido': 'Atendido'
    };
    return labels[estado as keyof typeof labels] || estado;
  }

  getTotalCitas(): number {
    return this.citasDelDia.length;
  }

  getCitasConfirmadas(): number {
    return this.citasDelDia.filter(c => c.estado === 'confirmado').length;
  }

  getCitasAtendidas(): number {
    return this.citasDelDia.filter(c => c.estado === 'atendido').length;
  }

  getIngresosTotales(): number {
    return this.citasDelDia
      .filter(c => c.estado === 'atendido')
      .reduce((total, cita) => total + cita.valor, 0);
  }

  formatearHora(hora: string): string {
    return hora;
  }

  getTiempoTotal(): string {
    const totalMinutos = this.citasDelDia.reduce((total, cita) => total + cita.duracion, 0);
    return this.formatearDuracion(totalMinutos);
  }

  formatearDuracion(minutos: number): string {
    const horas = Math.floor(minutos / 60);
    const mins = minutos % 60;
    if (horas > 0) {
      return `${horas}h ${mins}m`;
    }
    return `${mins}m`;
  }
}