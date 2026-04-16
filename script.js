const input = document.getElementById("tarefaInput");
const botao = document.getElementById("adicionarBtn");
const lista = document.getElementById("listaTarefas");

botao.addEventListener("click", function () {

    let texto = input.value;

    if (texto === "") {
        alert("Digite uma tarefa!");
        return;
    }

    let li = document.createElement("li");
    li.textContent = texto;

    // marcar como concluída ao clicar
    li.addEventListener("click", function () {
        li.classList.toggle("concluida");
    });

    lista.appendChild(li);

    input.value = "";
});
