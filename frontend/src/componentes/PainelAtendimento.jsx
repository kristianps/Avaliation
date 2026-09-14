export function PainelAtendimento({ senhaAtual, totalAtendimentos, ultimaChamada }) {
  // DECISAO SUA: a senha atual foi reforcada com cor contrastante para reduzir erros de leitura em ambiente rapido.
  return (
    <section className="panel focus-panel">
      <div className="panel-header">
        <span className="panel-tag">Atendimento</span>
        <h2>Senha Atual</h2>
      </div>
      <div className="current-token">{senhaAtual}</div>
      <div className="mini-stats">
        <div>
          <span className="label">Atendimentos</span>
          <strong>{totalAtendimentos}</strong>
        </div>
        <div>
          <span className="label">Última chamada</span>
          <strong>{ultimaChamada}</strong>
        </div>
      </div>
    </section>
  );
}
