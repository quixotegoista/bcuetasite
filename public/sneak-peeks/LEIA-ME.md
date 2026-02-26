# Pasta de Sneak Peeks

## Como usar

1. **Adicionar uma prévia:**
   - Coloque a imagem aqui nesta pasta (`public/sneak-peeks/`)
   - Formatos aceitos: `.jpg`, `.jpeg`, `.png`, `.gif`, `.webp`

2. **Adicionar legenda (opcional):**
   - Crie um arquivo `.txt` com o **mesmo nome** da imagem
   - Exemplo: se a imagem é `cena-nova.png`, crie `cena-nova.txt`
   - Escreva a legenda dentro do arquivo `.txt`
   - Se não tiver `.txt`, a imagem aparece sem legenda (sem o caco de vidro)

3. **Notificar no Discord:**
   - Depois de adicionar as imagens, chame o endpoint:
     ```
     POST /api/notify-sneakpeeks
     ```
   - Ele vai enviar um webhook do Discord para cada imagem nova (ainda não notificada)
   - Configure a URL do webhook em `.env.local`:
     ```
     DISCORD_WEBHOOK_URL=https://discord.com/api/webhooks/...
     NEXT_PUBLIC_SITE_URL=https://seusite.com
     ```

## Exemplo de estrutura

```
public/sneak-peeks/
  cena-abertura.png        ← imagem sem legenda
  novo-personagem.jpg      ← imagem
  novo-personagem.txt      ← legenda: "Um rosto familiar..."
  interface-nova.webp      ← imagem
  interface-nova.txt       ← legenda: "Algo mudou."
```

## Link de compartilhamento

Cada sneak peek tem um link direto:
```
https://seusite.com/sneak-peeks?peek=nome-da-imagem
```
(sem extensão — só o nome do arquivo)
