import ListaTarefas from '../components/ListaTarefas';

// Server Component principal da página
// Carrega lista de tarefas simulada como se fosse uma API
export default async function Page() {
  // Simula fetch de tarefas (poderia ser uma chamada real de API)
  const tarefas = await Promise.resolve([
    { id: 1, texto: 'Estudar Next.js' },
    { id: 2, texto: 'Fazer testes unitários' },
  ]);

  // Renderiza o componente de listagem passando as tarefas
  return <ListaTarefas tarefas={tarefas} />;
}
