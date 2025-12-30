import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Cita {
  id: number;
  cliente: string;
  fecha: string;
  hora: string;
  servicio: string;
  estado: 'confirmado' | 'no_confirmado' | 'no_asistira' | 'atendido';
  valor: number;
}

@Component({
  selector: 'app-gestion-citas',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './gestion-citas.component.html',
  styleUrls: ['./gestion-citas.component.css']
})
export class GestionCitasComponent {
  citas: Cita[] = [
    { id: 1, cliente: 'María García', fecha: '2024-01-20', hora: '09:00', servicio: 'Corte de cabello', estado: 'confirmado', valor: 25000 },
    { id: 2, cliente: 'Juan Pérez', fecha: '2024-01-20', hora: '10:30', servicio: 'Tinte', estado: 'no_confirmado', valor: 45000 },
    { id: 3, cliente: 'Ana López', fecha: '2024-01-21', hora: '14:00', servicio: 'Manicure', estado: 'atendido', valor: 20000 }
  ];

  mostrarModal = false;
  citaEditando: Cita | null = null;
  nuevaCita: Cita = this.inicializarCita();

  serviciosDisponibles = ['Corte de cabello', 'Tinte', 'Manicure', 'Pedicure', 'Tratamiento facial'];
  estadosDisponibles = ['confirmado', 'no_confirmado', 'no_asistira', 'atendido'];

  inicializarCita(): Cita {
    return {
      id: 0,
      cliente: '',
      fecha: '',
      hora: '',
      servicio: '',
      estado: 'no_confirmado',
      valor: 0
    };
  }

  abrirModal(cita?: Cita) {
    this.mostrarModal = true;
    if (cita) {
      this.citaEditando = cita;
      this.nuevaCita = { ...cita };
    } else {
      this.citaEditando = null;
      this.nuevaCita = this.inicializarCita();
    }
  }

  cerrarModal() {
    this.mostrarModal = false;
    this.citaEditando = null;
    this.nuevaCita = this.inicializarCita();
  }

  guardarCita() {
    if (this.citaEditando) {
      const index = this.citas.findIndex(c => c.id === this.citaEditando!.id);
      this.citas[index] = { ...this.nuevaCita };
    } else {
      this.nuevaCita.id = Math.max(...this.citas.map(c => c.id)) + 1;
      this.citas.push({ ...this.nuevaCita });
    }
    this.cerrarModal();
  }

  eliminarCita(id: number) {
    if (confirm('¿Estás seguro de eliminar esta cita?')) {
      this.citas = this.citas.filter(c => c.id !== id);
    }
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
}