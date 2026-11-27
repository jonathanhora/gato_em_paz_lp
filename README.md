# Gato em Paz · Landing page

Site estático (HTML, CSS e JavaScript), sem build. Para publicar, envie o conteúdo desta pasta para a raiz do servidor ou de um serviço de hospedagem estática (Netlify, Vercel, GitHub Pages, Cloudflare Pages ou hospedagem comum via FTP).

## Estrutura

```
index.html            página
favicon.svg           ícone da aba
css/style.css         todos os estilos
js/main.js            interações e animações (barra de compra, checklist, módulos, GSAP)
js/vendor/            GSAP 3.15.1 local: gsap, ScrollTrigger, SplitText, DrawSVGPlugin
imagens/              ilustrações em WebP + imagem de compartilhamento (JPG)
```

- As fontes (Chubbo e Satoshi) vêm do Fontshare pela internet. Não há arquivos de fonte locais.
- As animações respeitam o "reduzir movimento" do sistema. Sem JavaScript, a página aparece completa e estática.

## Antes de publicar

1. **Links reais**: troque no `index.html` os endereços provisórios:
   - `https://pagamento.example/gato-em-paz` (todos os botões "Quero o curso")
   - `https://gatoempaz.example/privacidade`
   - `https://gatoempaz.example/termos`
2. **Imagem de compartilhamento**: quando tiver o domínio, troque `content="imagens/abertura-janela-compartilhar.jpg"` (meta `og:image`) pelo endereço completo, por exemplo `https://seudominio.com.br/imagens/abertura-janela-compartilhar.jpg`.
3. **Especialista**: o nome, a foto e a bio da veterinária são fictícios. Substitua pelos dados reais (a foto fica em `imagens/retrato-especialista-foto.webp`).

## Teste local

Abra o `index.html` direto no navegador, ou rode um servidor simples na pasta:

```
python -m http.server 8000
```

e acesse `http://localhost:8000`.
