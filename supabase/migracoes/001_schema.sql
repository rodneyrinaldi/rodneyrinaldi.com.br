-- rodneyrinaldi.com.br · schema do projeto (D-026)
-- Rodar uma vez no SQL Editor do Supabase. Só cria o schema deste projeto; não toca em nenhum outro.
-- Antes, conferir que o nome está livre (não pode devolver linha):
--   select schema_name from information_schema.schemata where schema_name = 'rodneyrinaldi';
-- Depois: Data API, "Exposed schemas": acrescentar "rodneyrinaldi", sem remover nenhum dos existentes.

create schema if not exists rodneyrinaldi;
revoke all on schema rodneyrinaldi from public, anon, authenticated;
grant usage on schema rodneyrinaldi to service_role;
