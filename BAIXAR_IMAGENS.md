# Como Baixar as Imagens do Unsplash

O Unsplash está bloqueando downloads automáticos. Siga estas instruções para baixar manualmente:

## Instruções Passo-a-Passo:

### 1. Para cada produto abaixo, faça:

1. **Clique no link da imagem**
2. **Na página que abrir, clique no botão "Download" (ícone de seta para baixo)**
3. **A imagem será baixada automaticamente**
4. **Renomeie o arquivo baixado para o nome indicado** (ex: `SJ-ANL-005.jpg`)
5. **Mova o arquivo para a pasta:** `public\images\products\`

---

## Produtos que Precisam de Imagens:

### SJ-ANL-005.jpg
**Link:** https://unsplash.com/pt-br/fotografias/uma-mulher-vestindo-uma-camisa-branca-e-um-anel-de-ouro-i5KCV1ruWDA
- Baixe a imagem
- Renomeie para: **SJ-ANL-005.jpg**

### SJ-COL-001.jpg
**Link:** https://unsplash.com/pt-br/fotografias/uma-corrente-de-ouro-em-um-fundo-de-cetim-branco-8K7fqGZ8iew
- Baixe a imagem
- Renomeie para: **SJ-COL-001.jpg**

### SJ-COL-006.jpg
**Link:** https://unsplash.com/pt-br/fotografias/uma-corrente-de-ouro-em-um-fundo-amarelo-XScO9eVrQ-o
- Baixe a imagem
- Renomeie para: **SJ-COL-006.jpg**

### SJ-BRI-001.jpg
**Link:** https://unsplash.com/pt-br/fotografias/um-close-up-de-uma-pessoa-usando-um-par-de-brincos-9uRta3OGvDo
- Baixe a imagem
- Renomeie para: **SJ-BRI-001.jpg**

### SJ-BRI-002.jpg
**Link:** https://unsplash.com/pt-br/fotografias/uma-mulher-vestindo-um-par-de-grandes-brincos-de-argola-de-ouro-7up01bDHPNw
- Baixe a imagem
- Renomeie para: **SJ-BRI-002.jpg**

### SJ-BRI-005.jpg
**Link:** https://unsplash.com/pt-br/fotografias/uma-mulher-vestindo-uma-jaqueta-preta-e-um-colar-de-perolas-XXdAY9OiIs8
- Baixe a imagem
- Renomeie para: **SJ-BRI-005.jpg**

### SJ-BRI-006.jpg
**Link:** https://unsplash.com/pt-br/fotografias/um-par-de-brincos-sentados-em-cima-de-uma-rocha-uESNpqs3Fb4
- Baixe a imagem
- Renomeie para: **SJ-BRI-006.jpg**

### SJ-PUL-001.jpg
**Link:** https://unsplash.com/pt-br/fotografias/um-close-up-de-uma-pulseira-de-ouro-em-uma-superficie-branca-MWyfUqrDP-0
- Baixe a imagem
- Renomeie para: **SJ-PUL-001.jpg**

### SJ-PUL-006.jpg
**Link:** https://unsplash.com/pt-br/fotografias/uma-pulseira-de-perola-em-uma-concha-em-uma-mesa-0fTNIVKY__g
- Baixe a imagem
- Renomeie para: **SJ-PUL-006.jpg**

### SJ-REL-002.jpg
**Link:** https://unsplash.com/pt-br/fotografias/um-close-up-de-uma-pessoa-segurando-um-relogio-xLeuGmzhyfU
- Baixe a imagem
- Renomeie para: **SJ-REL-002.jpg**

### SJ-REL-003.jpg
**Link:** https://unsplash.com/pt-br/fotografias/um-relogio-sentado-em-cima-de-um-pano-verde-_YgW72yKx44
- Baixe a imagem
- Renomeie para: **SJ-REL-003.jpg**

### SJ-REL-007.jpg
**Link:** https://unsplash.com/pt-br/fotografias/um-mulher-sentando-em-um-cadeira-com-um-relogio-ligado-dela-pulso-oJREShb09cw
- Baixe a imagem
- Renomeie para: **SJ-REL-007.jpg**

---

## Após Baixar Todas:

1. Certifique-se de que todos os 12 arquivos estão na pasta `public\images\products\`
2. Atualize a página do site (Ctrl + F5)
3. Todas as imagens devem aparecer corretamente!

---

## Atalho Rápido:

Você pode usar este comando PowerShell para abrir todas as URLs de uma vez:

```powershell
$urls = @(
    'https://unsplash.com/pt-br/fotografias/uma-mulher-vestindo-uma-camisa-branca-e-um-anel-de-ouro-i5KCV1ruWDA',
    'https://unsplash.com/pt-br/fotografias/uma-corrente-de-ouro-em-um-fundo-de-cetim-branco-8K7fqGZ8iew',
    'https://unsplash.com/pt-br/fotografias/uma-corrente-de-ouro-em-um-fundo-amarelo-XScO9eVrQ-o',
    'https://unsplash.com/pt-br/fotografias/um-close-up-de-uma-pessoa-usando-um-par-de-brincos-9uRta3OGvDo',
    'https://unsplash.com/pt-br/fotografias/uma-mulher-vestindo-um-par-de-grandes-brincos-de-argola-de-ouro-7up01bDHPNw',
    'https://unsplash.com/pt-br/fotografias/uma-mulher-vestindo-uma-jaqueta-preta-e-um-colar-de-perolas-XXdAY9OiIs8',
    'https://unsplash.com/pt-br/fotografias/um-par-de-brincos-sentados-em-cima-de-uma-rocha-uESNpqs3Fb4',
    'https://unsplash.com/pt-br/fotografias/um-close-up-de-uma-pulseira-de-ouro-em-uma-superficie-branca-MWyfUqrDP-0',
    'https://unsplash.com/pt-br/fotografias/uma-pulseira-de-perola-em-uma-concha-em-uma-mesa-0fTNIVKY__g',
    'https://unsplash.com/pt-br/fotografias/um-close-up-de-uma-pessoa-segurando-um-relogio-xLeuGmzhyfU',
    'https://unsplash.com/pt-br/fotografias/um-relogio-sentado-em-cima-de-um-pano-verde-_YgW72yKx44',
    'https://unsplash.com/pt-br/fotografias/um-mulher-sentando-em-um-cadeira-com-um-relogio-ligado-dela-pulso-oJREShb09cw'
)

foreach ($url in $urls) {
    Start-Process $url
    Start-Sleep -Milliseconds 500
}
```

Isso abrirá todas as páginas, e você só precisa clicar em "Download" em cada uma! 🚀
