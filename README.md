# Centro Espírita Yvon Costa — Belém/PA

Site institucional moderno, responsivo e acolhedor do **Centro Espírita Yvon Costa**, fundado em Belém do Pará.

- **Domínio Oficial:** [https://www.yvoncosta.com.br](https://www.yvoncosta.com.br)
- **Hospedagem:** GitHub Pages com certificado SSL/HTTPS automático gratuito
- **Endereço:** Tv. Francisco Caldeira Castelo Branco, 870 — São Brás / Fátima, Belém - PA
- **CNPJ / Chave PIX:** `05.090.857/0001-63` (Banco Bradesco)
- **Novas Seções:**
  - `livraria.html`: Catálogo das 50 obras espíritas mais lidas (Obras Básicas, Coleção André Luiz e clássicos) para aquisição presencial na sede.
  - `biblioteca.html`: Biblioteca Virtual Gratuita com 100 obras espíritas kardecistas convertidas para EPUB leve para download livre.

## Tecnologias
- HTML5 Semântico
- Tailwind CSS
- Lucide Icons
- Integração interativa com Google Maps e player responsivo de Ações Sociais (Colônia do Prata)
- Botão "Copiar Chave PIX" integrado com 1 clique

## Monitor de acessos (PennerServer)

O site envia telemetria anônima (sem cookies, sem IP e sem identificação pessoal) para o
**PennerServer Monitor**, em [monitor#outros](https://pennerserver2.tail69feb4.ts.net/monitor#outros).

- Script único: `js/telemetria.js`, incluído no fim de todas as páginas.
- Endpoints (tentados em ordem até um responder OK):
  - `https://baixa.duckdns.org:8095/monitor/api/web-analytics/hit`
  - `https://pennerflix.duckdns.org:8095/monitor/api/web-analytics/hit`
  - `https://pennerserver2.tail69feb4.ts.net/monitor/api/web-analytics/hit` (oficial, mas bloqueado por
    Private Network Access quando o visitante está na tailnet — por isso é o último)
- O evento é gravado em `web_analytics.db` (`site = yvoncosta`) e aparece no card
  "Outros Sites" do painel, junto com o Google Search Console.
- **Não usar** o antigo Cloudflare Worker `penner-monitor-hit.renatopenner.workers.dev`:
  ele foi desativado e o DNS não resolve mais (foi o motivo de os acessos pararem em 20/11/2026).
- Também são contados: cliques em YouTube, WhatsApp, mapas, botão PIX e downloads de EPUB/PDF.

---
*Desenvolvido e mantido com dedicação por Renato Penner.*
