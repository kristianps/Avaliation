export function Cabecalho({ tempoTurno }) {
  // DECISAO SUA: o topo foi mantido em destaque para dar leitura rapida de turno e nome da operacao.
  return (
    <header className="topbar">
      <div>
        <p className="eyebrow">Sistema de apoio ao atendimento</p>
        <h1>AssistCam Saúde</h1>
      </div>
      <div className="turn-time-panel">
        <span className="label">Turno</span>
        <strong>{tempoTurno}</strong>
      </div>
    </header>
  );
}
