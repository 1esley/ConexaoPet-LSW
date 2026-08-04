# 🐾 Conexão PET

Uma plataforma web desenvolvida em **HTML, CSS e JavaScript** com construção de API REST com Node.js para incentivar a adoção responsável de animais e conectar pets disponíveis a possíveis adotantes.

---

## Objetivo

O projeto busca reduzir o abandono de animais e facilitar o processo de adoção através de uma interface simples e intuitiva.

---

##  Funcionalidades

### Cadastro de Pets
- Cadastro de novos animais para adoção;
- Utilização de objeto leitor de arquivos para upload de imagens;
- Validação de formulário utilizando `preventDefault()`;
- Feedback visual para sucesso e erro;
- Persistência automática dos dados numa API REST.

### Filtros Combinados
Permite filtrar os pets simultaneamente por:

- Espécie;
- Porte;
- Idade.

Os filtros foram implementados utilizando **encadeamento de `filter()`**, conforme exigido pelo projeto.

### Lista de Favoritos
Ao clicar em **"Tenho Interesse"**, o pet é localizado através de `find()` e copiado para um array separado de favoritos, sendo exibido em uma barra lateral da aplicação.

### Remoção de Favoritos
Os pets podem ser removidos da lista de interessados utilizando `filter()`, atualizando automaticamente a interface e o `localhost API`.

### Processo de Adoção
Após demonstrar interesse em um pet, o usuário pode concluir a adoção.

Quando isso acontece:

- O pet é removido da lista de interessados;
- O pet deixa de aparecer na lista de pets disponíveis;
- O contador de adoções é atualizado;
- As alterações são salvas automaticamente numa API REST.

### Estatísticas Dinâmicas
A aplicação mantém atualizados em tempo real:

- Quantidade de pets disponíveis;
- Quantidade de interessados;
- Número de adoções realizadas.

### Persistência de Dados
Todos os dados são armazenados utilizando:

- `localhost API`;
- `JSON.stringify()`;
- `JSON.parse()`.

Ao recarregar a página, todas as informações permanecem disponíveis.

---

## Tecnologias Utilizadas

- HTML5
- CSS3
- JavaScript ES6+
- Localhost API

---

## Conceitos de JavaScript Aplicados

### Vetores e Objetos
Utilizados para representar os pets cadastrados, favoritos e adoções realizadas.

### Manipulação do DOM
Uso de:

- `createElement()`
- `appendChild()`
- `innerHTML`
- `getElementById()`
- `querySelector()`

### Eventos
Manipulação dos eventos:

- `click`
- `submit`
- `change`
- `keydown`

### Funções de Alta Ordem
Utilização de:

- `find()`
- `filter()`
- `forEach()`
- `some()`

### Persistência em API REST
Utilização de:

- `GET`
- `POST`
- `PUT`
- `DELETE`

### Modularização
Separação das responsabilidades em funções reutilizáveis e independentes.

---

## Acesse

[Visualizar Aplicação](https://1esley.github.io/ConexaoPet-LSW/)

> Pages indisponível no momento, pois a API REST não está hospedada. Para testar a aplicação, é necessário clonar o repositório e executar o `localhost API` localmente.

### Para executar a aplicação localmente:

Você precisará ter o **Node.js** instalado em sua máquina. Siga os passos abaixo:

1. Clone o repositório:
   ```bash
   git clone https://github.com/1esley/ConexaoPet-LSW.git
   ```
2. Navegue até o diretório do projeto:
   ```bash
   cd ConexaoPet-LSW
   ```
3. Instale as dependências:
   ```bash
   npm install
   ```
4. Execute a API REST localmente:
   ```bash
   npm start
   ```
   ou
   ```bash
   npm dev
   ```
5. Abra a aplicação:

    Abra o `index.html` utilizando o Live Server (ou outro servidor HTTP local).

---

## 📈 Melhorias Futuras

- Busca por nome do pet;
- Histórico de adoções;
- Integração com banco de dados;
- Sistema de autenticação;
- Compartilhamento em redes sociais.

---

## 👨‍💻 Autores

Projeto desenvolvido para a disciplina de **Linguagem de Script para Web**.

### Equipe Conexão PET
- Douglas Rodrigues.
- Marcos Antônio.
- Rafael Silva.
- Wesley de Oliveira. 

---

> "Adotar é transformar duas vidas ao mesmo tempo: a do animal e a do adotante."