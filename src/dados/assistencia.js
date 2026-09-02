export const dadosAtendimento = {
  senhaAtual: 'A-010',
  filaChamada: ['A-005', 'A-006', 'A-007', 'A-008', 'A-009'],
  totalAtendimentos: 18,
  numeroProximo: 11,
  notificacoes: [
    'Coordenadora: material de curativo em estoque.',
    'Enfermeira: paciente do setor 2 em observação.',
    'Recepção: atendimento prioritário agendado.'
  ],
  ligacoes: [
    { nome: 'Maria Souza', setor: 'Recepção', horario: '08:42' },
    { nome: 'Dr. Almeida', setor: 'Clínica', horario: '08:47' },
    { nome: 'Setor de Vacinas', setor: 'Administração', horario: '08:53' }
  ],
  indiceLigacao: 0
};

export const mensagensAdicionais = [
  'Equipe: material de curativo solicitado na sala de vacinação.',
  'Coordenadora: paciente prioritário precisa ser chamado pela triagem.',
  'Laboratório: resultado da coleta disponível para retirada.',
  'Recepção: acompanhante aguardando retorno de atendimento.',
  'Enfermagem: cadeira de apoio precisa ser rearrumada.'
];
