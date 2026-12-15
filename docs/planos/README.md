# Planos de evolução do site

Origem: comparação com rubenmarcus.dev (dezembro de 2026). Cada plano é curto de propósito: antes de executar, ele é quebrado em tarefas menores, e cada tarefa vira um branch e um PR.

| # | Plano | Esforço | Precisa de decisão do Elcio? |
|---|---|---|---|
| 1 | [Necessário](01-necessario.md) | Baixo | Sim (link de agendamento, tipos de vínculo) |
| 2 | [Ganhos rápidos](02-ganhos-rapidos.md) | Baixo | Pouco |
| 3 | [Conteúdo](03-conteudo.md) | Médio/alto | Sim (textos dos projetos e dos posts) |
| 4 | [Conversão e contato](04-conversao.md) | Médio | Sim (serviços de terceiros) |
| 5 | [Site legível por IA](05-site-para-ia.md) | Médio | Pouco |
| 6 | [Extras visuais](06-extras-visuais.md) | Baixo/médio | Gosto pessoal |
| — | [Fora do escopo](07-fora-do-escopo.md) | — | — |

Ordem sugerida: 1 → 2 → 3 → 5 → 4 → 6.

## Regras que valem para todos (do CLAUDE.md)
- Texto renderizado no HTML durante o build; nada preenchido por JS no navegador.
- PT e EN na mesma alteração.
- Manter classes e IDs existentes; respeitar `prefers-reduced-motion`; acessibilidade AA.
- Site estático no GitHub Pages: **sem backend**. Tudo que precisar de servidor usa serviço de terceiros ou fica de fora.
