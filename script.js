let denuncias = JSON.parse(localStorage.getItem("denuncias")) || [];

function enviarDenuncia() {
  const nova = {
    nome: document.getElementById("nome").value,
    tipo: document.getElementById("tipoDenuncia").value,
    local: document.getElementById("local").value,
    descricao: document.getElementById("descricao").value,
    data: new Date().toLocaleString()
  };

  denuncias.push(nova);
  localStorage.setItem("denuncias", JSON.stringify(denuncias));

  alert("Denúncia enviada!");
}

function abrirDenuncias() {
  document.getElementById("painel").style.display = "none";
  document.getElementById("telaDenuncias").style.display = "block";
  carregarDenuncias();
}

function carregarDenuncias() {
  const lista = document.getElementById("listaDenuncias");
  lista.innerHTML = "";

  denuncias.forEach((d, i) => {
    lista.innerHTML += `
      <div class="denuncia">
        <strong>${d.nome}</strong><br>
        Tipo: ${d.tipo}<br>
        Local: ${d.local}<br>
        ${d.descricao}<br>
        <small>${d.data}</small><br><br>
        <button onclick="excluir(${i})">Excluir</button>
      </div>
    `;
  });
}

function excluir(i) {
  denuncias.splice(i, 1);
  localStorage.setItem("denuncias", JSON.stringify(denuncias));
  carregarDenuncias();
}

function limparDenuncias() {
  denuncias = [];
  localStorage.removeItem("denuncias");
  carregarDenuncias();
}