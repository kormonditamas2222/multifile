import {kockadobas} from "./dobokocka.js"
import { randomNev, randomStat } from "./karakter.js";

function init() {
  document.getElementById("dobas").addEventListener("click", () => {
    document.getElementById("eredmeny").textContent = kockadobas(1,6);
  })
  document.getElementById("karakter_gen").addEventListener("click", () => {
    document.getElementById("nev").textContent = "Név::" + randomNev();
    document.getElementById("atk").textContent = "ATK:" + randomStat();
    document.getElementById("def").textContent = "DEF:" + randomStat();
    document.getElementById("agi").textContent = "AGI:" + randomStat();
  })
}

document.addEventListener("DOMContentLoaded", init);