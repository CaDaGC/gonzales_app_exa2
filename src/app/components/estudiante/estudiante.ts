import { Component, ElementRef, Inject, inject, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { EstudianteService } from '../../service/estudiante';
import { Estudiante } from '../../models/estudiante';
import { Header } from '../header/header';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-estudiante',
  imports: [Header, CommonModule, ReactiveFormsModule],
  templateUrl: './estudiante.html',
  styleUrl: './estudiante.css',
})
export class EstudianteComponent implements OnInit{
  private fb = inject(FormBuilder);
  private service = Inject(EstudianteService);
  tituloModal = "Nuevo Estudiante";
  estudiantes:Estudiante[]=[];
  constructor(private estudianteService: EstudianteService){}
  
  form = this.fb.group({
    nombre: ['', [Validators.required, Validators.minLength(3)]],
    estado: ['1', [Validators.required]]
  });

  @ViewChild('modal') modalRef!: ElementRef<HTMLDivElement>;
  private bsModal: any;
  editId: number | null = null;

  ngOnInit(): void {
    this.listar();
    }

    listar(){
      this.estudianteService.getAll().subscribe(response=>this.estudiantes=response);
    }

    abrirEditar(est: Estudiante){}
    eliminar(id:number){}
    guardar(){
      if(this.form.invalid) return;
      const dto: Estudiante = {
        id: this.editId || undefined,
        nombre: this.form.value.nombre!,
      };
      const obs = this.editId ? this.estudianteService.update(this.editId, dto) :
      this.estudianteService.create(dto);
      obs.subscribe({next: _=>{
        this.hideModal();
        this.listar();
      }
    })
    }
    abrirNuevo(){
      this.tituloModal = "Nuevo Estudiante"
      this.editId = null;
      this.form.reset({nombre: '', estado: ''});
      this.showModal();
    }

    private showModal(){
      const m = this.modalRef.nativeElement;
      //@ts-ignore
      this.bsModal = new bootstrap.Modal(m);
      this.bsModal.show();
    }

    private hideModal(){
      if(this, this.bsModal){
        this.bsModal.hide();
      }
    }

}
