import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Estudiante } from '../models/estudiante';

@Injectable({
  providedIn: 'root',
})
export class EstudianteService {
  url:string='http://localhost:9090/api/v1/estudiantes';
  constructor(private http: HttpClient) {}

  getAll():Observable<Estudiante[]>{
    return this.http.get<Estudiante []>(this.url);
  }

  getById(id:number):Observable<Estudiante>{
     return this.http.get<Estudiante>(`${this.url}/${id}`);
  }

  create(estudiante:Estudiante):Observable<Estudiante>{
    return this.http.post<Estudiante>(this.url,estudiante);
  }

  update(id:number,estudiante:Estudiante):Observable<Estudiante>{
    return this.http.put<Estudiante>(`${this.url}/${id}`,estudiante);
  }

  delete(id:number):Observable<void>{
    return this.http.delete<void>(`${this.url}/${id}`);
  }
}
