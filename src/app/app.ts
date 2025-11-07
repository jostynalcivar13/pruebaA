import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ModalDefaultComponent } from './utils/modal.com'; 
import { codigoQR } from './utils/qr';
import { QrLectorComponent } from './utils/qr_lector';
@Component({
  selector: 'app-root',
  standalone: true, 
  imports: [
    
    CommonModule,
    ModalDefaultComponent,
    codigoQR,
    QrLectorComponent
  ],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {
  protected readonly title = signal('boutique_lolita');
  protected readonly mostrarModal = signal(false);
  
  abrirModal(): void {
    this.mostrarModal.set(true);
  }
  
  cerrarModal(): void {
    this.mostrarModal.set(false);
  }
}