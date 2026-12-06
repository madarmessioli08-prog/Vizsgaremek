
const address = "../data/tranzakcio.json";

async function load() {
    const response = await fetch(address);
    const list = await response.json();
    const tbody = document.getElementById("rows");

    for (let i = 0; i < list.length; i++) {
        const row = document.createElement("tr");

        const idCell = document.createElement("td");
        idCell.textContent = list[i].id;
        row.appendChild(idCell);

        const nevCell = document.createElement("td");
        nevCell.textContent = list[i].nev;
        row.appendChild(nevCell);

        const osszegCell = document.createElement("td");
        osszegCell.textContent = list[i].osszeg + " Ft";
        row.appendChild(osszegCell);

        const tipusCell = document.createElement("td");
        tipusCell.textContent = list[i].tipus;
        row.appendChild(tipusCell);

        const kategoriaCell = document.createElement("td");
        kategoriaCell.textContent = list[i].kategoria;
        row.appendChild(kategoriaCell);

        const datumCell = document.createElement("td");
        datumCell.textContent = list[i].datum;
        row.appendChild(datumCell);

        tbody.appendChild(row);
    }
}

load();
