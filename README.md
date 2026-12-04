# ✅ Checkaí

**Checkaí** é uma aplicação web para gerenciamento e acompanhamento de hábitos, desenvolvida com o objetivo de praticar e aprofundar conhecimentos em desenvolvimento frontend e backend.

O projeto foi criado como uma oportunidade de aprendizado prático, utilizando React, C#, ASP.NET Core e banco de dados relacional.

## 🎯 Objetivo do projeto

Desenvolver uma aplicação completa, desde a interface do usuário até a construção de uma API, colocando em prática conceitos de desenvolvimento web, integração entre frontend e backend, autenticação e persistência de dados.

## 🛠️ Tecnologias utilizadas

### Frontend
- React
- JavaScript
- HTML5
- CSS3

### Backend
- C#
- ASP.NET Core
- Entity Framework Core
- SQLite
- JWT (JSON Web Token)
- Swagger

## 🚀 Funcionalidades

- 👤 Cadastro e login de usuários
- 🔐 Autenticação e autorização com JWT
- 📝 Criação de hábitos
- 📋 Listagem de hábitos
- 🔎 Busca de hábito por ID
- ✏️ Alteração de hábitos
- 🗑️ Remoção de hábitos
- ☑️ Marcação de hábitos como concluídos
- ↩️ Desfazer conclusão de um hábito
- 🔥 Cálculo da sequência de dias consecutivos
- 📅 Histórico de hábitos
- ⏳ Cálculo de dias restantes
- 📊 Cálculo do progresso do hábito
- 🌅 Listagem dos hábitos concluídos no dia

## 🏗️ Arquitetura

O backend utiliza uma arquitetura em camadas, separando as responsabilidades da aplicação:

```text
Controller
    ↓
Service
    ↓
Repository
    ↓
AppDbContext
    ↓
SQLite
```

O frontend foi desenvolvido em React, consumindo os endpoints da API por meio de requisições HTTP.

## ▶️ Como executar o projeto

### Pré-requisitos

- Git
- .NET SDK
- Node.js e npm

### 1. Clonar o repositório

```bash
git clone https://github.com/luanaSejanoski/Checkai.git
cd Checkai
```

### 2. Executar o Backend

```bash
cd backend
dotnet restore
dotnet run
```

A API será iniciada localmente. A documentação dos endpoints pode ser acessada pelo Swagger, caso esteja habilitado no ambiente de execução.

### 3. Executar o Frontend

Abra outro terminal na pasta raiz do projeto e execute:

```bash
cd frontend
npm install
npm run dev
```

Acesse o endereço local apresentado pelo Vite no terminal para utilizar a aplicação.