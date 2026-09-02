export function ListaNotificacoes({ mensagens, aoNovaMensagem }) {
  return (
    <section className="panel notifications-panel">
      <div className="panel-header">
        <span className="panel-tag">Equipe</span>
        <h2>Notificações</h2>
      </div>
      <ul className="info-list">
        {mensagens.map((mensagem, indice) => (
          <li key={`${mensagem}-${indice}`}>{mensagem}</li>
        ))}
      </ul>
      <button className="action-button secondary" type="button" onClick={aoNovaMensagem}>
        Nova Mensagem
      </button>
    </section>
  );
}
