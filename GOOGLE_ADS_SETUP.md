# Google Ads: rastreamento de conversões

O site já tem o código. Ele fica desligado até as variáveis abaixo existirem na Vercel.

## Variáveis de ambiente (Vercel > Settings > Environment Variables, ambiente Production)

| Variável | Exemplo | De onde vem |
| --- | --- | --- |
| `NEXT_PUBLIC_GOOGLE_ADS_ID` | `AW-1234567890` | Google Ads > Metas > Conversões > ação "Lead – formulário diagnóstico" > Configurar tag > "Instalar a tag você mesmo". É o valor depois de `send_to: '` até a barra. |
| `NEXT_PUBLIC_GOOGLE_ADS_LEAD_LABEL` | `AbCdEfGhIjK` | Mesmo lugar: o texto depois da barra em `send_to`. |
| `NEXT_PUBLIC_GOOGLE_ADS_WHATSAPP_LABEL` | `XyZ123` | Mesmo caminho, na ação "Clique no WhatsApp". |
| `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` | `abc123...` | Opcional. Search Console > verificação por meta tag (só o valor de `content`). |

Depois de salvar, faça um novo deploy.

## O que o código faz

- Carrega a tag do Google (`gtag.js`) em todas as páginas (`components/google-ads-tag.tsx`), só depois que a pessoa aceita Marketing no aviso de cookies (`components/cookie-banner.tsx`). Quem recusa não entra na contagem de conversões.
- Guarda `gclid` e UTMs do link de entrada na memória da página. Depois do aceite, grava no `sessionStorage`.
- Formulário HubSpot enviado com sucesso: dispara a conversão de lead, com o e-mail para conversões otimizadas (o gtag aplica hash antes de enviar). Ouve os três avisos possíveis do HubSpot e conta uma vez só (`components/hubspot-form.tsx`).
- Clique em qualquer link `wa.me`: dispara a conversão de WhatsApp. Se a visita veio do Google Ads, o WhatsApp abre com a mensagem marcada `[G-ADS]`.
- Também envia `lead_form_submit` e `whatsapp_click` ao `dataLayer`, caso um dia use GTM.

## Como testar

1. Abra o site com `?gclid=teste` no fim do link e clique em **Aceitar** no aviso de cookies.
2. Use a extensão Tag Assistant (Google) e envie o formulário.
3. A conversão deve aparecer no Tag Assistant na hora, e no Google Ads em até algumas horas ("Sem conversões recentes" muda para "Gravando conversões").
