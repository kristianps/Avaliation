export function CartaoLigacao({ ligacaoAtual, aoProximaLigacao }) {
  return (
    <section className="panel calls-panel">
      <div className="panel-header">
        <span className="panel-tag">Contato</span>
        <h2>Ligações</h2>
      </div>
      <div className="call-card">
        <strong>{ligacaoAtual.nome}</strong>
        <span>{ligacaoAtual.setor}</span>
        <small>{ligacaoAtual.horario}</small>
      </div>
      <button className="action-button" type="button" onClick={aoProximaLigacao}>
        Próxima Ligação
      </button>
    </section>
  );
}
