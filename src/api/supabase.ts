import { Injectable } from '@angular/core';
import { createClient, SupabaseClient } from '@supabase/supabase-js';

// Importas tus módulos
import { obtenerCategorias } from './modules/categorias';
import { obtenerDataFuncion } from './modules/categorias';
import { verificarReservaDetallada } from './modules/reservas';
@Injectable({
  providedIn: 'root',
})
export class SupabaseService {
  private supabase: SupabaseClient;

  constructor() {
    const supabaseUrl = 'https://pzhudcjucqjrscykanbb.supabase.co';
    const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InB6aHVkY2p1Y3FqcnNjeWthbmJiIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjIwMzczMTAsImV4cCI6MjA3NzYxMzMxMH0.fRkbqqQBnL17qY3asMFnve0BQTLgJ3mM4O5hAlTqBcE' 
    this.supabase = createClient(supabaseUrl, supabaseKey);
  }

  // Expones las funciones agrupadas
  categorias = {
    obtener: () => obtenerCategorias(this.supabase),
  };

  dataFuncion = {
    obtenerData: (idFuncion: number) => obtenerDataFuncion(this.supabase, idFuncion),
  };

  verificacion = {
    verificarReservaDetallada: (
      nombre: string,
      idFuncion: number,
      asientos: any
    ) => verificarReservaDetallada(this.supabase, nombre, idFuncion, asientos),
  };
}