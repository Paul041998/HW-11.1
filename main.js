function pifagorTable(size) {
  const table = document.createElement("table");
  const headRow = document.createElement("tr");
  headRow.appendChild(document.createElement("th"));

  for (let i = 1; i <= size; i++) {
    const th = document.createElement("th");
    th.textContent = i;
    headRow.appendChild(th);
  }
  table.appendChild(headRow);

  for (let i = 1; i <= size; i++) {
    const row = document.createElement("tr");
    const th = document.createElement("th");
    th.textContent = i;
    row.appendChild(th);

    for (let j = 1; j <= size; j++) {
      const td = document.createElement("td");
      td.textContent = i * j;
      row.appendChild(td);
    }
    table.appendChild(row);
  }
  document.getElementById("pifagor-table").appendChild(table);
}
pifagorTable(10);
