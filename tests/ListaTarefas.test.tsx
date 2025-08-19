// Testes do componente ListaTarefas
import { render, screen } from '@testing-library/react';
import ListaTarefas from '../components/ListaTarefas';
import '@testing-library/jest-dom';

describe('ListaTarefas', () => {
  // Testa renderização da lista e contador
  it('renderiza lista de tarefas e contador', () => {
    const tarefas = [
      { id: 1, texto: 'Tarefa 1' },
      { id: 2, texto: 'Tarefa 2' },
    ];
    render(<ListaTarefas tarefas={tarefas} />);
    expect(screen.getByText('Lista de Tarefas')).toBeInTheDocument();
    expect(screen.getByText('Total de tarefas: 2')).toBeInTheDocument();
    expect(screen.getByText('Tarefa 1')).toBeInTheDocument();
    expect(screen.getByText('Tarefa 2')).toBeInTheDocument();
  });
});
