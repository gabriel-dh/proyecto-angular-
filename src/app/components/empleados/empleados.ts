import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms'; 
import { CommonModule } from '@angular/common';
import { EmpleadoService, Empleado } from '../../services/empleado';

@Component({
  selector: 'app-empleados',
  imports: [FormsModule, CommonModule],
  templateUrl: './empleados.html',
  styleUrl: './empleados.css'
})


  export class EmpleadosComponent implements OnInit {
  empleados: Empleado[] = [];
  nuevoEmpleado: Empleado = { nombre: '', cargo: '', salario: 0 };
  editando: boolean = false;
  empleadoSeleccionado: Empleado | null = null;

  constructor(private empleadoService: EmpleadoService) {}

  ngOnInit(): void {
    this.getEmpleados();
  }

  getEmpleados(): void {
    this.empleadoService.getEmpleados().subscribe(
      res => this.empleados = res,
      err => console.error(err)
    );
  }

  agregarEmpleado(): void {
    this.empleadoService.addEmpleado(this.nuevoEmpleado).subscribe(
      res => {
        this.empleados.push(res);
        this.nuevoEmpleado = { nombre: '', cargo: '', salario: 0 };
      },
      err => console.error(err)
    );
  }

  seleccionarEmpleado(empleado: Empleado): void {
    this.editando = true;
    this.empleadoSeleccionado = { ...empleado };
  }

  actualizarEmpleado(): void {
    if (this.empleadoSeleccionado && this.empleadoSeleccionado._id) {
      this.empleadoService.updateEmpleado(this.empleadoSeleccionado._id, this.empleadoSeleccionado).subscribe(
        res => {
          const index = this.empleados.findIndex(e => e._id === res._id);
          this.empleados[index] = res;
          this.cancelarEdicion();
        },
        err => console.error(err)
      );
    }
  }

  eliminarEmpleado(id: string | undefined): void {
  console.log('[Eliminar] id recibido:', id); // 👈
  if (!id) return;

  this.empleadoService.deleteEmpleado(id).subscribe({
    next: () => {
      console.log('[Eliminar] éxito');
      this.empleados = this.empleados.filter(e => e._id !== id);
    },
    error: (err) => console.error('[Eliminar] error:', err)
  });
}


  cancelarEdicion(): void {
    this.editando = false;
    this.empleadoSeleccionado = null;
  }
}