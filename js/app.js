let clasificaciones = [ 'Ana', 'Oswaldo', 'Raúl', 'Celia', 'María', 'Antonio' ];

let celia = clasificaciones.splice(3, 1) [0];
clasificaciones.splice(2, 0, celia);

let antonio = clasificaciones.pop(5, 1);

let roberto ="Roberto";
let amaya = "Amaya";

clasificaciones.splice(1, 0, roberto);
clasificaciones.splice(2, 0, amaya);

let marta = clasificaciones.unshift("Marta");

console.log(clasificaciones);


const RESPONDA = document.getElementById("responda").value;
function concursar() {  
    const RESPONDA = document.getElementById("responda");  
    RESPONDA.innerHTML = clasificaciones.join(", ");
}


