# Plataforma-Gestao-Analise-Pericial

## Introdução
O GOP - Gestão odontolegal pericial - serve para facilitar o dia a dia das autoridades, através de um design limpo e intuitivo feito especialmente para que todos os públicos possam usá-lo. Além disso, irá ajudar na organização dos casos, a fim de agilizá-los melhorando a visualização do mesmo. 

## Tecnologias
- **HTML**: Código fonte das páginas.
- **CSS**: Estilização das páginas.
- **Javascript**: Feito as funções para validação.
- **Bootstrap**: Framework para desenvolver interfaces.

## Funcionalidades
- Visualizar todos os casos com cores diferentes, conforme o status de cada caso.  
- Visualizar detalhes de um caso específico.  
- Adicionar um novo caso preenchendo um formulário completo.  
- Listar todas as evidências de um caso.  
- Gerar relatório de um caso encerrado.  
- Fazer download em PDF das evidências de um caso encerrado.  
- Visualizar informações detalhadas de uma evidência.  
- Fazer download individual de evidências.  
- Adicionar novas evidências a um caso, realizando upload de arquivos.  

## Instalação
Siga os passos abaixo para configurar o projeto localmente:
1. Clone o repositório:
   ```bash
   git clone https://github.com/haroldoplantao-crypto/Plataforma-Gestao-Analise-Pericial.git
   cd Plataforma-Gestao-Analise-Pericial
   ```
2. Instale as dependências (o `json-server`, usado como API de desenvolvimento):
   ```bash
   npm install
   ```
3. Abra a pasta `Frontend/` com o Live Server (ou outro servidor estático) e acesse `login/login.html`.

### APIs usadas pelo frontend
- `http://localhost:5000/api/auth/login` e `/api/auth/register`: login e cadastro de usuário.
- `http://localhost:5000/api/casos`: listagem de casos.
- `http://localhost:3000/casos`: cadastro e visualização de um caso específico (`json-server`).

## Estrutura de pastas
Todo o código fica dentro de `Frontend/`.

- **`adm/cadastro-usuario/`**: página de cadastro de usuário.
  - `css/cadastro-usuario.css`: estilo da página.
  - `js/cadastro-usuario.js`: funções para cadastro.
  - `cadastro-usuario.html`

- **`casos/cadastro-casos/`**: página de cadastro de casos.
  - `css/cadastro-caso.css`: estilo da página.
  - `js/cadastrar-caso.js`: envio do caso para a API.
  - `js/validacao.js`: validação do formulário.
  - `cadastro-caso.html`

- **`casos/visualizacao-casos/`**: visualização geral de todos os casos.
  - `css/vis-casos.css`: estilo da página.
  - `js/script.js`: busca e exibição dos casos.
  - `vis-casos.html`

- **`casos/visualizacao-caso-especifico/`**: detalhes de um caso.
  - `css/style.css`: estilo da página.
  - `js/requisicao-http.js`: requisição do caso à API.
  - `js/vis-caso-espe.js`: exibição dos detalhes do caso.
  - `visualizacao-de-caso.html`

- **`login/`**: sistema de login.
  - `assets/digital-image.png`: imagem da tela de login.
  - `css/login.css`: estilo da tela de login.
  - `js/login.js`: autenticação.
  - `login.html`

- **`imagens/logo/`**: ícones do app (192x192 e 144x144).
- **`manifest.json`** e **`serviceWorker.js`**: configuração do app como PWA (instalável e com cache offline).

- **Arquivos na raiz do projeto:**
  - `.gitignore`
  - `README.md`
  - `package.json` e `package-lock.json`
