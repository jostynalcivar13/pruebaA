import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ZXingScannerModule } from '@zxing/ngx-scanner';
import { BarcodeFormat } from '@zxing/library';
import { SupabaseService } from '../../api/supabase'; // Asegúrate que esta ruta es correcta

@Component({
  selector: 'app-qr-verificador',
  standalone: true,
  imports: [CommonModule, ZXingScannerModule],
  templateUrl: '../templates/qr_lector.html',
  styleUrls: ['../styles/qr_lector.css'],
})
export class QrLectorComponent {
  result: any = null;
  mensaje: string = '';
  loading: boolean = false;
  formats = [BarcodeFormat.QR_CODE];

  constructor(private supabaseService: SupabaseService) {}

  async onScanSuccess(event: string) {
    // 1. Añadimos un log para saber qué se leyó
    console.log('Contenido crudo del QR:', event);

    try {
      this.loading = true;
      this.mensaje = 'Verificando reserva...';

      // 2. Parseamos el JSON (que es un array)
      const qrDataArray = JSON.parse(event);

      // 3. Verificamos que sea un array y tenga al menos un elemento
      if (!Array.isArray(qrDataArray) || qrDataArray.length === 0) {
        throw new Error('El formato del QR no es un array válido o está vacío.');
      }

      // 4. Obtenemos el primer objeto del array
      const reserva = qrDataArray[0];

      // 5. Extraemos los datos usando los NOMBRES DE CLAVE CORRECTOS
      const nombreUsuario = reserva.nombre_usuario;
      const idFuncion = reserva.id_funcion;
      // Extraemos el OBJETO de asientos completo, no solo el array
      const asientosObjeto = reserva.asientos; 
      
      // 6. Validamos que los datos extraídos existan
      if (!nombreUsuario || !idFuncion || !asientosObjeto || !asientosObjeto.asientos) {
        throw new Error('Faltan datos clave en el JSON del QR (nombre_usuario, id_funcion, asientos).');
      }

      // 7. Llamamos a la función de Supabase con los datos correctos
      //    (Ahora enviamos el objeto de asientos completo, como espera tu SQL)
      const data = await this.supabaseService.verificacion.verificarReservaDetallada(
        nombreUsuario,
        idFuncion,
        asientosObjeto // Enviamos el objeto {"asientos": [...], "cantidad": ...}
      );

      if (data && data.length > 0 && data[0].valido) {
        this.result = data[0];
        // Opcional: Mostrar más datos en el mensaje
        this.result.nombre_usuario = nombreUsuario;
        // Obtenemos los asientos del objeto que enviamos
        this.result.asientos_escaneados = asientosObjeto.asientos.join(', '); 
        this.mensaje = '✅ Reserva válida. Puede ingresar.';
      } else {
        this.result = null;
        // Mostramos el contenido leído en el mensaje de error
        this.mensaje = `❌ Reserva no encontrada o no coincide. Datos leídos: ${event}`;
      }
    } catch (err: any) {
      console.error('Error al procesar el QR:', err);
      if (err instanceof SyntaxError) {
        this.mensaje = `⚠️ Error: El QR no es un JSON válido. Contenido: ${event}`;
      } else {
        this.mensaje = `⚠️ ${err.message || 'Error al procesar el QR.'} Contenido: ${event}`;
      }
      this.result = null;
    } finally {
      this.loading = false;
    }
  }
  resetScanner() {
    this.result = null;
    this.mensaje = '';
    this.loading = false;
  }
}