 function crearTabla(filas = 10, columnas = 4, color = "black") {
    
        const tabla = document.createElement("table");

       
        tabla.style.width = "100%";
        tabla.style.borderCollapse = "collapse";
        tabla.style.border = `3px solid ${color}`;

       
        for (let i = 0; i < filas; i++) {
            const tr = document.createElement("tr");

            for (let j = 0; j < columnas; j++) {
                const td = document.createElement("td");
                td.style.border = `1px solid ${color}`;
                td.style.height = "20px"; 
                tr.appendChild(td);
            }
            tabla.appendChild(tr);
        }

        
        document.body.appendChild(tabla);
    }

   
    crearTabla();
