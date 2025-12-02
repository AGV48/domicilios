import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Pedido {
  fecha: string;
  persona: string;
  pedido: string;
  cantidad: number;
}

@Injectable({
  providedIn: 'root'
})
export class DatabaseService {
  private apiUrl = 'http://localhost:3000/api';

  constructor(private http: HttpClient) { }

  getPedidos(fecha: string): Observable<Pedido[]> {
    return this.http.get<Pedido[]>(`${this.apiUrl}/pedidos/${fecha}`);
  }

  savePedido(pedido: Pedido): Observable<any> {
    return this.http.post(`${this.apiUrl}/pedidos`, pedido);
  }

  deletePedido(fecha: string, persona: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/pedidos/${fecha}/${persona}`);
  }
}