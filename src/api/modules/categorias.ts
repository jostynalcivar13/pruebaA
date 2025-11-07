import { SupabaseClient } from '@supabase/supabase-js';

export async function obtenerCategorias(supabase: SupabaseClient) {
  const { data, error } = await supabase
    .from('vista_categorias')
    .select('*');

  if (error) throw error;
  return data;
}

export async function obtenerDataFuncion(supabase: SupabaseClient, idFuncion: number) {
  const { data, error } = await supabase
    .from('vista_reservas_detallada')
    .select('*')
    .eq('id_funcion', idFuncion);

  if (error) throw error;
  return data;
}

