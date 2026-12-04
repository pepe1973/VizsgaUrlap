let urlap = document.querySelector("#urlap-kontener");
import kerdesek from "./kerdesek.mjs";
import { tombKever } from "./fuggvenyek.mjs";

tombKever(kerdesek);
let eredmeny = 0;
let szamlaloK = 0;
let osszes = kerdesek.length;

function betolt(szamlalo) {
  let tartalom = ``;
  const joValaszJSON = JSON.stringify(kerdesek[szamlalo].joValasz)
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll("'", "&#39;");

  tartalom += `<h3>${osszes}/${szamlalo + 1}. ${kerdesek[szamlalo].kerdes}</h3>`;
  tartalom += '<div id="valaszok-kontener">';
  tombKever(kerdesek[szamlalo].valaszok);
  for (let j = 0; j < kerdesek[szamlalo].valaszok.length; j++) {
    tartalom += `<div class="valasz-kontener">`;
    tartalom += `<input type="radio" id="kerdes_${szamlalo}_${j}" name="kerdes_${szamlalo}" value="${kerdesek[szamlalo].valaszok[j]}" />`;
    tartalom += `<label for="kerdes_${szamlalo}_${j}">${kerdesek[szamlalo].valaszok[j]}</label>`;
    tartalom += "</div>";
  }
  tartalom += `<div><button onclick='elkuld("kerdes_${szamlalo}", ${joValaszJSON}, ${szamlalo})'>Válasz</button>`;
  tartalom += "<div id='valasz-kontener'></div>";
  tartalom += "</div>";
  tartalom += "</div>";

  urlap.innerHTML = tartalom;
}

globalThis.elkuld = elkuld;

function elkuld(szoveg, joValasz, i) {
  let lehetosegek = document.getElementsByName(szoveg);
  let valasz = "";

  Array.from(lehetosegek).forEach((elem) => {
    console.log(elem);

    if (elem.checked) valasz = elem.value;
  });
  if (valasz === "") {
    window.alert("Kötelező Választani");
    return;
  }

  let valaszKontener = document.querySelector("#valasz-kontener");
  let kiir = `<div id="eredmeny-kontener"><h4>A válaszod: ${valasz}</h4>`;
  kiir += `<h4>A jó válasz: ${joValasz}</h4>`;

  if (valasz === joValasz) {
    eredmeny++;
    kiir += "<p>Talált!</p>";
  } else {
    kiir += "<p>Nem Talált!</p>";
  }

  let elertEredmeny = (eredmeny / (i + 1)) * 100;
  let erdemjegy = 1;

  if (elertEredmeny < 40) erdemjegy = 1;
  else if (elertEredmeny >= 40 && elertEredmeny <= 55) erdemjegy = 2;
  else if (elertEredmeny > 55 && elertEredmeny <= 70) erdemjegy = 3;
  else if (elertEredmeny > 71 && elertEredmeny <= 85) erdemjegy = 4;
  else if (elertEredmeny > 85 && elertEredmeny <= 100) erdemjegy = 5;

  kiir += `<p>Eredmény: ${eredmeny} / ${i + 1} azaz ${elertEredmeny.toFixed(0)}%, érdemjegy: <span id="jegy">${erdemjegy}</span></p>`;
  if (i !== osszes - 1) {
    kiir += `<button onclick='kovetkezoHiv(${i + 1})'>Következő kérdés</button>`;
  }
  kiir += "</div>";

  valaszKontener.innerHTML = kiir;
}

betolt(szamlaloK);

function kovetkezoHiv(index) {
  betolt(index);
}

globalThis.kovetkezoHiv = kovetkezoHiv;
