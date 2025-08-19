import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import NovaTarefa from '../components/NovaTarefa';

describe('NovaTarefa', () => {
  // Testes do componente NovaTarefa
  it('renderiza input e botão', () => {
    render(<NovaTarefa />);
    expect(screen.getByTestId('input-tarefa')).toBeInTheDocument();
    expect(screen.getByTestId('btn-adicionar')).toBeInTheDocument();
  });

  it('adiciona nova tarefa ao submeter', () => {
    render(<NovaTarefa />);
    const input = screen.getByTestId('input-tarefa');
    const btn = screen.getByTestId('btn-adicionar');
    fireEvent.change(input, { target: { value: 'Nova tarefa' } });
    fireEvent.click(btn);
    expect(screen.getByText('Nova tarefa')).toBeInTheDocument();
  });

  // Testa validação: botão desabilitado se campo vazio
  it('não permite adicionar tarefa vazia', () => {
    render(<NovaTarefa />);
    const btn = screen.getByTestId('btn-adicionar');
    expect(btn).toBeDisabled();
  });

  // Teste de integração: fluxo completo de adição
  describe('Fluxo completo', () => {
    it('adiciona tarefa e exibe na lista', () => {
      render(<NovaTarefa />);
      const input = screen.getByTestId('input-tarefa');
      const btn = screen.getByTestId('btn-adicionar');
      fireEvent.change(input, { target: { value: 'Estudar React' } });
      fireEvent.click(btn);
      expect(screen.getByText('Estudar React')).toBeInTheDocument();
    });
  });
});
