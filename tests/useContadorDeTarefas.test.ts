// Testes do hook personalizado useContadorDeTarefas
import { renderHook } from '@testing-library/react';
import { useContadorDeTarefas } from '../hooks/useContadorDeTarefas';

describe('useContadorDeTarefas', () => {
  // Testa retorno correto da quantidade de tarefas
  it('retorna a quantidade correta de tarefas', () => {
    const tarefas = [
      { id: 1, texto: 'Tarefa 1' },
      { id: 2, texto: 'Tarefa 2' },
    ];
    const { result } = renderHook(() => useContadorDeTarefas(tarefas));
    expect(result.current.quantidade).toBe(2);
  });

  // Testa retorno zero para lista vazia
  it('retorna zero para lista vazia', () => {
    const { result } = renderHook(() => useContadorDeTarefas([]));
    expect(result.current.quantidade).toBe(0);
  });
});
