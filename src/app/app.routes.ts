import { Routes } from '@angular/router';
import { HomeComponent } from '../components/home/home.component';
import { GestionCitasComponent } from '../components/citas/gestion-citas.component';
import { CitasDetalleComponent } from '../components/citas/citas-detalle.component';
import { GestionServiciosComponent } from '../components/servicios/gestion-servicios.component';
import { GestionProductosComponent } from '../components/productos/gestion-productos.component';
import { GestionClientesComponent } from '../components/clientes/gestion-clientes.component';
import { EstadisticasComponent } from '../components/estadisticas/estadisticas.component';

export const routes: Routes = [
  { path: '', redirectTo: '/home', pathMatch: 'full' },
  { path: 'home', component: HomeComponent },
  { path: 'gestion-citas', component: GestionCitasComponent },
  { path: 'citas-detalle', component: CitasDetalleComponent },
  { path: 'gestion-servicios', component: GestionServiciosComponent },
  { path: 'gestion-productos', component: GestionProductosComponent },
  { path: 'gestion-clientes', component: GestionClientesComponent },
  { path: 'estadisticas', component: EstadisticasComponent },
  { path: '**', redirectTo: '/home' }
];
