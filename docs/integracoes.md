# Integrações

| Serviço                      | Para quê                                                                                          | Situação                                   |
| ---------------------------- | ------------------------------------------------------------------------------------------------- | ------------------------------------------ |
| GitHub                       | Repositório e CI (`.github/workflows/ci.yml`: formato, lint, tipos, testes, build, ponta a ponta) | Repositório local iniciado; remoto a criar |
| Vercel                       | Build e hospedagem estática                                                                       | A configurar                               |
| Registro.br (DNS)            | rodneyrinaldi.com.br sem www; www redireciona com 308                                             | A configurar                               |
| Google Search Console e Bing | Indexação e sitemap                                                                               | A configurar depois de publicar            |
| Supabase                     | Banco, só pelo servidor, no schema `rodneyrinaldi` (D-026)                                        | Conexão testada em 20/12/2026              |

Variáveis de ambiente: `SUPABASE_URL`, `SUPABASE_SECRET_KEY` e `SUPABASE_SCHEMA` (ver `.env.example`).
