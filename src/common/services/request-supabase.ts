const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL;
const SUPABASE_PUBLISHABLE_KEY = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

/*
 * Llamada a la API de datos de Supabase. La llave publicable viaja solo en `apikey` (no es un token de sesión);
 * lo que se puede leer o escribir con ella lo deciden las políticas de la base.
 */
export async function requestSupabase(
  path: string,
  options: RequestInit = {},
): Promise<Response> {
  if (!SUPABASE_URL || !SUPABASE_PUBLISHABLE_KEY)
    throw new Error("Falta configurar Supabase en .env");

  const headers = new Headers(options.headers);
  headers.set("apikey", SUPABASE_PUBLISHABLE_KEY);
  const response = await fetch(`${SUPABASE_URL}/rest/v1/${path}`, {
    ...options,
    headers,
  });
  if (!response.ok)
    throw new Error(
      `Supabase respondió ${response.status}: ${await response.text()}`,
    );
  return response;
}
