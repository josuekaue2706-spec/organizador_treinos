const STORAGE_KEY = "meuTreinoConcluidos_v1";
const caixas = [...document.querySelectorAll(".concluido")];

function lerEstado() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {}; }
  catch { return {}; }
}

function atualizar() {
  const estado = {};
  caixas.forEach((caixa) => {
    const dia = caixa.closest(".dia");
    const id = dia.dataset.dia;
    estado[id] = caixa.checked;
    dia.classList.toggle("feito", caixa.checked);
  });
  localStorage.setItem(STORAGE_KEY, JSON.stringify(estado));

  const total = caixas.length;
  const feitos = caixas.filter((caixa) => caixa.checked).length;
  const porcentagem = Math.round((feitos / total) * 100);
  document.getElementById("progresso-numero").textContent = porcentagem + "%";
  document.getElementById("progresso-descricao").textContent = `${feitos} de ${total} dias concluídos`;
  document.getElementById("barra-progresso").style.width = porcentagem + "%";
}

const estadoSalvo = lerEstado();
caixas.forEach((caixa) => {
  const id = caixa.closest(".dia").dataset.dia;
  caixa.checked = Boolean(estadoSalvo[id]);
  caixa.addEventListener("change", atualizar);
});

document.getElementById("resetar").addEventListener("click", () => {
  if (confirm("Quer desmarcar todos os dias e reiniciar seu progresso?")) {
    caixas.forEach((caixa) => caixa.checked = false);
    atualizar();
  }
});

atualizar();
