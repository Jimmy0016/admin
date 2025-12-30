import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Servicio {
  id: number;
  nombre: string;
  categoria: 'cortes' | 'tintes' | 'skin_care';
  genero: 'hombre' | 'mujer';
  valor: number;
  activo: boolean;
}

@Component({
  selector: 'app-gestion-servicios',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './gestion-servicios.component.html',
  styleUrls: ['./gestion-servicios.component.css']
})
export class GestionServiciosComponent {
  servicios: Servicio[] = [
    { id: 1, nombre: 'Corte clásico', categoria: 'cortes', genero: 'hombre', valor: 20000, activo: true },
    { id: 2, nombre: 'Corte moderno', categoria: 'cortes', genero: 'hombre', valor: 25000, activo: true },
    { id: 3, nombre: 'Corte en capas', categoria: 'cortes', genero: 'mujer', valor: 30000, activo: true },
    { id: 4, nombre: 'Tinte completo', categoria: 'tintes', genero: 'mujer', valor: 45000, activo: true },
    { id: 5, nombre: 'Mechas', categoria: 'tintes', genero: 'mujer', valor: 55000, activo: true },
    { id: 6, nombre: 'Limpieza facial', categoria: 'skin_care', genero: 'mujer', valor: 35000, activo: true },
    { id: 7, nombre: 'Tratamiento anti-edad', categoria: 'skin_care', genero: 'mujer', valor: 50000, activo: false }
  ];

  mostrarModal = false;
  servicioEditando: Servicio | null = null;
  nuevoServicio: Servicio = this.inicializarServicio();

  categorias = [
    { value: 'cortes', label: 'Cortes' },
    { value: 'tintes', label: 'Tintes' },
    { value: 'skin_care', label: 'Skin Care' }
  ];

  generos = [
    { value: 'hombre', label: 'Hombre' },
    { value: 'mujer', label: 'Mujer' }
  ];

  inicializarServicio(): Servicio {
    return {
      id: 0,
      nombre: '',
      categoria: 'cortes',
      genero: 'mujer',
      valor: 0,
      activo: true
    };
  }

  abrirModal(servicio?: Servicio) {
    this.mostrarModal = true;
    if (servicio) {
      this.servicioEditando = servicio;
      this.nuevoServicio = { ...servicio };
    } else {
      this.servicioEditando = null;
      this.nuevoServicio = this.inicializarServicio();
    }
  }

  cerrarModal() {
    this.mostrarModal = false;
    this.servicioEditando = null;
    this.nuevoServicio = this.inicializarServicio();
  }

  guardarServicio() {
    if (this.servicioEditando) {
      const index = this.servicios.findIndex(s => s.id === this.servicioEditando!.id);
      this.servicios[index] = { ...this.nuevoServicio };
    } else {
      this.nuevoServicio.id = Math.max(...this.servicios.map(s => s.id)) + 1;
      this.servicios.push({ ...this.nuevoServicio });
    }
    this.cerrarModal();
  }

  eliminarServicio(id: number) {
    if (confirm('¿Estás seguro de eliminar este servicio?')) {
      this.servicios = this.servicios.filter(s => s.id !== id);
    }
  }

  toggleEstado(servicio: Servicio) {
    servicio.activo = !servicio.activo;
  }

  getCategoriaLabel(categoria: string): string {
    const cat = this.categorias.find(c => c.value === categoria);
    return cat ? cat.label : categoria;
  }

  getGeneroLabel(genero: string): string {
    const gen = this.generos.find(g => g.value === genero);
    return gen ? gen.label : genero;
  }
}