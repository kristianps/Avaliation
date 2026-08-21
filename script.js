var state = {
  currentToken: "A-010",
  calledQueue: ["A-005", "A-006", "A-007", "A-008", "A-009"],
  attendanceCount: 18,
  nextNumber: 11,
  notifications: [
    "Coordenadora: material de curativo em estoque.",
    "Enfermeira: paciente do setor 2 em observação.",
    "Recepção: atendimento prioritário agendado."
  ],
  calls: [
    { name: "Maria Souza", setor: "Recepção", horario: "08:42" },
    { name: "Dr. Almeida", setor: "Clínica", horario: "08:47" },
    { name: "Setor de Vacinas", setor: "Administração", horario: "08:53" }
  ],
  callIndex: 0
};

function formatClock(date) {
  var hours = String(date.getHours()).padStart(2, "0");
  var minutes = String(date.getMinutes()).padStart(2, "0");
  var seconds = String(date.getSeconds()).padStart(2, "0");
  return hours + ":" + minutes + ":" + seconds;
}

function formatToken(number) {
  return "A-" + String(number).padStart(3, "0");
}

function renderCurrentToken() {
  var tokenElement = document.getElementById("currentToken");
  var lastCalledElement = document.getElementById("lastCalled");
  tokenElement.textContent = state.currentToken;
  if (state.calledQueue.length > 0) {
    lastCalledElement.textContent = state.calledQueue[state.calledQueue.length - 1];
  } else {
    lastCalledElement.textContent = state.currentToken;
  }
}

function renderQueue() {
  var queueList = document.getElementById("queueList");
  queueList.textContent = "";

  for (var i = 0; i < state.calledQueue.length; i = i + 1) {
    var item = document.createElement("li");
    item.textContent = state.calledQueue[i];
    queueList.appendChild(item);
  }
}

function renderAttendanceCount() {
  var countElement = document.getElementById("attendanceCount");
  var totalElement = document.getElementById("totalAttendances");
  countElement.textContent = String(state.attendanceCount);
  totalElement.textContent = String(state.attendanceCount);
}

function renderNotifications() {
  var notificationList = document.getElementById("notificationList");
  notificationList.textContent = "";

  for (var i = 0; i < state.notifications.length; i = i + 1) {
    var item = document.createElement("li");
    item.textContent = state.notifications[i];
    notificationList.appendChild(item);
  }
}

function renderCallCard() {
  var callObject = state.calls[state.callIndex];
  var nameElement = document.getElementById("callName");
  var sectorElement = document.getElementById("callSector");
  var timeElement = document.getElementById("callTime");

  nameElement.textContent = callObject.name;
  sectorElement.textContent = callObject.setor;
  timeElement.textContent = callObject.horario;
}

function updateClock() {
  var clockElement = document.getElementById("turnClock");
  var date = new Date();
  clockElement.textContent = formatClock(date);
}

function triggerNextToken() {
  var generatedToken = formatToken(state.nextNumber);
  state.calledQueue.push(generatedToken);
  state.currentToken = generatedToken;
  state.nextNumber = state.nextNumber + 1;
  renderCurrentToken();
  renderQueue();
}

function registerAttendance() {
  state.attendanceCount = state.attendanceCount + 1;
  renderAttendanceCount();
}

function addNotification() {
  var messages = [
    "Equipe: material de curativo solicitado na sala de vacinação.",
    "Coordenadora: paciente prioritário precisa ser chamado pela triagem.",
    "Laboratório: resultado da coleta disponível para retirada.",
    "Recepção: acompanhante aguardando retorno de atendimento.",
    "Enfermagem: cadeira de apoio precisa ser rearrumada."
  ];

  var item = messages[Math.floor(Math.random() * messages.length)];
  state.notifications.push(item);
  renderNotifications();
}

function nextCall() {
  state.callIndex = state.callIndex + 1;
  if (state.callIndex >= state.calls.length) {
    state.callIndex = 0;
  }
  renderCallCard();
}

var nextTokenButton = document.getElementById("nextTokenBtn");
nextTokenButton.addEventListener("click", triggerNextToken);

var attendanceButton = document.getElementById("attendanceBtn");
attendanceButton.addEventListener("click", registerAttendance);

var notifyButton = document.getElementById("notifyBtn");
notifyButton.addEventListener("click", addNotification);

var callButton = document.getElementById("callBtn");
callButton.addEventListener("click", nextCall);

updateClock();
setInterval(updateClock, 1000);
renderCurrentToken();
renderQueue();
renderAttendanceCount();
renderNotifications();
renderCallCard();
