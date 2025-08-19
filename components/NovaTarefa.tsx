"use client";
import { useState, useEffect, useRef } from 'react';

export default function NovaTarefa() {
  const [texto, setTexto] = useState('');
  const [tarefas, setTarefas] = useState<{ id: number; texto: string }[]>([]);
  const [erro, setErro] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  // Carrega tarefas do localStorage ao montar o componente
  useEffect(() => {
    const salvas = localStorage.getItem('tarefas');
    if (salvas) setTarefas(JSON.parse(salvas));
  }, []);

  // Salva tarefas no localStorage sempre que a lista muda
  useEffect(() => {
    localStorage.setItem('tarefas', JSON.stringify(tarefas));
  }, [tarefas]);

  // Adiciona nova tarefa à lista
  function adicionarTarefa(e: React.FormEvent) {
    e.preventDefault();
    // Validação: campo vazio
    if (texto.trim().length === 0) {
      setErro('Digite uma tarefa.');
      inputRef.current?.focus();
      return;
    }
    // Validação: tarefa duplicada
    if (tarefas.some(t => t.texto === texto.trim())) {
      setErro('Tarefa duplicada!');
      inputRef.current?.focus();
      return;
    }
    // Adiciona tarefa e limpa campo/erro
    setTarefas([...tarefas, { id: Date.now(), texto: texto.trim() }]);
    setTexto('');
    setErro('');
  }

  // Renderização do formulário e lista
  return (
    <form
      onSubmit={adicionarTarefa}
      aria-label="Adicionar tarefa"
      style={{ maxWidth: 400, margin: '2rem auto', padding: 16, border: '1px solid #eee', borderRadius: 8, background: '#fafafa' }}
    >
      {/* Label acessível para o input */}
      <label htmlFor="nova-tarefa" style={{ display: 'block', marginBottom: 8 }}>Nova tarefa:</label>
      <input
        id="nova-tarefa"
        ref={inputRef}
        type="text"
        value={texto}
        onChange={e => setTexto(e.target.value)}
        placeholder="Digite aqui"
        data-testid="input-tarefa"
        aria-invalid={!!erro}
        aria-describedby="erro-tarefa"
        style={{ padding: 8, width: '100%', marginBottom: 8, border: erro ? '1px solid red' : '1px solid #ccc', borderRadius: 4 }}
      />
      {/* Botão desabilitado se campo vazio */}
      <button
        type="submit"
        data-testid="btn-adicionar"
        disabled={texto.trim().length === 0}
        style={{ padding: '8px 16px', background: '#0070f3', color: '#fff', border: 'none', borderRadius: 4, cursor: texto.trim().length === 0 ? 'not-allowed' : 'pointer' }}
      >
        Adicionar
      </button>
      {/* Mensagem de erro de validação */}
      {erro && <div id="erro-tarefa" style={{ color: 'red', marginTop: 8 }}>{erro}</div>}
      {/* Lista de tarefas */}
      <ul style={{ marginTop: 16, paddingLeft: 20 }} aria-label="Lista de tarefas">
        {tarefas.map(tarefa => (
          <li key={tarefa.id} style={{ marginBottom: 4 }}>{tarefa.texto}</li>
        ))}
      </ul>
    </form>
  );
}
