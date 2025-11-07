import { SupabaseClient } from '@supabase/supabase-js';

export async function verificarReservaDetallada(
  supabase: SupabaseClient,
  nombre: string,
  idFuncion: number,
  asientos: any
) {
  const { data, error } = await supabase.rpc('verificar_reserva_detallada', {
    p_nombre_usuario: nombre,
    p_id_funcion: idFuncion,
    p_asientos: asientos,
  });

  if (error) throw error;
  return data;
}
