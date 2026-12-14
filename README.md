# Falgo Trading — site do Modelo Golden Zone 70%

Site estático (HTML, CSS e JavaScript puros, sem build) para vender o playbook **Modelo Golden Zone 70%** pelo checkout da Hotmart.

```
index.html              página única do site
assets/css/style.css    estilos e animações
assets/js/main.js       gráficos animados, contadores, vídeo, barra de compra
assets/img/             logos, capa, prévias do PDF, favicon, imagem de compartilhamento
```

O PDF do produto **não** fica neste repositório: ele é entregue pela Hotmart depois da compra.

## Publicar na Hostinger

1. No hPanel, abra **Sites → Painel do site → Avançado → Git**.
2. Clique em **Continuar com GitHub**, autorize a Hostinger e escolha o repositório `falgo-trading-sit`, branch `main`.
3. Deixe a pasta de destino como `public_html`. Ela precisa estar **vazia**: apague o `index.php` / página padrão da Hostinger antes, se houver.
4. Clique em **Deploy**. Com a implantação automática ligada, todo push na `main` atualiza o site.

## Onde mudar as coisas

| O quê | Onde |
| --- | --- |
| Link de compra (Hotmart) | `index.html`, busque por `pay.hotmart.com/V108951540D` (aparece em todos os botões) |
| Preço e parcelas | `index.html`, seção `id="oferta"` e a barra `id="buybar"` |
| Vídeo do YouTube | `index.html`, atributo `data-id` do botão `id="ytPoster"` |
| Perguntas frequentes | `index.html`, seção `id="faq"` |
| Cores | `assets/css/style.css`, variáveis no topo (`--cyan`, `--bg` etc.) |

## Pixel do Meta (anúncios)

Cole o código do pixel no `<head>` do `index.html`, no lugar do comentário `<!-- Meta Pixel ... -->`. O pixel do checkout é configurado na própria Hotmart (Produto → Ferramentas → Pixel de rastreamento).

## Testar localmente

Abra o `index.html` no navegador, ou rode `python3 -m http.server` nesta pasta e acesse `http://localhost:8000`.

---

Material educacional. Não é recomendação de investimento. © 2026 Falgo Trading.
