
let startday = 0; // 0 es lunes, 1 es martes. 2 es miercoles
let services = ["reiki", "accompaniment", "integrated"];

let hours = [[14, 15.5, 17, 18.5, 20], [14, 15.5, 17, 18.5, 20], [14, 16, 18, 20]];
// let hours = [14, 15.5, 17, 18.5, 20];
// let hours = [14, 16, 18, 20];

let tempday = [3, 2, 1];
let startdate = 1776643200000; // 16/02/2026 00:00

// console.log(new Date(1776643200000).toUTCString());
// 'Mon, 20 Apr 2026 00:00:00 GMT'

/*  
           **************************

     Próxima fecha de ejecución: 22/05/2026
     Fecha Límite: 22/06/2026

           ************************** 
*/
    

let date = startdate;
let dayinepoch = 86400000; // 24 horas exactas en milisegundos
let hourinepoch = 3600000; // 1 hora en milisegundos

/*

 Lu/Ju  Ma/Vi  Mi/Sa
   0      1      2
   3      2      1  -----> Ultima semana antes del domingo

*/

for (let k=1; k<=3; k++) {
    date = startdate + (startday * dayinepoch);

    for (let j=1; j<=3; j++) {
        for (let i=1; i<=3; i++) {

            hours[startday].forEach(function(hour, index){
                cargarTurno(date + (hourinepoch * hour + (hourinepoch*3)));
            });
            date = date + (dayinepoch * 3);

            hours[startday].forEach(function(hour, index){
                cargarTurno(date + (hourinepoch * hour + (hourinepoch*3)));
            });

            if (i != tempday[startday]) {
                date = date + (dayinepoch * 5);
            } else {
                date = date + (dayinepoch * 2);
            }
        }
        
    }

    startday += 1;
}


function cargarTurno(date) {
    let path = "turnos/";
    let formattedDate = formatEpoch(date);
    let pathDate = formattedDate.date + "_" + formattedDate.time.replace(":", "");

    path += services[startday] + "/" + pathDate;

    set(ref(db, path), {
        estado: "disponible",
        fecha: formattedDate.date,
        hora: formattedDate.time,
        idc: 0,
        timestamp: date
    });

    let tempObject = {
        path: path,
        estado: "disponible",
        fecha: formattedDate.date,
        hora: formattedDate.time,
        idc: 0,
        timestamp: date
    }
    console.log("- - - - - - - - - - - -");
    console.log(tempObject);
}


function formatEpoch(epochMillis) {
    const date = new Date(epochMillis);

    // Fecha en formato AAAA-MM-DD
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0'); // Los meses van de 0 a 11
    const day = String(date.getDate()).padStart(2, '0');
    const formattedDate = `${year}-${month}-${day}`;

    // Hora en formato hh:mm
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    const formattedTime = `${hours}:${minutes}`;

    return { date: formattedDate, time: formattedTime };
}