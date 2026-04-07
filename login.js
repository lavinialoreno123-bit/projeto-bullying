function cadastrar() {
  const email = document.getElementById("email").value;
  const senha = document.getElementById("senha").value;

  localStorage.setItem("usuario", JSON.stringify({ email, senha }));

  alert("Aluno cadastrado!");
}

function entrar() {
  const tipo = document.querySelector('input[name="tipo"]:checked').value;
  const email = document.getElementById("email").value;
  const senha = document.getElementById("senha").value;
  const chave = document.getElementById("chave").value;

  if (tipo === "admin") {
    if (chave !== "405012") {
      alert("Chave incorreta!");
      return;
    }

    document.getElementById("login").style.display = "none";
    document.getElementById("painel").style.display = "flex";
    return;
  }

  const usuario = JSON.parse(localStorage.getItem("usuario"));

  if (!usuario || usuario.email !== email || usuario.senha !== senha) {
    alert("Aluno não encontrado!");
    return;
  }

  document.getElementById("login").style.display = "none";
  document.getElementById("aluno").style.display = "flex";
}

function sair() {
  location.reload();
}