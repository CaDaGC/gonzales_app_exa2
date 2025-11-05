import { Component, ElementRef, Inject, inject, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { CarreraService } from '../../service/carrera';
import { Carrera } from '../../models/carrera';
import { CommonModule } from '@angular/common';
import { Header } from '../header/header';

@Component({
  selector: 'app-carrera',
  imports: [Header, CommonModule, ReactiveFormsModule],
  templateUrl: './carrera.html',
  styleUrl: './carrera.css',
})
export class CarreraComponent implements OnInit{
  private fb = inject(FormBuilder);
  private service = Inject(CarreraService);
  tituloModal = "Nueva Carrera";
  carreras:Carrera[]=[];
  constructor(private carreraService: CarreraService){}
  
  form = this.fb.group({
    codigo: ['', [Validators.required, Validators.minLength(2)]],
    nombre: ['', [Validators.required, Validators.minLength(3)]]
  });

  @ViewChild('modal') modalRef!: ElementRef<HTMLDivElement>;
  private bsModal: any;
  editId: number | null = null;

  ngOnInit(): void {
    this.listar();
    }

    listar(){
      this.carreraService.getAll().subscribe(response=>this.carreras=response);
    }

    abrirEditar(car: Carrera) {
    this.tituloModal = "Editar Carrera";
    this.editId = car.id!;
    
    this.form.patchValue({
      codigo: car.codigo || '',
      nombre: car.nombre || ''
    });
    
    this.showModal();
  }

  eliminar(id: number) {
    if (confirm('¿Está seguro de eliminar esta carrera?')) {
      this.carreraService.delete(id).subscribe({
        next: () => {
          this.listar(); // Recargar la lista
          alert('Carrera borrada');
        },
        error: (error) => {
          console.error('Error al eliminar:', error);
          alert('Error al eliminar la carrera');
        }
      });
    }
  }

  guardar() {
    if (this.form.invalid) return;

    const dto: Carrera = {
      id: this.editId || undefined,
      codigo: this.form.value.codigo!,
      nombre: this.form.value.nombre!
    };

    const obs = this.editId 
      ? this.carreraService.update(this.editId, dto) 
      : this.carreraService.create(dto);

    obs.subscribe({
      next: () => {
        this.hideModal();
        this.listar();
        this.form.reset();
        this.editId = null;
      },
      error: (error) => {
        console.error('Error al guardar:', error);
        alert('Error al guardar la carrera');
      }
    });
  }

  abrirNuevo() {
    this.tituloModal = "Nueva Carrera";
    this.editId = null;
    this.form.reset();
    this.showModal();
  }

  private showModal() {
    const m = this.modalRef.nativeElement;
    //@ts-ignore
    this.bsModal = new bootstrap.Modal(m);
    this.bsModal.show();
  }

  private hideModal() {
    if (this.bsModal) {
      this.bsModal.hide();
    }
  }
}