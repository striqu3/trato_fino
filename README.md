# Trato Fino Pet — Site Institucional

Site estático para o **Trato Fino Pet Shop**, localizado no bairro Uberaba, Curitiba – PR.

## Estrutura de Arquivos

```
trato-fino-pet/
├── index.html              # Página principal
├── .htaccess               # Cache e compressão (Apache)
├── README.md               # Este arquivo
└── assets/
    ├── css/
    │   └── style.css?v=1.0
    ├── js/
    │   └── main.js?v=1.0
    └── images/
        ├── logo.png
        ├── favicon32.png
        ├── favicon16.png
        ├── hero-grooming.jpg
        ├── daycare-hero.jpg
        └── dogs-group.jpg
```

## Deploy

Faça upload da pasta completa no **Cloudflare Pages** ou **Netlify** (arraste e solte a pasta).

Não há etapa de build — o site é 100% estático.

## Informações do Negócio

- **Nome:** Trato Fino Pet
- **Endereço:** Rua Simão Brante, 966 — Uberaba, Curitiba – PR
- **Telefone/WhatsApp:** (41) 99801-5014
- **E-mail:** tratofinopetshop@outlook.com
- **Instagram:** [@tratofinopet](https://www.instagram.com/tratofinopet/)

## Cores da Marca

| Cor | Hex |
|-----|-----|
| Laranja Principal | `#FF8C42` |
| Azul Escuro | `#1E3A8A` |
| Verde Destaque | `#2ECC71` |

## Seções do Site

1. **Hero** — Chamada principal com CTA para WhatsApp
2. **Serviços** — Banho e Tosa, Creche para Cães, Hotel Pet
3. **Creche** — Detalhes sobre a creche diária
4. **Sobre** — Diferenciais e estatísticas
5. **Galeria** — Fotos com lightbox
6. **Contato** — Endereço, telefone, mapa e redes sociais

## Atualizações

Para atualizar o site após modificações, incremente a versão do cache busting:
- No `index.html`: altere `?v=1.0` para `?v=1.1` nos links de CSS e JS
