async function carregarDados() {
  const res = await fetch('http://localhost:3000/api/dados');
  const dados = await res.json();

  const cabecalho = document.getElementById('cabecalho');
  const corpo = document.getElementById('corpo');

  if (!dados.length) {
    corpo.innerHTML = '<tr><td colspan="100%">Sem registros</td></tr>';
    return;
  }

  Object.keys(dados[0]).forEach((col) => {
    const th = document.createElement('th');
    th.textContent = col;
    cabecalho.appendChild(th);
  });

  dados.forEach((item) => {
    const tr = document.createElement('tr');
    Object.values(item).forEach((val) => {
      const td = document.createElement('td');
      td.textContent = val;
      tr.appendChild(td);
    });
    corpo.appendChild(tr);
  });
}

window.addEventListener('DOMContentLoaded', carregarDados);
