import NovaTarefa from './NovaTarefa';
import { useContadorDeTarefas } from '../hooks/useContadorDeTarefas';

// Componente de listagem de tarefas
// Recebe lista de tarefas como prop e exibe quantidade usando hook personalizado
export default function ListaTarefas({ tarefas }: { tarefas: { id: number; texto: string }[] }) {
  // Hook para contar tarefas
  const { quantidade } = useContadorDeTarefas(tarefas);

  // Renderização da lista e contador
  return (
    <div
      style={{ maxWidth: 500, margin: '2rem auto', padding: 24, border: '1px solid #eee', borderRadius: 12, background: '#fff' }}
    >
      {/* Título da lista */}
      <h1 style={{ color: '#0070f3', marginBottom: 8 }}>Lista de Tarefas</h1>
      {/* Quantidade de tarefas */}
      <p style={{ fontWeight: 'bold', marginBottom: 16 }}>Total de tarefas: {quantidade}</p>
      {/* Lista de tarefas */}
      <ul style={{ paddingLeft: 20, marginBottom: 24 }} aria-label="Lista de tarefas">
        {tarefas.map((tarefa) => (
          <li key={tarefa.id} style={{ marginBottom: 6 }}>{tarefa.texto}</li>
        ))}
      </ul>
      {/* Componente para adicionar nova tarefa */}
      <NovaTarefa />
    </div>
  );
}
