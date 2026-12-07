   const address = "../data/kategoria.json"; 

    async function load() {
      
      const response = await fetch(address);
      const list = await response.json();
      const tbody = document.getElementById("rows");

      for (let i = 0; i < list.length; i++) {
        const row = document.createElement("tr");

        
        const cell1 = document.createElement("td");
        cell1.textContent = list[i].nev;
        row.appendChild(cell1);

        const cell2 = document.createElement("td");
        cell2.textContent = list[i].tipus;
        row.appendChild(cell2);

        const cell3 = document.createElement("td");
        cell3.textContent = list[i].havi_keret + " Ft";
        row.appendChild(cell3);

        tbody.appendChild(row);
      }
    }

    load();