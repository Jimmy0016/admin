import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Producto {
  id: number;
  nombre: string;
  categoria: 'shampoo' | 'tinte' | 'tratamiento' | 'herramientas';
  color?: string;
  cantidad: number;
  cantidadMinima: number;
  precio: number;
  activo: boolean;
}

@Component({
  selector: 'app-gestion-productos',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './gestion-productos.component.html',
  styleUrls: ['./gestion-productos.component.css']
})
export class GestionProductosComponent {
  productos: Producto[] = [
    { id: 1, nombre: 'Shampoo Hidratante', categoria: 'shampoo', cantidad: 15, cantidadMinima: 5, precio: 25000, activo: true },
    { id: 2, nombre: 'Tinte Rojo', categoria: 'tinte', color: 'Rojo', cantidad: 3, cantidadMinima: 2, precio: 35000, activo: true },
    { id: 3, nombre: 'Tinte Rubio', categoria: 'tinte', color: 'Rubio', cantidad: 0, cantidadMinima: 2, precio: 35000, activo: false },
    { id: 4, nombre: 'Mascarilla Nutritiva', categoria: 'tratamiento', cantidad: 8, cantidadMinima: 3, precio: 45000, activo: true },
    { id: 5, nombre: 'Tijeras Profesionales', categoria: 'herramientas', cantidad: 2, cantidadMinima: 1, precio: 120000, activo: true }
  ];

  mostrarModal = false;
  productoEditando: Producto | null = null;
  nuevoProducto: Producto = this.inicializarProducto();

  categorias = [
    { value: 'shampoo', label: 'Shampoo' },
    { value: 'tinte', label: 'Tinte' },
    { value: 'tratamiento', label: 'Tratamiento' },
    { value: 'herramientas', label: 'Herramientas' }
  ];

  inicializarProducto(): Producto {
    return {
      id: 0,
      nombre: '',
      categoria: 'shampoo',
      cantidad: 0,
      cantidadMinima: 1,
      precio: 0,
      activo: true
    };
  }

  abrirModal(producto?: Producto) {
    this.mostrarModal = true;
    if (producto) {
      this.productoEditando = producto;
      this.nuevoProducto = { ...producto };
    } else {
      this.productoEditando = null;
      this.nuevoProducto = this.inicializarProducto();
    }
  }

  cerrarModal() {
    this.mostrarModal = false;
    this.productoEditando = null;
    this.nuevoProducto = this.inicializarProducto();
  }

  guardarProducto() {
    if (this.productoEditando) {
      const index = this.productos.findIndex(p => p.id === this.productoEditando!.id);
      this.productos[index] = { ...this.nuevoProducto };
    } else {
      this.nuevoProducto.id = Math.max(...this.productos.map(p => p.id)) + 1;
      this.productos.push({ ...this.nuevoProducto });
    }
    this.cerrarModal();
  }

  eliminarProducto(id: number) {
    if (confirm('¿Estás seguro de eliminar este producto?')) {
      this.productos = this.productos.filter(p => p.id !== id);
    }
  }

  getEstadoStock(producto: Producto): string {
    if (producto.cantidad === 0) return 'agotado';
    if (producto.cantidad <= producto.cantidadMinima) return 'bajo';
    return 'disponible';
  }

  getCategoriaLabel(categoria: string): string {
    const cat = this.categorias.find(c => c.value === categoria);
    return cat ? cat.label : categoria;
  }

  getProductosDisponibles(): Producto[] {
    return this.productos.filter(p => p.cantidad > 0 && p.activo);
  }

  getProductosAgotados(): Producto[] {
    return this.productos.filter(p => p.cantidad === 0);
  }
}