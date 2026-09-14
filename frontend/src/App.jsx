import { useState } from 'react';
import { Cabecalho } from './componentes/Cabecalho';
import { PainelAtendimento } from './componentes/PainelAtendimento';
import { ListaSenhas } from './componentes/ListaSenhas';
import { ResumoAtendimentos } from './componentes/ResumoAtendimentos';
import { ListaNotificacoes } from './componentes/ListaNotificacoes';
import { CartaoLigacao } from './componentes/CartaoLigacao';
import { dadosAtendimento, mensagensAdicionais } from './dados/assistencia';

function formatarHora(data) {
  const horas = String(data.getHours()).padStart(2, '0');
  const minutos = String(data.getMinutes()).padStart(2, '0');
  const segundos = String(data.getSeconds()).padStart(2, '0');
  return `${horas}:${minutos}:${segundos}`;
}

function formatarToken(numero) {
  return `A-${String(numero).padStart(3, '0')}`;
}

export default function App() {
  const [estado, setEstado] = useState(dadosAtendimento);
  const [tempoAtual, setTempoAtual] = useState(formatarHora(new Date()));
  const [filaExpandida, setFilaExpandida] = useState(false);

  function atualizarRelogio() {
    setTempoAtual(formatarHora(new Date()));
  }

  // COMPLETAR: funcao que altera o estado
  function avancarSenha() {
    setEstado((estadoAnterior) => {
      const proximaSenha = formatarToken(estadoAnterior.numeroProximo);
      return {
        ...estadoAnterior,
        senhaAtual: proximaSenha,
        filaChamada: [...estadoAnterior.filaChamada, proximaSenha],
        numeroProximo: estadoAnterior.numeroProximo + 1
      };
    });
  }

  function registrarAtendimento() {
    setEstado((estadoAnterior) => ({
      ...estadoAnterior,
      totalAtendimentos: estadoAnterior.totalAtendimentos + 1
    }));
  }

  function adicionarNotificacao() {
    setEstado((estadoAnterior) => {
      const escolha = mensagensAdicionais[Math.floor(Math.random() * mensagensAdicionais.length)];
      return {
        ...estadoAnterior,
        notificacoes: [...estadoAnterior.notificacoes, escolha]
      };
    });
  }

  function proximaLigacao() {
    setEstado((estadoAnterior) => {
      const proximoIndice = (estadoAnterior.indiceLigacao + 1) % estadoAnterior.ligacoes.length;
      return {
        ...estadoAnterior,
        indiceLigacao: proximoIndice
      };
    });
  }

  const ultimaSenha = estado.filaChamada.length > 0 ? estado.filaChamada[estado.filaChamada.length - 1] : estado.senhaAtual;
  const ligacaoAtual = estado.ligacoes[estado.indiceLigacao];

  return (
    <div className="app-shell">
      <Cabecalho tempoTurno={tempoAtual} />

      <main className="dashboard">
        <PainelAtendimento
          senhaAtual={estado.senhaAtual}
          totalAtendimentos={estado.totalAtendimentos}
          ultimaChamada={ultimaSenha}
        />

        <ListaSenhas
          filaSenhas={estado.filaChamada}
          filaExpandida={filaExpandida}
          quantidadeSenhas={estado.filaChamada.length}
          aoAlternarFila={() => setFilaExpandida((valorAtual) => !valorAtual)}
        />

        <ResumoAtendimentos
          totalAtendimentos={estado.totalAtendimentos}
          aoAvancarSenha={avancarSenha}
          aoRegistrarAtendimento={registrarAtendimento}
        />

        <ListaNotificacoes
          mensagens={estado.notificacoes}
          aoNovaMensagem={adicionarNotificacao}
        />

        <CartaoLigacao
          ligacaoAtual={ligacaoAtual}
          aoProximaLigacao={proximaLigacao}
        />
      </main>
    </div>
  );
}
