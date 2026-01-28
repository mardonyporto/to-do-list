const botao = document.getElementById("open-btn");
const div = document.getElementById("options");
let main = document.getElementById("cardsContainer");

let selectedLevel = "";
let selectedLevelColor = "#FF1500";

let contador = 0;

function dropdown() {
  document.getElementById("options").classList.toggle("open");
}

const btnOpen = document.getElementById("open-btn");
const options = document.querySelectorAll("#options .btn");

options.forEach((option) => {
  option.addEventListener("click", () => {
    selectedLevel = option.value;
    selectedLevelColor = option.dataset.color;

    btnOpen.innerHTML = `${option.textContent} <i class="btn-icon" data-feather="chevron-down"></i>`;
    btnOpen.style.color = selectedLevelColor;

    dropdown();
    feather.replace();
  });
});

const taskInput = document.getElementById("fieldTodo");
const tags = document.getElementById("inferiorbar");

taskInput.addEventListener("focus", () => {
  tags.style.display = "flex";
});

taskInput.addEventListener("blur", () => {
  if (taskInput.value.trim() === "") {
    tags.style.display = "none";
  }
});

const btn = document.getElementById("btnAdd");
const tagsInput = document.getElementById("tagsInput");

//função para criar aleatoriedade das cores das tags
function randomColor() {
  const colors = [
    "#22c55e", // green
    "#3b82f6", // blue
    "#f97316", // orange
    "#a855f7", // purple
    "#06b6d4", // cyan
    "#eab308", // yellow
    "#ef4444", // red
  ];

  return colors[Math.floor(Math.random() * colors.length)];
}

function addTarefa() {
  //pegar o valor digitado no input
  let valorInput = taskInput.value;
  let valorTags = tagsInput.value

    .split(",")
    .map((tag) => tag.trim())
    .filter((tag) => tag !== "")
    .map(
      (tag) =>
        `<span class="tag" style="background-color:${randomColor()}">#${tag}</span>`,
    )
    .join("");

  //Se não for vazio nem nulo nem indefinido;
  if (valorInput !== "" && valorInput !== null && valorInput !== undefined) {
    ++contador;

    let newItem = `<div id="${contador}" class="card">
          <div class="header">
            <div onclick="marcarTarefa(${contador})" class="icon-title">
              <i id="icone_${contador}" data-feather="circle"></i>
              <h1 id="cardTitle" class="card-title">${valorInput}</h1>
            </div>
            <div class="trash"><button class="btn-deletar" onclick="deletar(${contador})"><i data-feather="trash-2"></i></button></div>
          </div>

          <div class="card-tags-container">
            <div class="tags">${valorTags}
            </div>
          </div>

          <div class="card-difficult">
            <div class="line"></div>
            <div class="difficult" style="color: ${selectedLevelColor}">
              ${selectedLevel}
            </div>
          </div>
         
          </div>`;

    if (!selectedLevel) {
      alert("Selecione uma dificuldade antes de adicionar a tarefa.");
      return;
    }

    //Adicionar um novo item no main.
    main.innerHTML += newItem;

    //zerar os inputs
    taskInput.value = "";
    tagsInput.value = "";
    taskInput.focus();

    feather.replace();
  }
}

function deletar(id) {
  var tarefa = document.getElementById(id);
  tarefa.remove();
}

function marcarTarefa(id) {
  const item = document.getElementById(id);
  const icone = document.getElementById("icone_" + id);

  const isDisabled = item.classList.contains("disabled");

  // alterna a classe do css
  item.classList.toggle("disabled");

  icone.setAttribute("data-feather", isDisabled ? "circle" : "check-circle");
  icone.innerHTML = "";
  feather.replace();
}

taskInput.addEventListener("keyup", function (event) {
  if (event.keyCode === 13) {
    event.preventDefault();
    btn.click();
  }
});

tagsInput.addEventListener("keyup", function (event) {
  if (event.keyCode === 13) {
    event.preventDefault();
    btn.click();
  }
});
