# Bueno Beauty

**React 19 · TypeScript · Vite · Tailwind CSS**

Site de salão e spa com catálogo de serviços e fluxo de agendamento. A seleção passa pelos cartões de serviço, pelo estado do carrinho e pela página de pedido.

## Por onde começar

- [src/pages/Servicos.tsx](./src/pages/Servicos.tsx)
- [src/components/CatalogCard.tsx](./src/components/CatalogCard.tsx)
- [src/cart.tsx](./src/cart.tsx)
- [src/components/CartDrawer.tsx](./src/components/CartDrawer.tsx)
- [src/pages/Agendamento.tsx](./src/pages/Agendamento.tsx)

## Execução local

```bash
npm ci
npm run dev
```

## Como conferir

Escolha um serviço, confira o resumo no carrinho e avance até a tela de agendamento. Teste também em largura de celular, sem enviar uma solicitação real. Para validar localmente, rode `npm run lint` e `npm run build`.

## Páginas e design

- `/` — homepage alinhada ao Figma (hero, sobre, serviços, combos, newsletter, equipe, depoimentos, contato)
- `/sobre` — institucional Bueno Beauty
- `/servicos` — menu com R$ 150,00 + Dia de Noiva e Spa Zen
- `/profissionais` — equipe do arquivo
- `/agendamento` — pedido de horário
- `/contato` — fale conosco

Projeto criado a partir do arquivo da comunidade Figma
[Bueno Beauty — Website Salão de Beleza](https://www.figma.com/design/YMkqYJujcId3lItU66bu00/Bueno-Beauty---Website-Sal%C3%A3o-de-Beleza--Beauty-Spa-Salon---Community-?node-id=0-1).
