-- rodneyrinaldi.com.br · contagem anônima de acessos (D-027)
-- Rodar no SQL Editor, depois de 001_schema.sql. Pode rodar de novo sem estragar nada.
--
-- Guarda: data e hora, página aberta (ou parte da home alcançada), celular ou computador e o domínio de onde
-- a visita veio. Nada de IP, cookie, identificador ou texto digitado. Só o servidor (service_role) lê e grava.

create table if not exists rodneyrinaldi.acessos (
  id bigint generated always as identity primary key,
  criado_em timestamptz not null default now(),
  caminho text not null check (char_length(caminho) between 1 and 200),
  tipo text not null check (tipo in ('pagina', 'secao')),
  aparelho text not null check (aparelho in ('celular', 'computador')),
  origem text check (char_length(origem) <= 100)
);

create index if not exists acessos_criado_em_idx on rodneyrinaldi.acessos (criado_em);

alter table rodneyrinaldi.acessos enable row level security;

-- Totais por página e por parte da home. Dias corridos, no horário de São Paulo, contando hoje.
create or replace view rodneyrinaldi.resumo with (security_invoker = true) as
select
  caminho,
  tipo,
  count(*)::int as total,
  (count(*) filter (where dia > hoje - 30))::int as ultimos_30_dias,
  (count(*) filter (where dia > hoje - 7))::int as ultimos_7_dias,
  (count(*) filter (where aparelho = 'celular'))::int as no_celular
from (
  select
    caminho,
    tipo,
    aparelho,
    (criado_em at time zone 'America/Sao_Paulo')::date as dia,
    (now() at time zone 'America/Sao_Paulo')::date as hoje
  from rodneyrinaldi.acessos
) a
group by caminho, tipo;

-- Páginas abertas por dia, nos últimos 30 dias corridos.
create or replace view rodneyrinaldi.por_dia with (security_invoker = true) as
select
  (criado_em at time zone 'America/Sao_Paulo')::date as dia,
  count(*)::int as total,
  (count(*) filter (where aparelho = 'celular'))::int as no_celular
from rodneyrinaldi.acessos
where tipo = 'pagina'
  and (criado_em at time zone 'America/Sao_Paulo')::date > (now() at time zone 'America/Sao_Paulo')::date - 30
group by 1;

-- De onde as visitas chegam, nos últimos 90 dias.
create or replace view rodneyrinaldi.origens with (security_invoker = true) as
select
  coalesce(origem, 'direto ou desconhecido') as origem,
  count(*)::int as total
from rodneyrinaldi.acessos
where tipo = 'pagina' and criado_em > now() - interval '90 days'
group by 1;

revoke all on rodneyrinaldi.acessos, rodneyrinaldi.resumo, rodneyrinaldi.por_dia, rodneyrinaldi.origens
  from public, anon, authenticated, service_role;
grant select, insert on rodneyrinaldi.acessos to service_role;
grant select on rodneyrinaldi.resumo, rodneyrinaldi.por_dia, rodneyrinaldi.origens to service_role;
