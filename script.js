const table = document.getElementById("table");

elements.forEach(el => {

  const div = document.createElement("div");

  div.className = `element ${el.category}`;

  div.innerHTML = `
    <div class="number">${el.number}</div>

    <div class="symbol">${el.symbol}</div>

    <div class="name">${el.name}</div>
  `;

  div.addEventListener("click", () => {

    document
      .getElementById("modal")
      .classList.remove("hidden");

    document
      .getElementById("element-name")
      .innerText =
        `${el.name} (${el.symbol})`;

    document
      .getElementById("element-info")
      .innerHTML = `

      <p><strong>Número Atômico:</strong> ${el.number}</p>

      <p><strong>Massa Atômica:</strong> ${el.atomicMass}</p>

      <p><strong>Elétrons:</strong> ${el.electrons}</p>

      <p><strong>Prótons:</strong> ${el.protons}</p>

      <p><strong>Nêutrons:</strong> ${el.neutrons}</p>

      <p><strong>Configuração:</strong> ${el.configuration}</p>

      <p><strong>Estado:

      <p><strong>Estado:</strong> ${el.state}</p>

      <p><strong>Descoberta:</strong> ${el.discovered}</p>

      <p><strong>Usos:</strong> ${el.uses}</p>

      <p><strong>Exemplos:</strong> ${el.examples}</p>

      <p><strong>Curiosidade:</strong> ${el.curiosity}</p>
    `;
  });

  table.appendChild(div);
});

document
  .getElementById("close")
  .onclick = () => {

  document
    .getElementById("modal")
    .classList.add("hidden");
};