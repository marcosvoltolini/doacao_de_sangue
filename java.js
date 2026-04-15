const form = document.getElementById("formDoa");

form.addEventListener("submit", function(e)){
    e.preventDefault();

    const nome = document.getElementById("nome").value;

    const idade = document.getElementById("idade").value;

    const email = document.getElementById("email").value;

    const peso = document.getElementById("peso").value;

    const telefone = document.getElementById("telefone").value;

    const cidade = document.getElementById("cidade").value;

    const estado = document.getElementById("estado").value;

    const sangue = document.getElementById("sangue").value;
}