export function ListaSenhas({ filaSenhas, filaExpandida, aoAlternarFila, quantidadeSenhas }) {
  // DECISAO SUA: a fila foi apresentada em blocos curtos para reduzir a carga visual e manter foco na senha atual.
  // COMPLETAR: map
  const itensVisiveis = filaExpandida ? filaSenhas : filaSenhas.slice(Math.max(0, filaSenhas.length - 5));
  const ocultos = Math.max(0, filaSenhas.length - 5);

  return (
    <section className="panel queue-panel">
      <div className="panel-header">
        <span className="panel-tag">Fluxo</span>
        <h2>Senhas Já Chamadas</h2>
      </div>
      <ul className="token-list" aria-live="polite">
        {itensVisiveis.map((senha) => (
          <li key={senha}>{senha}</li>
        ))}
      </ul>
      {quantidadeSenhas > 5 && (
        <button
          className="show-more-button"
          type="button"
          aria-controls="queueList"
          aria-expanded={filaExpandida}
          onClick={aoAlternarFila}
        >
          {filaExpandida ? 'Mostrar menos' : `Ver mais (${ocultos} anteriores)`}
        </button>
      )}
    </section>
  );
}
