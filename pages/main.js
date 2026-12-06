const address = "../data/tetelek.json";

    async function load() {
      const response = await fetch(address);
      const list = await response.json();
      const tbody = document.getElementById("rows");

      for (let i = 0; i < list.length; i++) {
        const row = document.createElement("tr");

        const megnevezesCell = document.createElement("td");
        megnevezesCell.textContent = list[i].megnevezes;
        row.appendChild(megnevezesCell);

        const osszegCell = document.createElement("td");
        osszegCell.textContent = list[i].osszeg + " Ft";
        row.appendChild(osszegCell);

        const datumCell = document.createElement("td");
        datumCell.textContent = list[i].datum;
        row.appendChild(datumCell);

        const katidCell = document.createElement("td");
        katidCell.textContent = list[i].kategoria_id;
        row.appendChild(katidCell);

        tbody.appendChild(row);
      }
    }

    load();