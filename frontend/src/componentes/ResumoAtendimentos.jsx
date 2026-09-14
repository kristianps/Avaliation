export function ResumoAtendimentos({ totalAtendimentos, aoAvancarSenha, aoRegistrarAtendimento }) {
  return (
    <section className="panel stats-panel">
      <div className="panel-header">
        <span className="panel-tag">Resumo</span>
        <h2>Atendimentos Realizados</h2>
      </div>
      <div className="big-number">{totalAtendimentos}</div>
      <div className="quick-actions">
        <button className="action-button primary" type="button" onClick={aoAvancarSenha}>
          Próxima Senha
        </button>
        <button className="action-button" type="button" onClick={aoRegistrarAtendimento}>
          Registrar Atendimento
        </button>
      </div>
      {// COMPLETAR: componente do total
      }
    </section>
  );
}
