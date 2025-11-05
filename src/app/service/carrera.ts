import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Carrera } from '../models/carrera';

@Injectable({
  providedIn: 'root',
})
export class CarreraService {
  url:string='http://localhost:9090/api/v1/carreras';
  constructor(private http: HttpClient) {}

  getAll():Observable<Carrera[]>{
    return this.http.get<Carrera []>(this.url);
  }

  getById(id:number):Observable<Carrera>{
     return this.http.get<Carrera>(`${this.url}/${id}`);
  }

  create(carrera:Carrera):Observable<Carrera>{
    return this.http.post<Carrera>(this.url,carrera);
  }

  update(id:number,carrera:Carrera):Observable<Carrera>{
    return this.http.put<Carrera>(`${this.url}/${id}`,carrera);
  }

  delete(id:number):Observable<void>{
    return this.http.delete<void>(`${this.url}/${id}`);
  }

}
