-- Constancia de que quien envió un mensaje aceptó el Aviso de Privacidad y los Términos.
-- La fecha y hora ya quedan en created_at, que pone el servidor; aquí se guarda qué versión aceptó.

alter table public.contact_messages add column if not exists consent_version text;

-- NOT VALID: se exige en los mensajes nuevos sin rechazar los que ya estaban guardados.
alter table public.contact_messages drop constraint if exists contact_messages_consent_required;
alter table public.contact_messages
  add constraint contact_messages_consent_required
  check (consent_version is not null and consent_version ~ '^\d{4}-\d{2}-\d{2}$') not valid;

grant insert (consent_version) on public.contact_messages to anon, authenticated;

-- Para que la API vea la columna nueva de inmediato.
notify pgrst, 'reload schema';
