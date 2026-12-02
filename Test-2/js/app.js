if("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("sw.js")
      .then(registration => {
        console.log("Sw registred");
      })
      .catch(error => {
        console.log("Sw registration failed: ", error);
      });
  });
}


function spocitej() {
  let sila = parseFloat(document.getElementById("Sila").value);
  let plocha = parseFloat(document.getElementById("Plocha").value);
  let tlak = parseFloat(document.getElementById("Tlak").value);
  let vysledek;

  console.log(sila+ " " + plocha + " " + tlak)

  if (isNaN(sila) && isNaN(plocha) && isNaN(tlak)){
    document.getElementById("Error").innerText = "Nelze spočítat";
    console.log("Zadna zadana")
  }
  else if (!isNaN(sila) && !isNaN(plocha) && !isNaN(tlak)){
    document.getElementById("Error").innerText = "Nelze spočítat";
    console.log("Vsechny zadany")
  }
  else if (!isNaN(sila) && !isNaN(plocha) && isNaN(tlak)) {
    if (plocha === 0) {
      document.getElementById("Error").innerText = "Nelze dělit nulou";
    } else {
      vysledek = sila / plocha;
      document.getElementById("Error").innerText = "";
      document.getElementById("Tlak").value = vysledek;
    }
  }
  else if (isNaN(sila) && !isNaN(plocha) && !isNaN(tlak)) {
    vysledek = tlak * plocha;
    document.getElementById("Error").innerText = "";
    document.getElementById("Sila").value = vysledek;
  }
  else if (!isNaN(sila) && isNaN(plocha) && !isNaN(tlak)) {
    if (sila === 0) {
      document.getElementById("Error").innerText = "Nelze dělit nulou";
    } else {
      vysledek = tlak / sila;
      document.getElementById("Error").innerText = "";
      document.getElementById("Plocha").value = vysledek;
    }
  }
}
