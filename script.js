const courseContent = {
  senhas: {
    kicker: "TRILHA 01 · 05 MIN",
    title: "Senhas que trabalham por você",
    intro: "Uma boa senha funciona como a chave da sua casa: precisa ser difícil de adivinhar e não deve ser compartilhada.",
    tips: [
      "Use uma senha diferente para cada conta importante. Assim, um vazamento não abre outras portas.",
      "Prefira frases longas e únicas. Misturar palavras que não têm relação pode ajudar.",
      "Um gerenciador de senhas confiável pode criar e guardar senhas complexas por você.",
      "Ative a verificação em duas etapas sempre que estiver disponível."
    ]
  },
  golpes: {
    kicker: "TRILHA 02 · 07 MIN",
    title: "Golpes e mensagens suspeitas",
    intro: "Fraudes digitais tentam fazer você agir sem pensar. Pausar por alguns segundos já pode evitar muita dor de cabeça.",
    tips: [
      "Desconfie de mensagens com urgência, ameaças ou ofertas boas demais para ser verdade.",
      "Confira o remetente e o endereço do site. Um nome conhecido não garante que a mensagem seja legítima.",
      "Não abra anexos nem clique em links inesperados. Acesse o site oficial pelo endereço que você já conhece.",
      "Nunca informe senha, código de verificação ou dados bancários por mensagem."
    ]
  },
  privacidade: {
    kicker: "TRILHA 03 · 06 MIN",
    title: "Sua privacidade, suas escolhas",
    intro: "Você decide o que compartilhar. Alguns ajustes simples ajudam a manter seus dados mais próximos de você.",
    tips: [
      "Revise quem pode ver suas publicações, fotos e informações de perfil.",
      "Antes de instalar um aplicativo, confira se as permissões solicitadas fazem sentido para a função dele.",
      "Compartilhe localização apenas com aplicativos e pessoas em quem confia.",
      "Use senhas fortes e a verificação em duas etapas para proteger suas contas."
    ]
  },
  wifi: {
    kicker: "TRILHA 04 · 04 MIN",
    title: "Wi-Fi público sem preocupação",
    intro: "Redes abertas são convenientes, mas pedem atenção extra — principalmente quando você acessa informações importantes.",
    tips: [
      "Confirme com o estabelecimento o nome correto da rede antes de se conectar.",
      "Evite acessar serviços bancários ou enviar informações sensíveis em redes públicas.",
      "Prefira sites com conexão HTTPS e mantenha o compartilhamento de arquivos desativado.",
      "Quando possível, use os dados móveis para tarefas que envolvem contas e informações pessoais."
    ]
  }
};

const quizQuestions = [
  {
    question: "Você recebe um SMS dizendo que sua encomenda está retida. Há um link para pagar uma taxa pequena. O que faz?",
    options: [
      "Clico logo — pode ser que a encomenda volte para o remetente.",
      "Confiro o pedido no site ou aplicativo oficial da transportadora.",
      "Respondo ao SMS pedindo mais informações."
    ],
    answer: 1,
    explanation: "Isso! Use sempre os canais oficiais. Mensagens inesperadas com links e cobranças são um sinal para parar e conferir."
  },
  {
    question: "Um colega pede por mensagem o código que acabou de chegar no seu celular. Como você reage?",
    options: [
      "Envio — conheço essa pessoa.",
      "Pergunto por que precisa e envio se parecer urgente.",
      "Não compartilho o código e confirmo o pedido por outro canal."
    ],
    answer: 2,
    explanation: "Boa! Códigos de verificação são pessoais. Até uma conta conhecida pode ter sido comprometida."
  },
  {
    question: "Uma loja online oferece um preço muito abaixo do normal e só aceita transferência imediata. Qual é o próximo passo?",
    options: [
      "Pesquiso a reputação da loja e verifico o endereço do site.",
      "Aproveito antes que a promoção acabe.",
      "Envio meus dados para confirmar se a oferta é real."
    ],
    answer: 0,
    explanation: "Exatamente. Pesquise a loja em fontes independentes, confira o endereço e desconfie de pressão para pagar imediatamente."
  }
];

const habitInputs = [...document.querySelectorAll("[data-habit]")];
const progressCount = document.querySelector("#progress-count");
const progressFill = document.querySelector("#progress-fill");
const progressTrack = document.querySelector(".progress-track");
const progressMessage = document.querySelector("#progress-message");
const toast = document.querySelector("#toast");
let toastTimeout;

function readSaved(key, fallback) {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch (error) {
    console.error(`Não foi possível carregar "${key}" do armazenamento local.`, error);
    return fallback;
  }
}

function saveProgress(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error(`Não foi possível salvar "${key}" no armazenamento local.`, error);
    showToast("Não foi possível salvar o progresso neste dispositivo.");
  }
}

function updateHabitProgress() {
  const completed = habitInputs.filter((input) => input.checked).length;
  progressCount.textContent = `${completed}/${habitInputs.length}`;
  progressFill.style.width = `${(completed / habitInputs.length) * 100}%`;
  progressTrack.setAttribute("aria-valuenow", String(completed));
  progressMessage.textContent = completed === habitInputs.length
    ? "Que ótimo: seus hábitos de segurança estão em dia!"
    : completed >= 3
      ? "Você está construindo ótimos hábitos. Continue assim!"
      : completed > 0
        ? "Bom começo! Cada hábito novo ajuda a proteger você."
        : "Todo hábito seguro começa com um primeiro passo.";
  saveProgress("sinal-seguro-habits", habitInputs.filter((input) => input.checked).map((input) => input.dataset.habit));
}

const savedHabits = readSaved("sinal-seguro-habits", []);
habitInputs.forEach((input) => {
  input.checked = savedHabits.includes(input.dataset.habit);
  input.addEventListener("change", updateHabitProgress);
});
updateHabitProgress();

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("is-visible");
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => toast.classList.remove("is-visible"), 2800);
}

const courseDialog = document.querySelector("#course-dialog");
let activeCourse;
const coursePaths = {
  senhas: "trilha01.html",
  golpes: "trilha02.html",
  privacidade: "trilha03.html",
  wifi: "trilha04.html"
};

document.querySelectorAll("[data-open-course]").forEach((button) => {
  button.addEventListener("click", () => {
    activeCourse = button.dataset.openCourse;
    const course = courseContent[activeCourse];
    document.querySelector("#full-course-link").href = coursePaths[activeCourse];
    document.querySelector("#course-kicker").textContent = course.kicker;
    document.querySelector("#course-title").textContent = course.title;
    document.querySelector("#course-intro").textContent = course.intro;
    const tipsList = document.querySelector("#course-tips");
    tipsList.replaceChildren(...course.tips.map((tip) => {
      const item = document.createElement("li");
      item.textContent = tip;
      return item;
    }));
    document.querySelector("#complete-course").textContent = isCourseComplete(activeCourse)
      ? "Concluída ✓"
      : "Marcar como concluída ✓";
    courseDialog.showModal();
  });
});

function isCourseComplete(courseId) {
  return readSaved("sinal-seguro-courses", []).includes(courseId);
}

document.querySelectorAll(".dialog-close").forEach((button) => {
  button.addEventListener("click", () => button.closest("dialog").close());
});

document.querySelector("#complete-course").addEventListener("click", () => {
  const completedCourses = readSaved("sinal-seguro-courses", []);
  if (!completedCourses.includes(activeCourse)) {
    completedCourses.push(activeCourse);
    saveProgress("sinal-seguro-courses", completedCourses);
  }
  const courseCard = document.querySelector(`[data-course="${activeCourse}"]`);
  courseCard.classList.add("is-complete");
  courseCard.querySelector(".course-status").textContent = "CONCLUÍDA";
  courseCard.querySelector(".course-link").innerHTML = 'Revisar trilha <span aria-hidden="true">↗</span>';
  courseDialog.close();
  showToast("Trilha concluída. Bom trabalho!");
});

readSaved("sinal-seguro-courses", []).forEach((courseId) => {
  const card = document.querySelector(`[data-course="${courseId}"]`);
  if (card) {
    card.classList.add("is-complete");
    card.querySelector(".course-status").textContent = "CONCLUÍDA";
    card.querySelector(".course-link").innerHTML = 'Revisar trilha <span aria-hidden="true">↗</span>';
  }
});

const quizDialog = document.querySelector("#quiz-dialog");
const quizContent = document.querySelector("#quiz-content");
const quizResult = document.querySelector("#quiz-result");
const quizOptions = document.querySelector("#quiz-options");
const quizNext = document.querySelector("#quiz-next");
let currentQuestion = 0;
let quizScore = 0;
let hasAnswered = false;

function renderQuestion() {
  const question = quizQuestions[currentQuestion];
  hasAnswered = false;
  document.querySelector("#quiz-progress").textContent = `DESAFIO · ${currentQuestion + 1}/${quizQuestions.length}`;
  document.querySelector("#quiz-progress-fill").style.width = `${((currentQuestion + 1) / quizQuestions.length) * 100}%`;
  document.querySelector("#quiz-question").textContent = question.question;
  document.querySelector("#quiz-feedback").textContent = "";
  quizNext.disabled = true;
  quizNext.innerHTML = currentQuestion === quizQuestions.length - 1
    ? 'Ver resultado <span aria-hidden="true">→</span>'
    : 'Próxima pergunta <span aria-hidden="true">→</span>';
  quizOptions.replaceChildren(...question.options.map((option, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = option;
    button.addEventListener("click", () => selectAnswer(index));
    return button;
  }));
}

function selectAnswer(selectedIndex) {
  if (hasAnswered) return;
  hasAnswered = true;
  const question = quizQuestions[currentQuestion];
  const options = [...quizOptions.children];
  options.forEach((option, index) => {
    option.disabled = true;
    if (index === question.answer) option.classList.add("is-correct");
    if (index === selectedIndex && index !== question.answer) option.classList.add("is-wrong");
  });
  if (selectedIndex === question.answer) quizScore += 1;
  document.querySelector("#quiz-feedback").textContent = question.explanation;
  quizNext.disabled = false;
}

function startQuiz() {
  currentQuestion = 0;
  quizScore = 0;
  quizContent.hidden = false;
  quizResult.hidden = true;
  renderQuestion();
  if (!quizDialog.open) quizDialog.showModal();
}

document.querySelector("#start-quiz").addEventListener("click", startQuiz);
quizNext.addEventListener("click", () => {
  if (!hasAnswered) return;
  currentQuestion += 1;
  if (currentQuestion < quizQuestions.length) {
    renderQuestion();
    return;
  }
  quizContent.hidden = true;
  quizResult.hidden = false;
  document.querySelector("#result-title").textContent = `${quizScore} de ${quizQuestions.length} acertos`;
  document.querySelector("#result-text").textContent = quizScore === quizQuestions.length
    ? "Radar afiado! Você reconhece bons sinais de segurança. Continue compartilhando esse cuidado."
    : quizScore >= 2
      ? "Bom trabalho! Com uma pausa para conferir, você já evita muitos riscos."
      : "Todo aprendizado começa em algum lugar. Explore as trilhas e tente de novo quando quiser.";
});
document.querySelector(".quiz-close").addEventListener("click", () => quizDialog.close());
document.querySelector("#restart-quiz").addEventListener("click", startQuiz);
