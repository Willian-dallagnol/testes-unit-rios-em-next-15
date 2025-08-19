# Lista de Tarefas Next.js 15

## Descrição
Aplicação simples de listagem e adição de tarefas, com testes unitários usando Next.js 15, TypeScript, Jest e Testing Library.

## Estrutura
- **app/page.tsx**: Server Component principal
- **components/**: Componentes reutilizáveis
- **hooks/**: Hooks personalizados
- **tests/**: Testes unitários

## Instalação
```bash
npm install
```

## Executar Projeto
```bash
npm run dev
```

## Executar Testes
```bash
npm test
```

## Melhorias implementadas
- Persistência das tarefas no localStorage (mantém tarefas após atualizar a página)
- Validação de input (campo vazio, tarefa duplicada)
- Feedback visual e acessibilidade (mensagem de erro, roles, labels)
- Estilização moderna com CSS inline
- Teste de integração para o fluxo completo de adição de tarefa

## Observações
- Os dados das tarefas são simulados e persistidos no navegador.
- Os testes cobrem os principais fluxos: renderização, adição, contagem e integração.

---

Trabalho de Stream API e funcionalidades - Parte 1
