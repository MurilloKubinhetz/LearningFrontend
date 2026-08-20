import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment.prod';
import { Tema } from '../model/Tema';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class TemaService {

  constructor(
    private http: HttpClient
  ) { }

  token={
    headers:new HttpHeaders().set('Authorization',environment.Token)
  }
  
  getAllTema(): Observable<Tema[]>{
    return this.http.get<Tema[]>('http://localhost:8088/tema',this.token)
  }

  postTema(tema:Tema): Observable<Tema>{
    return this.http.post<Tema>('http://localhost:8088/tema',tema,this.token)
  }

}
