# 🚀 Planeja AI - Educador Financeiro com IA

## 📋 Sobre o Projeto

**Planeja AI** é uma aplicação web que combina inteligência artificial com planejamento financeiro pessoal. O projeto permite que usuários criem simulações financeiras, recebam insights personalizados gerados por IA e conversem com um Educador Financeiro virtual para tirar dúvidas sobre seus planos.

### ✨ Funcionalidades Principais

- 📊 **Simulação Financeira**: Crie metas financeiras com valores, prazos e aportes mensais
- 🤖 **Insights Personalizados**: Receba análises detalhadas sobre viabilidade, diagnóstico, sugestões e motivação gerados por IA (Gemini)
- 💬 **Chat com Educador Financeiro**: Converse com uma IA especializada em finanças para tirar dúvidas sobre sua simulação
- 📋 **Histórico de Simulações**: Visualize, gerencie e acompanhe todas as suas simulações salvas
- 🌓 **Tema Claro/Escuro**: Interface adaptável com suporte a temas
- 💾 **Persistência Local**: Dados salvos automaticamente no localStorage do navegador

---

## 🛠️ Tecnologias Utilizadas

### Frontend
- **React 18** + **TypeScript** - Interface moderna e tipada
- **Vite** - Build tool rápida e moderna
- **Tailwind CSS** - Estilização utilitária e responsiva
- **React Router DOM** - Navegação entre páginas

### IA e Serviços
- **Google Gemini API** - Geração de insights e respostas inteligentes
- **LocalStorage** - Persistência de dados no navegador

### UI/UX
- **Lucide React** - Ícones modernos e otimizados
- **Design System próprio** - Variáveis CSS para temas claro/escuro

---

## 🚀 Como Executar o Projeto

### Pré-requisitos

- Node.js (versão 18 ou superior)
- npm ou yarn
- Chave de API do Google Gemini

### Passo a Passo

1. **Clone o repositório**
```bash
git clone https://github.com/Yasmimfl18/planeja_ai.git
cd planeja-ai

Instale as dependências

bash
npm install
# ou
yarn install
Configure as variáveis de ambiente

Crie um arquivo .env.local na raiz do projeto:

env
VITE_GEMINI_API_KEY=sua_chave_api_aqui
⚠️ Importante: Obtenha sua chave API em Google AI Studio

Execute o projeto

bash
npm run dev
# ou
yarn dev

Acesse a aplicação
http://localhost:5173

Scripts Disponíveis
Comando	Descrição
npm run dev	Inicia o servidor de desenvolvimento
npm run build	Gera a build de produção
npm run preview	Visualiza a build de produção
npm run lint	Executa o linter


🎯 Como Testar o Fluxo Principal
1. Criar uma Simulação
Acesse a página inicial (/)

Preencha os dados:

Nome da meta (ex: "Viagem para o Japão")

Renda mensal

Despesas mensais

Dívidas

Valor da meta

Prazo (em meses)

Clique em "Simular"

2. Visualizar Resultados
O sistema mostrará:

📊 Viabilidade da meta

💡 Diagnóstico financeiro

✅ Sugestões práticas

🎯 Dicas de investimento

✨ Mensagem motivacional

3. Acessar o Histórico
Clique no link "Histórico" no menu

Visualize todas as simulações salvas

Cada card mostra:

Nome da simulação

Data de criação

Aporte mensal

Valor total

Prazo

4. Conversar com o Educador Financeiro
No histórico, clique em "Ver detalhes" em qualquer simulação

O Educador Financeiro aparecerá com insights

Faça perguntas como:

"Qual é o objetivo do meu projeto?"

"Como posso alcançar esse valor?"

"Quais são os principais riscos?"

Receba respostas personalizadas baseadas na sua simulação


💡 Melhorias Implementadas
Scroll automático no chat quando a IA responde

Sugestões de perguntas baseadas nos insights

Feedback de carregamento e erro para o usuário

Conversas salvas no localStorage para consulta posterior

Exclusão de simulações com confirmação


📚 O Que Aprendi Durante o Desafio
1. Integração com IA (Gemini API)
Como estruturar prompts efetivos para gerar respostas contextuais

Como lidar com respostas em JSON e formatá-las para a interface

Implementação de fallback para quando a API falha

2. Gerenciamento de Estado
Criação de hooks customizados (useSimulations, useSimulationStorage)

Persistência de dados com localStorage

Sincronização entre estado e armazenamento local

3. TypeScript Avançado
Tipagem rigorosa de componentes e hooks

Uso de import type para imports de tipos

Interfaces e tipos compartilhados

4. UI/UX Responsiva
Uso de Tailwind CSS para design responsivo

Sistema de temas com variáveis CSS

Componentes reutilizáveis com props tipadas

5. Arquitetura de Projeto
Organização por features (features-based)

Separação de concerns (UI, lógica, serviços, tipos)

Padrões de componentes e hooks

6. Tratamento de Erros
Feedback visual para o usuário

Logs estruturados para debugging

Fallback de respostas quando API está indisponível