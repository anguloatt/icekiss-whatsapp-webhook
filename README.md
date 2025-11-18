# Webhook WhatsApp IceKiss (Vercel)

Este projeto permite receber eventos do Evolution API (WhatsApp) e responder automaticamente usando Vercel (100% grátis).

## Como usar

1. Faça login em https://vercel.com (pode usar GitHub)
2. Crie um novo projeto e importe esta pasta (vercel-webhook)
3. O endpoint ficará disponível em:
   https://seu-projeto.vercel.app/api/webhook
4. No Manager Evolution, configure o webhook para esta URL
5. Pronto! Agora o robô responde automaticamente

## Exemplo de resposta automática
- Se o cliente mandar "oi", responde com saudação
- Qualquer outra mensagem, responde "Recebido! Em breve um atendente irá te responder."

Você pode editar o arquivo `api/webhook.js` para personalizar as respostas.
