import { Component, OnInit, Input } from '@angular/core';
import { SupabaseService } from '../../api/supabase';
import { CommonModule } from '@angular/common';
import { QRCodeComponent } from 'angularx-qrcode';

@Component({
  selector: 'qr',
  standalone: true,
  imports: [CommonModule, QRCodeComponent],
  templateUrl: '../templates/qr.html',
  styleUrls: ['../styles/qr.css'],
})
export class codigoQR implements OnInit {
  @Input() idFuncion: number = 1; 

  valor: string = ''; 
  ancho: number = 256;
  nivel: 'L' | 'M' | 'Q' | 'H' = 'H';

  constructor(private supabaseService: SupabaseService) {}

  async ngOnInit() {
    if (this.idFuncion) {
      try {
        const data = await this.supabaseService.dataFuncion.obtenerData(this.idFuncion);
        this.valor = JSON.stringify(data);
      } catch (err) {
        console.error('Error al obtener datos de la función:', err);
      }
    } else {
      console.warn('⚠️ No se ha recibido un idFuncion válido');
    }
  }
}
