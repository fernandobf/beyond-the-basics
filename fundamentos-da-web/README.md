# Beyond the Basics

**Uma coleção de livros em português sobre desenvolvimento Web**  
Por [Fernando Bravo Figueroa](#sobre-o-autor)

Uma página abre no computador, mas a imagem desaparece no telemóvel. Por onde começaria a investigar?

É com perguntas como esta que a coleção *Beyond the Basics* aproxima a teoria da prática. Em cada volume, o leitor acompanha um problema, experimenta soluções e aprende a explicar o que observou no navegador.

[Começar pelo volume gratuito](#fundamentos-da-web) · [Conhecer a coleção](#volumes-da-coleção) · [Comunicar uma correção](#correções-e-sugestões)

---

<img align="right" width="184" src="./fundamentos-da-web/media/capa.webp" alt="Capa do ebook Fundamentos da Web">

## Fundamentos da Web

**Volume 00 · Edição gratuita · Versão 1.1**

O que acontece entre um clique e o aparecimento de uma página no ecrã? Acompanhe o percurso de um pedido, desde a pesquisa de um domínio até ao momento em que o navegador apresenta o conteúdo.

Ao longo do livro, vai trabalhar com a **Biblioteca Horizonte**, uma biblioteca fictícia. O projeto final reúne o que aprendeu numa página que poderá testar e modificar.

**90 páginas** · **15 capítulos** · **15 oficinas práticas** · **45 perguntas comentadas**

[**Ler o capítulo 8 em PDF**](./fundamentos-da-web/media/capitulo-8.pdf) · [Ver a apresentação de 1 minuto](./fundamentos-da-web/media/apresentacao.mp4)

<br clear="right">

### Uma experiência para começar

Abra a [amostra do livro](./fundamentos-da-web/media/capitulo-8.pdf) e imagine que a biblioteca quer alterar o botão de reserva. Qual seria o primeiro ficheiro a consultar em cada situação?

| Pedido da biblioteca | Por onde começar | O que verificar |
| --- | --- | --- |
| Mudar o texto do botão para «Reservar livro» | HTML | O texto identifica a ação? |
| Destacar o botão quando recebe o foco | CSS | Ao navegar com a tecla `Tab`, percebe onde está o foco? |
| Atualizar o contador de reservas sem recarregar a página | JavaScript | O contador muda depois de o servidor confirmar a reserva? |

A oficina do capítulo 8 propõe separar estas responsabilidades em três ficheiros. Experimente alterar apenas um de cada vez e antecipar o resultado antes de atualizar a página.

### Como obter o livro e os exemplos

1. Na página de *Fundamentos da Web*, escolha **Receber grátis**. A subscrição de novidades é opcional.
2. Escolha o **PDF** para ler ou o **pacote completo** para ter também a edição em HTML e os exemplos de código.
3. Extraia o pacote e abra `COMECE-AQUI.html` no navegador. As oficinas 07, 08, 10, 11 e 15 incluem ficheiros de apoio.

Também pode [pedir o ebook diretamente ao autor](mailto:fernandobravofigueroa@gmail.com?subject=Fundamentos%20da%20Web%20-%20pedido%20do%20ebook).

## Volumes da coleção

| Volume | Título | Temas | Acesso |
| --- | --- | --- | --- |
| 00 | **Fundamentos da Web** | Internet, HTTP, navegador, HTML, CSS, JavaScript e Git | [Capítulo gratuito](./fundamentos-da-web/media/capitulo-8.pdf) |
| 01 | **HTML Avançado — Muito além das tags** | Semântica, formulários, acessibilidade, SEO e desempenho | [Informações sobre a edição comercial](mailto:fernandobravofigueroa@gmail.com?subject=HTML%20Avan%C3%A7ado%20-%20informa%C3%A7%C3%B5es) |

## Sobre o autor

Sou **Fernando Bravo Figueroa**, desenvolvedor front-end e formador em desenvolvimento Web. Sou licenciado em História e pós-graduado em ErgoDesign de Interfaces.

Quando um exercício começa a funcionar, vale a pena fazer mais uma pergunta. *O que mudaria se alterássemos esta linha?* A resposta ajuda a perceber se o leitor já consegue adaptar a solução a um problema novo. Foi com esse objetivo que criei a coleção e escolhi disponibilizar gratuitamente o primeiro volume.

## Correções e sugestões

Encontrou uma explicação pouco clara, um erro de código ou uma barreira de acessibilidade? [Escreva-me](mailto:fernandobravofigueroa@gmail.com?subject=Beyond%20the%20Basics%20-%20corre%C3%A7%C3%A3o) com o título do livro, a versão e a página ou oficina. Se for um problema técnico, inclua o navegador utilizado, o resultado esperado e o que aconteceu.

<details>
<summary><strong>Estrutura do repositório e execução local</strong></summary>

Cada volume tem a sua própria pasta. A pasta [fundamentos-da-web](./fundamentos-da-web/) contém a página de apresentação do volume gratuito.

| Caminho | Conteúdo |
| --- | --- |
| `index.html` | Página do ebook, capítulos e formulário |
| `estilo.css` e `pagina.js` | Apresentação e interações da página |
| `media/` | Capas, vídeo, legendas e amostra em PDF |
| `downloads/` | Ebook gratuito e pacote de exercícios |
| `fontes/` | Tipografia e respetiva licença |
| `privacidade.html` | Informação sobre o tratamento de dados |
| `config.js` | Endereço público da aplicação Web que recebe os pedidos |

Para testar o site com Python 3, execute este comando na raiz do repositório.

```sh
python -m http.server 8000 --bind 127.0.0.1
```

Abra [a página local do ebook](http://127.0.0.1:8000/fundamentos-da-web/) e termine o servidor com `Ctrl+C`. Conforme a instalação, o comando pode ser `python3` ou `py`.

A página é estática e dispensa compilação. O formulário depende de uma aplicação Google Apps Script configurada separadamente. Se estiver ligado ao serviço de produção, um envio local pode registar um pedido real. Mantenha os dados dos leitores e as credenciais fora do repositório.

</details>

---

© Fernando Bravo Figueroa · Beyond the Basics

O acesso gratuito ao Volume 00 não concede uma licença aberta para republicar ou comercializar o conteúdo. Os recursos de terceiros mantêm as respetivas licenças.
