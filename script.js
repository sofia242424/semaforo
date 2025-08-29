    let estado = 0; 
    // 0 = rojo, 1 = amarillo, 2 = verde

    function cambiarLuz() {
      const luz = document.getElementById("luz");
      const mensaje = document.getElementById("mensaje");

      // quitar clases anteriores
      luz.classList.remove("rojo", "amarillo", "verde");

      if (estado === 0) {
        luz.classList.add("amarillo");
        mensaje.textContent = "Precaución";
        estado = 1;
      } else if (estado === 1) {
        luz.classList.add("verde");
        mensaje.textContent = "Avanza";
        estado = 2;
      } else {
        luz.classList.add("rojo");
        mensaje.textContent = "Alto";
        estado = 0;
      }
    }
  
