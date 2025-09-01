
# PriceWatch Lite - Frontend

Este projeto é o frontend do PriceWatch Lite, uma aplicação para monitoramento e visualização de preços de produtos. Desenvolvido em React, ele permite acompanhar variações de preços, consultar produtos e visualizar históricos recentes de preços.

## Funcionalidades

- Visualização de produtos cadastrados
- Consulta de preços e histórico recente
- Interface simples e responsiva

## Pré-requisitos

- [Node.js](https://nodejs.org/) (versão recomendada: 18 ou superior)
- [npm](https://www.npmjs.com/) (geralmente instalado junto com o Node.js)

## Como executar o projeto em modo de desenvolvimento

1. **Clone o repositório**
	```bash
	git clone <url-do-repositorio>
	```
	Acesse a pasta do projeto:
	```bash
	cd pricewatch-frontend
	```

2. **Instale as dependências**
	```bash
	npm install
	```

3. **Execute o projeto**
	```bash
	npm start
	```
	O aplicativo será iniciado em modo de desenvolvimento. Abra [http://localhost:3000](http://localhost:3000) no navegador para visualizar.

4. **Alterações em tempo real**
	Qualquer alteração nos arquivos do projeto será refletida automaticamente no navegador.

## Scripts disponíveis

- `npm start` - Inicia o servidor de desenvolvimento
- `npm run build` - Gera uma versão de produção na pasta `build`
- `npm test` - Executa os testes (se houver)

## Estrutura de pastas

- `src/` - Código-fonte principal
  - `api/` - Funções de integração com APIs
  - `pages/` - Páginas da aplicação
  - `styles/` - Arquivos de estilo CSS
- `public/` - Arquivos públicos e estáticos

## Observações

- Certifique-se de que o backend do PriceWatch Lite esteja rodando e acessível.

---
Projeto desenvolvido com [Create React App](https://github.com/facebook/create-react-app).
