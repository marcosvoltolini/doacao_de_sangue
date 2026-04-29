const form = document.getElementById("formDoa");

form.addEventListener("submit", function(e){
    e.preventDefault();

    const nome = document.getElementById("nome").value;

    const idade = document.getElementById("idade").value;

    const email = document.getElementById("email").value;

    const peso = document.getElementById("peso").value;

    const telefone = document.getElementById("telefone").value;

    const cidade = document.getElementById("cidade").value;

    const estado = document.getElementById("estado").value;

    let sangue = document.getElementById("sangue").value;

    if (nome.length < 3) return alert("Nome inválido!");
    if (telefone.length < 10) return alert("telefone inválido!");
    if (!email.includes("@")) return alert("Email inválido!");
    if (peso < 50) return alert("Peso muito abaixo!");
    if (idade <= 16) return alert("Idade minima 16 anos!");
    if (!cidade) return alert("Informe a cidade!");
    if (!estado) return alert("Informe o estado!");
    if (!sangue) return alert("Selecione um tipo sanguineo!");

    let informações =[{
        nome,
        email,
        idade,
        peso,
        telefone,
        cidade,
        estado,
        tipoSanguineo: sangue
    }];

    alert("Formulário Enviado!");
    alert(JSON.stringify(informações,null,  ));
});