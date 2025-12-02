import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DatabaseService, Pedido } from '../../../services/database.service';

interface Person {
  name: string;
  selectedOption: string;
  quantity: number;
  total: number;
}

interface Option {
  name: string;
  price: number;
}

interface ProductSummary {
  name: string;
  totalQuantity: number;
}

@Component({
  selector: 'app-home',
  imports: [RouterLink, CommonModule, FormsModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
  providers: [DatabaseService]
})
export class Home implements OnInit {
  persons: Person[] = [];
  currentDate: string = '';
  productSummary: ProductSummary[] = [];
  
  options: Option[] = [
    { name: 'Pan de Queso', price: 2000 },
    { name: 'Pastel de Pollo', price: 4000 },
    { name: 'Salchichon', price: 3500 },
    { name: 'Arepa de Huevo', price: 5000 },
    { name: 'Empanada', price: 2800 },
    { name: 'Buñuelo Mozzarella', price: 2000 },
  ];

  constructor(private databaseService: DatabaseService) {
    this.currentDate = new Date().toISOString().split('T')[0];
  }

  ngOnInit() {
    this.loadPedidos();
  }

  loadPedidos() {
    this.databaseService.getPedidos(this.currentDate).subscribe({
      next: (pedidos: Pedido[]) => {
        this.persons = pedidos.map(p => ({
          name: p.persona,
          selectedOption: p.pedido,
          quantity: p.cantidad,
          total: this.calculateTotalForPerson(p.pedido, p.cantidad)
        }));
        this.updateProductSummary();
      },
      error: (err) => console.error('Error loading pedidos:', err)
    });
  }

  addPerson() {
    this.persons.push({ name: '', selectedOption: '', quantity: 0, total: 0 });
  }

  calculateTotal(index: number) {
    const person = this.persons[index];
    const option = this.options.find(o => o.name === person.selectedOption);
    if (option) {
      person.total = person.quantity * option.price;
    } else {
      person.total = 0;
    }
    this.savePedido(index);
    this.updateProductSummary();
  }

  calculateTotalForPerson(productName: string, quantity: number): number {
    const option = this.options.find(o => o.name === productName);
    return option ? quantity * option.price : 0;
  }

  savePedido(index: number) {
    const person = this.persons[index];
    if (person.name && person.selectedOption && person.quantity > 0) {
      const pedido: Pedido = {
        fecha: this.currentDate,
        persona: person.name,
        pedido: person.selectedOption,
        cantidad: person.quantity
      };
      
      this.databaseService.savePedido(pedido).subscribe({
        next: () => console.log('Pedido guardado'),
        error: (err) => console.error('Error guardando pedido:', err)
      });
    }
  }

  deletePerson(index: number) {
    const person = this.persons[index];
    if (person.name) {
      this.databaseService.deletePedido(this.currentDate, person.name).subscribe({
        next: () => {
          this.persons.splice(index, 1);
          this.updateProductSummary();
        },
        error: (err) => console.error('Error eliminando pedido:', err)
      });
    } else {
      this.persons.splice(index, 1);
      this.updateProductSummary();
    }
  }

  updateProductSummary() {
    const summary = new Map<string, number>();
    
    this.persons.forEach(person => {
      if (person.selectedOption && person.quantity > 0) {
        const current = summary.get(person.selectedOption) || 0;
        summary.set(person.selectedOption, current + person.quantity);
      }
    });

    this.productSummary = Array.from(summary.entries()).map(([name, totalQuantity]) => ({
      name,
      totalQuantity
    }));
  }
}
