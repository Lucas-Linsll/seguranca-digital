const completionButton = document.querySelector("[data-complete-course]");
const completionStatus = document.querySelector("[data-course-status]");
const completionKey = "sinal-seguro-courses";
const courseId = completionButton.dataset.completeCourse;

function readCompletedCourses() {
  try {
    const saved = JSON.parse(localStorage.getItem(completionKey) || "[]");
    if (Array.isArray(saved)) return saved;
    console.error(`O progresso salvo em "${completionKey}" não tem o formato esperado.`);
  } catch (error) {
    console.error(`Não foi possível carregar "${completionKey}" do armazenamento local.`, error);
  }
  return [];
}

function showCompletedState() {
  completionButton.textContent = "Trilha concluída ✓";
  completionButton.setAttribute("aria-pressed", "true");
  completionStatus.textContent = "Conclusão salva neste dispositivo.";
}

if (readCompletedCourses().includes(courseId)) showCompletedState();

completionButton.addEventListener("click", () => {
  const completedCourses = readCompletedCourses();
  if (!completedCourses.includes(courseId)) completedCourses.push(courseId);

  try {
    localStorage.setItem(completionKey, JSON.stringify(completedCourses));
    showCompletedState();
  } catch (error) {
    console.error(`Não foi possível salvar "${completionKey}" no armazenamento local.`, error);
    completionStatus.textContent = "Não foi possível salvar o progresso neste dispositivo.";
  }
});
