import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

interface Cliente {
  id: number;
  nombre: string;
  email: string;
  telefono: string;
  visitas: number;
  ultimaVisita: Date;
  fechasVisitas: Date[];
}

@Component({
  selector: 'app-gestion-clientes',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './gestion-clientes.component.html',
  styleUrls: ['./gestion-clientes.component.css']
})
export class GestionClientesComponent {
  clientes: Cliente[] = [
    {
      id: 1,
      nombre: 'María García',
      email: 'maria@email.com',
      telefono: '300-123-4567',
      visitas: 5,
      ultimaVisita: new Date('2024-01-15'),
      fechasVisitas: [new Date('2024-01-15'), new Date('2023-12-10'), new Date('2023-11-05')]
    },
    {
      id: 2,
      nombre: 'Juan Pérez',
      email: 'juan@email.com',
      telefono: '301-234-5678',
      visitas: 3,
      ultimaVisita: new Date('2024-01-10'),
      fechasVisitas: [new Date('2024-01-10'), new Date('2023-12-15')]
    }
  ];

  mostrarModal = false;
  clienteEditando: Cliente | null = null;
  nuevoCliente: Cliente = this.inicializarCliente();

  constructor(private router: Router) {}

  inicializarCliente(): Cliente {
    return {
      id: 0,
      nombre: '',
      email: '',
      telefono: '',
      visitas: 0,
      ultimaVisita: new Date(),
      fechasVisitas: []
    };
  }

  abrirModal(cliente?: Cliente) {
    this.mostrarModal = true;
    if (cliente) {
      this.clienteEditando = cliente;
      this.nuevoCliente = { ...cliente };
    } else {
      this.clienteEditando = null;
      this.nuevoCliente = this.inicializarCliente();
    }
  }

  cerrarModal() {
    this.mostrarModal = false;
    this.clienteEditando = null;
    this.nuevoCliente = this.inicializarCliente();
  }

  guardarCliente() {
    if (this.clienteEditando) {
      const index = this.clientes.findIndex(c => c.id === this.clienteEditando!.id);
      this.clientes[index] = { ...this.nuevoCliente };
    } else {
      this.nuevoCliente.id = Math.max(...this.clientes.map(c => c.id)) + 1;
      this.clientes.push({ ...this.nuevoCliente });
    }
    this.cerrarModal();
  }

  eliminarCliente(id: number) {
    if (confirm('¿Estás seguro de eliminar este cliente?')) {
      this.clientes = this.clientes.filter(c => c.id !== id);
    }
  }

  verDetalle(cliente: Cliente) {
    this.router.navigate(['/cliente-detalle', cliente.id]);
  }
}