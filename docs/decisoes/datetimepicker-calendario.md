# Decisão: fundação do DateTimePicker (calendário)

> Registro de decisão. O DateTimePicker era o último item deferido da 1ª leva,
> travado justamente por esta escolha de biblioteca. Decidido pelo dono do
> projeto em **2026-07-29**.

## Status

**Decidido e implementado (geração 1).** Fundação: **react-day-picker + Popover
(Radix)** — o caminho idiomático do shadcn — no lugar da lib **flatpickr** que o
Design System gov.br usa oficialmente.

## Contexto

O componente `datetimepicker` do `@govbr-ds/core` é construído sobre a lib
[**flatpickr**](https://flatpickr.js.org/): todo o CSS do flatpickr (calendário,
dias, navegação, campo de hora) está embutido no `core.css`, e o DS apenas
sobrescreve esse calendário com seus tokens (cores, foco, espaçamento).

Uma versão React fiel poderia seguir dois caminhos:

1. **flatpickr (wrapper React)** — máxima fidelidade visual (o CSS já existe no
   `core.css`), ao custo de adicionar `react-flatpickr` como dependência e trazer
   um modelo de calendário imperativo, menos idiomático ao shadcn.
2. **react-day-picker + Popover** — a fundação que o próprio shadcn usa no
   componente `Calendar`; declarativo, acessível por padrão (grade ARIA, teclado)
   e alinhado ao resto deste registry (que **estende primitivos shadcn**).

## Decisão

Optou-se por **(2) react-day-picker + Popover**. Motivos:

- **Coerência com o registry.** Toda a 1ª leva estende primitivos do shadcn
  (Radix). Usar a mesma fundação do `Calendar` oficial mantém o padrão e evita
  um segundo modelo mental (imperativo) só para este item.
- **Acessibilidade.** A `react-day-picker` entrega grade semântica (`role="grid"`),
  navegação por teclado e rótulos localizados prontos — sem reimplementar.
- **Fidelidade preservada onde importa: os tokens.** O visual gov.br do
  calendário vem dos **mesmos tokens** que o DS aplica ao flatpickr no `core.css`
  (dia = `--interactive`/`--font-weight-semi-bold`, hoje = `--orange-vivid-5`/
  `--red-warm-vivid-50`, selecionado = `--selected`/`--color-dark`, hover =
  `--hover-effect`, foco = `--focus`/`--focus-style`/`--focus-width`). Mapeados
  para as `classNames` da `react-day-picker`.

## Implementação

- Item `datetimepicker` (`registry:ui`), `dependencies`: `react-day-picker`,
  `date-fns`, `@radix-ui/react-popover` + Font Awesome (ícone de calendário
  embutido). `registryDependencies`: `input` (o campo).
- API: `value`/`defaultValue`/`onChange` (controlado ou não), `mode`
  (`date` | `datetime`), `disabled`, `placeholder`, `aria-label`. No modo
  `datetime`, um campo de hora (`type="time"`) preserva a hora ao trocar o dia.
- Locale **pt-BR** (`date-fns/locale`), formatos `dd/MM/yyyy` e
  `dd/MM/yyyy HH:mm`; digitação manual no campo é reinterpretada no blur.
- Teste de comportamento (abrir, selecionar dia, digitação válida, campo de hora,
  disabled) + axe em `registry/new-york/ui/datetimepicker.test.tsx`.

## Consequências / trade-offs

- **Não é a lib do DS.** Projetos que dependam de comportamentos específicos do
  flatpickr (ex.: parsing de múltiplos formatos, plugins) não os terão aqui.
- **Reversível.** Como todo item deste registry entrega **código copiável**, um
  consumidor pode trocar a fundação sem afetar os demais componentes.
