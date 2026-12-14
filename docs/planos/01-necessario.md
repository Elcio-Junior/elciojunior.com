# Plano 1: Necessário

**Objetivo:** quem chega no site entende em segundos se o Elcio está disponível, para que tipo de trabalho, e como falar com ele.

## Itens
1. **Linha de disponibilidade no hero**: local, fuso/sobreposição de horário (UE, Brasil…) e tipos de vínculo (CLT/efetivo, contrato, projeto fechado).
2. **Botão de agendamento com Cal.com** ao lado do "Fale comigo" e na seção de contato.
   - Integração por **link simples** (`<a>` com `target="_blank"` e `rel="noopener"`), sem script nem embed: zero JS de terceiros, sem cookies, sem exigir aviso de RGPD.
   - URL guardada em `src/data/links.ts`; texto do botão em PT e EN (ex.: "Agendar conversa de 15 min" / "Book a 15-min call").
   - Eventos sugeridos: "Conversa de 15 min" e, opcional, "30 min sobre projeto".
   - Plano gratuito do Cal.com na nuvem. Hospedar o Cal.com na VPS (ex.: `agenda.elciojunior.com`) fica como evolução futura, se a marca do Cal.com incomodar.
3. **CTA fixo no header** ("Fale comigo →"), visível em todas as larguras.
4. **CTA de fechamento** antes do rodapé ("Em que você está trabalhando?").

## Decisões pendentes
- [x] Ferramenta de agendamento: **Cal.com** (decidido em 2026-12-14).
- [x] Conta criada e link "Conversa de 15 min": `https://cal.com/elcio-junior-ccuu7y/15min`. Se o usuário do Cal.com mudar, trocar só em `src/data/links.ts`.
- [ ] Quais tipos de vínculo aceitar e com quais fusos ter sobreposição?

## Pronto quando
- Os itens aparecem em PT e EN, no HTML do build, e funcionam por teclado.
