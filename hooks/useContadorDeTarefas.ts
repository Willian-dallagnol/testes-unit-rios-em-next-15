import { useMemo } from 'react';

// Hook personalizado para contar o número de tarefas
// Recebe array de tarefas e retorna a quantidade atual
export function useContadorDeTarefas(tarefas: { id: number; texto: string }[]) {
  // Memoiza o cálculo para evitar recomputação desnecessária
  const quantidade = useMemo(() => tarefas.length, [tarefas]);
  return { quantidade };
}
