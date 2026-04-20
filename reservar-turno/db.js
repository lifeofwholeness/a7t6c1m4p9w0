/* -------------------------------------------------------------- */

// Import the functions you need from the SDKs you need
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.9.0/firebase-app.js";
import { getDatabase, ref, set, get, child, query, orderByChild, startAt, endAt, update, runTransaction} from "https://www.gstatic.com/firebasejs/12.9.0/firebase-database.js";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyBfETp24EBtPG44xdfLh8_a4QUCvmZxoMI",
    authDomain: "ma-web-b100e.firebaseapp.com",
    databaseURL: "https://ma-web-b100e-default-rtdb.firebaseio.com",
    projectId: "ma-web-b100e",
    storageBucket: "ma-web-b100e.firebasestorage.app",
    messagingSenderId: "1087265096443",
    appId: "1:1087265096443:web:edcf62091248c7aa61a65e"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getDatabase(app);



/* -------------------------------------------------------------- */

const stepContainer = document.getElementById("stepcontainer");
const step1Container = document.getElementById("step1");
const step2Container = document.getElementById("step2");
const step3Container = document.getElementById("step3");
const step2aContainer = document.getElementById("step2a");
const step2bContainer = document.getElementById("step2b");
const buttonReservarEntrevista = document.getElementById("btnReservarEntrevista");
const buttonReservarTurno = document.getElementById("btnReservarTurno");
const step2BackButton = document.getElementById("s2BackButton");
const step3BackButton = document.getElementById("s3BackButton");
const step4BackButton = document.getElementById("s4BackButton");

const step2Title = document.getElementById("s2Title");
const step2whatSpace = document.getElementById("s2whatSpace");
const step2howSpace = document.getElementById("s2howSpace");
const step2whatSession = document.getElementById("s2whatSession");
const stepDateSessionText = document.getElementById("s2DateSessionText");

const step2NameLastname = document.getElementById("s2NameLastname");
const step2CountryCity = document.getElementById("s2CountryCity");
const step2Birthdate = document.getElementById("s2Birthdate");
const step2Email = document.getElementById("s2Email");
const step2inumber = document.getElementById("s2inumber");

const step2inumberInput = document.getElementById("finumber");

const btnNext_s2 = document.getElementById("btnNexts2");
const btnNext_s3 = document.getElementById("btnNexts3");

const formTag = document.getElementById("formTag");
const extraHeight = 216;



const formInterviewNames = {
    name: "entry.2070524670",
    lastname: "entry.238523702",
    birthdate: "entry.807890738",
    email: "entry.765893818",
    country: "entry.502091608",
    city: "entry.148101782",
    whatSpace: "entry.1833734087",
    howSpace: "entry.1705490195",
    latpickrdate: "entry.1396346977",
    ihour: "entry.1004826538",
    idc: "entry.1452315753"
}

const formReservarTurno = {
    email: "entry.9019708",
    inumber:"entry.960869663",
    typeSession:"entry.1567138334",
    latpickrdate:"entry.1266734581",
    ihour:"entry.1867511618",
    idc: "entry.1994958035"
}

const formAgendarSesion = {
    idc: "entry.969493718",
    name: "entry.173430321",
    lastname: "entry.2037384639",
    birthdate: "entry.1594557918",
    email: "entry.1698206143",
    country: "entry.1487547276",
    city: "entry.1056505289",
    whatSpace: "entry.500401560",
    howSpace: "entry.1775163352",
    typeSession: "entry.982938216",
    latpickrdate: "entry.2028381279", // flatpickrdate
    ihour: "entry.319911580",
    amount: "entry.1340768518"
}


// stepContainer.style.height = step1Container.clientHeight + 192 + "px";
setTimeout(() => { // esto es para que no se buguee al mostrar apenas se abre la página
    showStep(1);
}, 200);


window.scrollTo(0, 0);
// Le agregamos un listener para el evento 'click'

let formFetch = "";
//let typeform = 0;


/* ------------------------- STEP 1 ------------------------- */

const check1 = document.getElementById('check1');
const check2 = document.getElementById('check2');
const check3 = document.getElementById('check3');
const btnContinuar2Checks = document.getElementById('btnContinuar2Checks');

// Función que verifica si ambos están marcados
function validarCheckboxes() {
    if (check1.checked && check2.checked && check3.checked) {
        btnContinuar2Checks.disabled = false; // Habilitar
        btnContinuar2Checks.style.opacity = "1"; // Opcional: hacerlo más visible
        btnContinuar2Checks.style.cursor = "pointer";
    } else {
        btnContinuar2Checks.disabled = true; // Deshabilitar si quitan un check
        btnContinuar2Checks.style.opacity = "0.5";
        btnContinuar2Checks.style.cursor = "not-allowed";
    }
}

// Escuchar cambios en ambos
check1.addEventListener('change', validarCheckboxes);
check2.addEventListener('change', validarCheckboxes);
check3.addEventListener('change', validarCheckboxes);

btnContinuar2Checks.addEventListener("click", () => {
    formFetch = "https://docs.google.com/forms/d/e/1FAIpQLSeEaRhJR-UdVZEt_N9ui3qK42fdrBg9N0ZJdwPE-GN-o6Rxvg/formResponse"
    //typeform = 1;

    // step2Title.textContent = "Reservar Entrevista";
    step2whatSpace.style.display = "block";
    step2howSpace.style.display = "block";
    step2whatSession.style.display = "block";
    stepDateSessionText.textContent = "Elegí una fecha para la sesión";
    step2CountryCity.style.display = "flex";
    step2NameLastname.style.display = "flex";
    step2Birthdate.style.display = "block";
    step2inumber.style.display = "none";
    step2Email.style.marginLeft = "10%";
    step2inumberInput.removeAttribute("required");

    for (let entry in formAgendarSesion) {
        const element = document.getElementById("f" + entry);
        if (element) {
            element.name = formAgendarSesion[entry];
            // element.setAttribute("required", "");
        }
    }

    setMaxDate();
    showStep(2);
});

/*
buttonReservarTurno.addEventListener("click", () => {
    console.log("q");
    // Si presionó "Ya hice la entrevista"...
    formFetch = "https://docs.google.com/forms/d/e/1FAIpQLSeuVm02_tEoH1kywzb7UA4dphlaoBHLmh-50ItO956afct-QA/formResponse";
    typeform = 2;

    step2Title.textContent = "Reservar Turno";
    step2whatSpace.style.display = "none";
    step2howSpace.style.display = "none";
    step2whatSession.style.display = "block";
    stepDateSessionText.textContent = "Fecha del Turno";
    step2CountryCity.style.display = "none";
    step2NameLastname.style.display = "none";
    step2Birthdate.style.display = "none";    
    step2inumber.style.display = "block";
    step2Email.style.marginLeft = "0%";

    step2inumberInput.setAttribute("required", "");

    for (let entry in formInterviewNames) {
        const element = document.getElementById("f" + entry);
        if (element) {
            element.removeAttribute("required");
        }
    }

    for (let entry in formReservarTurno) {
        const element = document.getElementById("f" + entry);
        if (element) {
            element.name = formReservarTurno[entry];
            element.setAttribute("required", "");
        }
    }

    showStep(2);
});*/

step2BackButton.addEventListener("click", () => {
    //resetCalendar();
    //resetDateLine();
    //destroyHourBlocks();
    showStep(1);
    //flatpickrdateElement.disabled = true;
    //document.getElementById("fError").style.display = "none";
});

step3BackButton.addEventListener("click", () => {
    showStep(2);
}); 

step4BackButton.addEventListener("click", () => {
    showStep(3);
}); 

// ----------------- STEP 2 ---------------- //

const inputDate = document.getElementById('fbirthdate');

function setMaxDate() {
    // Valida la fecha
    const hoy = new Date();
    const hace18 = new Date(hoy.getFullYear() - 18, hoy.getMonth(), hoy.getDate());

    // Formatear a YYYY-MM-DD (el formato que entiende el atributo max)
    const fechaLimite = hace18.toISOString().split('T')[0];
    inputDate.setAttribute('max', fechaLimite);
}

inputDate.addEventListener('invalid', function (e) {
    const v = e.target.validity;

    // 1. Limpiamos el mensaje previo
    e.target.setCustomValidity("");

    // 2. Evaluamos el tipo de error
    if (v.valueMissing) {
        // Si el campo está vacío (porque es 'required')
        e.target.setCustomValidity("Por favor, ingresa tu fecha de nacimiento.");
    } else if (v.rangeOverflow) {
        // Si la fecha supera el atributo 'max' (es menor de edad)
        e.target.setCustomValidity("Debes ser mayor de 18 años.");
    }
});

// Muy importante: Limpiar el mensaje mientras el usuario escribe
inputDate.addEventListener('input', function (e) {
    e.target.setCustomValidity("");
});

// --------------------- //

btnNext_s2.addEventListener("click", async (event) => {
    // Esto es para evitar que la página se actualice por el reportValidity()
    event.preventDefault();

    const formData = new FormData(formTag);

    if (formTag.reportValidity()) {

        if (!verifyfields(formData)) {
            document.getElementById("fError").style.display = "block";
            console.error("Error al verificar los campos");
            return 0;
        }
        else {
            console.log("Funciona todo impecablemente bien");
            showStep(3);
            if (!newIdcIsSet) {
                await setNewValueForIdc();
                console.log(newIdc);
            }
            setValuesForSummary(formData);
        }

    } else {
        console.log("Hay errores en el formulario");
    }

});

btnNext_s3.addEventListener("click", () => {
    document.querySelector(`.s4-sumtext.amount`).textContent = amount;
    showStep(4);
});

function setValuesForSummary(formData) {
    const summaryItems = ['name', 'lastname', 'email', 'country', 'city', 'sessionDate'];  

    // session y amount se le asignan en otra función

    for (const item of summaryItems) {
        const summaryItemElement = document.querySelector(`.s4-sumtext.${item}`);
        const itemInputContent = document.getElementById(`f${item}`);
        if (summaryItemElement && itemInputContent) {
            summaryItemElement.textContent = itemInputContent.value;
        }
    }

    const fechaISO = formData.get(formAgendarSesion["birthdate"]);
    let fechaFormateada = "";

    if (fechaISO) {
        const [anio, mes, dia] = fechaISO.split('-');
        fechaFormateada = `${dia}/${mes}/${anio}`;
    }

    document.querySelector(`.s4-sumtext.sessionDate`).textContent = fullDaySelected;
    document.querySelector(`.s4-sumtext.birthdate`).textContent = fechaFormateada;
    document.querySelector(`.s4-sumtext.id`).textContent = "#" + newIdc;
}

const formSteps = [
    document.getElementById("step1"),
    document.getElementById("step2"),
    document.getElementById("step3"),
    document.getElementById("step4"),
    document.getElementById("step5")
];

function showStep(stepNumber) {
    //console.log("STEP NUMBER: " + stepNumber);

    formSteps.forEach((container, index) => {
        // Determinamos si este elemento es el que queremos mostrar
        const isCurrent = (index + 1) === stepNumber;
        /*console.log("INDEX: " + (index+1));
        console.log("IS CURRENT: " + isCurrent);
        console.log("container: " + container);*/

        // .toggle(clase, condicion) añade la clase si es true, y la quita si es false
        container.classList.toggle("visible", isCurrent);
        container.classList.toggle("invisible", !isCurrent);

        // Si este es el paso activo, ajustamos la altura del padre
        if (isCurrent) {
            stepContainer.style.height = `${container.clientHeight + extraHeight}px`;
        }
    });

    /*window.scrollTo({
        top: 0,
        behavior: 'smooth' // Esta es la clave para la animación
    });*/

    scrollSuavePro(640);
}

function scrollSuaveMovil(duracion) {
  const inicio = window.scrollY;
  const cambio = -inicio;
  let tiempoInicio = null;

  // IMPORTANTE: Cancelamos cualquier scroll previo del navegador
  window.scrollTo({ top: inicio, behavior: 'auto' });

  function easeOutQuad(t, b, c, d) {
    t /= d;
    return -c * t * (t - 2) + b;
  }

  function animacion(tiempoActual) {
    if (tiempoInicio === null) tiempoInicio = tiempoActual;
    const tiempoTranscurrido = tiempoActual - tiempoInicio;

    const nuevaPosicion = easeOutQuad(tiempoTranscurrido, inicio, cambio, duracion);
    
    // Usamos el método estándar, pero forzamos el guardado de posición
    window.scrollTo(0, nuevaPosicion);

    if (tiempoTranscurrido < duracion) {
      requestAnimationFrame(animacion);
    } else {
      window.scrollTo(0, 0);
    }
  }

  requestAnimationFrame(animacion);
}

function scrollHaciaArriba(duracion) {
  const posicionInicial = window.scrollY;
  let tiempoInicio = null;

  function animacion(tiempoActual) {
    if (tiempoInicio === null) tiempoInicio = tiempoActual;
    const tiempoTranscurrido = tiempoActual - tiempoInicio;
    
    // Calculamos el progreso (0 a 1)
    const progreso = Math.min(tiempoTranscurrido / duracion, 1);
    
    // Aplicamos el movimiento (posicion inicial * (1 - progreso))
    window.scrollTo(0, posicionInicial * (1 - progreso));

    if (tiempoTranscurrido < duracion) {
      requestAnimationFrame(animacion);
    }
  }

  requestAnimationFrame(animacion);
}

function scrollSuavePro(duracion) {
  const inicio = window.scrollY;
  const cambio = -inicio; // Queremos llegar a 0, así que el cambio es el negativo de la posición actual
  let tiempoInicio = null;

  // Función de Easing: Quadratic Out
  // t: tiempo actual, b: valor inicial, c: cambio total, d: duración total
  function easeOutQuad(t, b, c, d) {
    t /= d;
    return -c * t * (t - 2) + b;
  }

  function animacion(tiempoActual) {
    if (tiempoInicio === null) tiempoInicio = tiempoActual;
    const tiempoTranscurrido = tiempoActual - tiempoInicio;

    // Calculamos la nueva posición usando la fórmula de easing
    const nuevaPosicion = easeOutQuad(tiempoTranscurrido, inicio, cambio, duracion);
    
    window.scrollTo(0, nuevaPosicion);

    if (tiempoTranscurrido < duracion) {
      requestAnimationFrame(animacion);
    } else {
      window.scrollTo(0, 0); // Aseguramos que llegue exactamente arriba
    }
  }

  requestAnimationFrame(animacion);
}

/* -------------------------------------------------------------- */
/* ------------------------- radioButton ------------------------ */ 

// Esta variable guarda lo que se trae de Firebase,
// es para evitar que hacer muchas llamadas a la base de datos.
let dataSessions = {
    reiki: null,
    accompaniment: null,
    integrated: null,
    interview: null
};

// Guarda la opción que elija el usuario, en string,
// Puede ser "reiki", "accompaniment", o "integrated".
let sessionPressed = "";

// Obtiene en un array los input radio buttons con name="session" (los 3 principales)
const fradios = document.querySelectorAll('input[name="session"]');

// Guarda en un array los input radio buttons de los horarios,
// inicialmente es null porque no se sabe las horas disponibles.
let fhoursradios = null;

// Recorre cada radio y le agrega un listener
fradios.forEach(radio => {
    radio.addEventListener("change", (event) => {
        sessionPressed = event.target.value;
        getSessionData(sessionPressed);
        document.getElementById("fError").style.display = "none";
        destroyHourBlocks();

        const sessionPressedElegant = {
            "reiki": "Reiki",
            "accompaniment": "Acompañamiento Consciente",
            "integrated": "Sesiones Integradas"
        };

        const prices = {
            "": 20,
            "reiki": 20,
            "accompaniment": 20,
            "integrated": 30
        }

        slider.value = prices[sessionPressed];

        updateSlider();

        document.querySelector(`.s4-sumtext.session`).textContent = sessionPressedElegant[sessionPressed];
        document.getElementById('ftypeSession').value = sessionPressedElegant[sessionPressed];
    });
});

// La función es async porque se va a usar un await para obtener los datos de Firebase
async function getSessionData(session) {
    // session puede obtener los valores "reiki", "accompaniment", o "integrated"
    const rootRefString = "turnos/" + session; // la raíz para Firebase
    const turnosRef = ref(db, rootRefString); // La referencia para el get de Firebase

    const today = Date.now();
    const limite = today + (30 * 24 * 60 * 60 * 1000); // Calcula 30 días a partir hoy
    // Nota: Los datos tipo Date se manejan en milisegundos

    // Si dataSessions[session] significa que no se fue a Firebase todavía para elegir esa sesión
    if (dataSessions[session] == null) { 

        // Crea la consulta, ordenando los registros según el valor timestamp (así quedan las fechas en orden ascendente),
        // además debe traer solo los registros entre 'today' y 'limite' (30 días después de hoy)
        const q = query(turnosRef, orderByChild('timestamp'), startAt(today), endAt(limite));
        
        // Se usa await para que la función espere a que getDataFromDB(q) termine de ejecutarse,
        // cuando termine de ejecutarse entonces sigue ejecutando las próximas lineas
        dataSessions[session] = await getDataFromDB(q);
    }

    // Actualiza los días disponibles del calendario según los datos de Firebase
    updateCalendar(dataSessions[session]);
}

async function getDataFromDB(query) {
    console.log("FUI A LA BASE DE DATOS");
    
    const snapshot = await get(query); // get de Firebase devuelve una promesa
        if (snapshot.exists()) {
            console.log("Turnos próximos:", snapshot.val());

            // Transforma el objeto de Firebase en un array
            const data = snapshot.val();
            const turnosArray = Object.keys(data).map((id) => ({
            id,
            ...data[id]
            }));

            console.log('- - - - - - - AAAAA - - - - - - -');
            console.log(turnosArray);

            // Filtra sólo los turnos disponibles y los retorna
            const disponibles = turnosArray.filter(t => t.estado === "disponible");
            return disponibles;
            console.log("Turnos disponibles:", disponibles);
            console.log(disponibles[0].hora);
        }
        else {
            return null;
            console.log("No hay turnos en el rango");
        }
    //});
    
}

const flatpickrdateElement = document.getElementById("flatpickrdate");
const maxDate = new Date();
const today = new Date();
maxDate.setDate(today.getDate() + 30); // suma 30 días exactos

function updateCalendar(availables) {

    console.log('- - - - - - - BBBBB - - - - - - -');
    console.log(availables);
    let fechas = [];

    if (availables != null) {
        // Crea un array con las fechas, como ["2026-02-12", "2026-02-13", "2026-02-16"]
        fechas = availables.map(available => available.fecha);

    } // Si availables es null entonces queda con el valor [] (lista vacía)
    
    flatpickr("#flatpickrdate", {
        locale: "es",
        enable: fechas,
        allowInput: false,
        enableTime: false, 
        dateFormat: "d-m-Y",
        time_24hr: true,
        minDate: "today",
        maxDate: maxDate,
        minuteIncrement: 30,
    });

    flatpickrdateElement.disabled = false;
}

flatpickrdateElement.addEventListener("change", function() {
    let hours = [];
    hours = getHoursByDate(formateDate(flatpickrdateElement.value));
    // ["09:00", "13:00"]
    instanceHoursBlocks(hours);
    document.getElementById("fError").style.display = "none";
    document.getElementById("fErrorDate").style.display = "none";
    document.getElementById("s4ErrorDate").style.display = "none";
});

function getHoursByDate(date) {
    let hours = [];
    console.log("-- A --");
    console.log(dataSessions[sessionPressed]);

    for (const dates in dataSessions[sessionPressed]) {
        console.log("-- B --");
        console.log(dataSessions[sessionPressed][dates].fecha);
        console.log("-- C --");
        console.log(date);
        if (dataSessions[sessionPressed][dates].fecha === date) {
            console.log("-- D --");
            console.log(dataSessions[sessionPressed][dates].hora);
            hours.push(dataSessions[sessionPressed][dates].hora);
            /*return dataSessions[sessionPressed][dates].hora;*/
        }
    }

    console.log("-- E --");
    console.log(hours);
    return hours;
}

let hourSelected = "";
const rowHoursTitle = document.getElementById('rowHoursTitle');

function instanceHoursBlocks(hours) {
    const row = document.getElementById("fRowHoursOptions");

    let htmlCode = ``;

    if (hours.length == 1) {
        rowHoursTitle.textContent = "Para esta fecha solo hay 1 horario disponible";
    } else {
        rowHoursTitle.textContent = "Seleccioná el horario que te quede más cómodo:";
    }

    hours.forEach(function(hour, index){
        htmlCode += `
        <li>
            <input id="hour-${hour}" type="radio" name="hours" value="${hour}">
            <label for="hour-${hour}"> ${hour} </label>
        </li>
        `;
    });

    row.innerHTML = htmlCode;
    rowHoursTitle.style.display = "block";

    fhoursradios = document.querySelectorAll('input[name="hours"]');
    fhoursradios.forEach(radio => {
        radio.addEventListener("change", (event) => {
            updateDateLine(flatpickrdateElement.value, event.target.value);
            const fihourInput = document.getElementById("fihour");
            fihourInput.value = event.target.value; 
            document.getElementById("fError").style.display = "none";
        });
    });

    // Esto actualiza el alto del container
    stepContainer.style.height = step2Container.clientHeight + extraHeight + "px";
}

let fullDaySelected = "";

function updateDateLine(date, hour){
    const dateLineElement = document.getElementById("fDateLine");
    let lowercaseDate = stringDate(date);
    dateLineElement.textContent = "El turno se va a agendar para el día " + lowercaseDate + " a las " + hour;
    fullDaySelected = lowercaseDate.charAt(0).toUpperCase() + lowercaseDate.slice(1) + " a las " + hour;

    // Esto actualiza el alto del container
    stepContainer.style.height = step2Container.clientHeight + extraHeight + "px";
}

function formateDate(date) {
    // Esta función obtiene una fecha en formato dd-mm-yyyy
    // y retorna la misma fecha pero en yyyy-mm-dd
    const [day, month, year] = date.split("-");
    return `${year}-${month}-${day}`;
}


function stringDate(date) {
    // date viene en formato dd-mm-yyyy
    const [day, month, year] = date.split('-').map(Number);

    // Crear objeto Date
    const fecha = new Date(year, month - 1, day);

    // Arrays con nombres de días y meses en español
    const dias = ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"];
    const meses = ["enero", "febrero", "marzo", "abril", "mayo", "junio", 
                   "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];

    // Construir string
    
    return `${dias[fecha.getDay()]} ${day} de ${meses[month - 1]}`;
    // Ejemplo de return: jueves 12 de febrero
}

function resetDateLine() {
    const dateLineElement = document.getElementById("fDateLine");
    dateLineElement.textContent = "";

    // Esto actualiza el alto del container
    stepContainer.style.height = step2Container.clientHeight + extraHeight + "px";
}

function resetCalendar() {
    flatpickrdateElement.disabled = false;
    // flatpickrdateElement.clear(); // no funciona
    flatpickrdateElement.defaultdate = null;
    console.log("reset calendar");
}

function destroyHourBlocks() {
    const row = document.getElementById("fRowHoursOptions");
    const rowTitle = document.getElementById("rowHoursTitle");

    let htmlCode = ``;

    row.innerHTML = htmlCode;
    rowTitle.display = "none";

    // Esto actualiza el alto del container
    stepContainer.style.height = step2Container.clientHeight + extraHeight + "px";
}

/* -------------------------- flapickr -------------------------- */ 

// makeTheQuery();

function makeTheQuery() {
    const turnosRef = ref(db, 'turnos/acomp');
    const today = Date.now();
    const limite = today + (30 * 24 * 60 * 60 * 1000);
    console.log(limite);

    const q = query(turnosRef, orderByChild('timestamp'), startAt(today), endAt(limite));

    get(q).then((snapshot) => {
        if (snapshot.exists()) {
            console.log("Turnos próximos:", snapshot.val());

            const data = snapshot.val();
            const turnosArray = Object.keys(data).map((id) => ({
            id,
            ...data[id]
            }));

            console.log(turnosArray);

            const disponibles = turnosArray.filter(t => t.estado === "disponible");
            console.log("Turnos disponibles:", disponibles);
            console.log(disponibles[0].hora);
        }
        else {
            console.log("No hay turnos en el rango");
        }
    });
}


// Al enviar el Formulario de Entrevistas
let newIdc = 0;
let newIdcIsSet = false;
const s4Btn = document.getElementById('s4btnEnviar');
const s4BtnText = s4Btn.querySelector('.s4-btn-text');
const s4Spinner = s4Btn.querySelector('.s4-spinner');

document.getElementById("formTag").addEventListener("submit", async function(e) { 
    e.preventDefault(); // Evita la redirección automática de Google 

    s4Btn.disabled = true;
    s4BtnText.classList.add('hidden');
    s4Spinner.classList.remove('hidden');
    console.log("Enviando datos...");

    let isCorrect = true;
    const formData = new FormData(this);
    let fulldate = getFulldate(formData.get(formAgendarSesion["latpickrdate"]), formData.get(formAgendarSesion["ihour"]));

    let dateIsStillAvailable = await checkAvailableDateAgain(fulldate);

    if (dateIsStillAvailable) {
        const fechaISO = formData.get(formAgendarSesion["birthdate"]); // Obtiene "2005-12-31"

        if (fechaISO) {
            // Separamos el string por el guion
            const [anio, mes, dia] = fechaISO.split('-');
            
            // Creamos el formato deseado: DD/MM/AAAA
            const fechaFormateada = `${dia}/${mes}/${anio}`;
            
            // Sobrescribimos el valor en el objeto formData
            formData.set(formAgendarSesion["birthdate"], fechaFormateada);
        }

        // Ahora formData tiene la fecha como "31/12/2005"
        console.log("Fecha enviada:", formData.get('fbirthdate'));

        formData.append(formAgendarSesion["idc"], newIdc);
        await setUnavailable(fulldate);

        if (isCorrect) {
            fetch(formFetch, { 
                method: "POST", 
                body: formData, 
                mode: "no-cors" // importante para evitar bloqueos 
            }).then(() => { 
                // Redirige a tu página personalizada 
                //window.location.href = "../gracias/";
                showStep(5);
                console.log("GRACIAS");
            }).catch(err => { 
                console.error("Error al enviar:", err); 
                alert("Hubo un problema al enviar el formulario."); 
            }); 
        }
    } else {
        resetFlatPickerCalendar();
        document.getElementById("fErrorDate").style.display = "block";
        document.getElementById("s4ErrorDate").style.display = "block";
        document.getElementById("rowHoursTitle").style.display = "none";
        document.getElementById("fDateLine").style.display = "none";
        dataSessions[sessionPressed] = null;
        getSessionData(sessionPressed);
        console.error("El turno ya dejó de estar disponible");
    }

}); 

async function setNewValueForIdc() {
    const idcRef = ref(db, "idc");
    await runTransaction(idcRef, (currentValue) => {
    return (currentValue || 0) + 1;
    }).then(async (result) => {
        if (result.committed) {
            newIdc = result.snapshot.val();
            newIdcIsSet = true;
        }
    });
}

let snapForTypeForm2 = null;    

function getFulldate(date, hour) {
    let [day, month, year] = date.split("-");
    let [hh, mm] = hour.split(":");

    let fulldate = `${year}-${month}-${day}_${hh}${mm}`;

    console.log(fulldate);
    return fulldate;
}

async function setUnavailable(fulldate) {

    if (snapForTypeForm2 == null) {
        snapForTypeForm2 = await get(ref(db, `turnos/${sessionPressed}/${fulldate}`));
    }

    if (snapForTypeForm2.exists()) {
        update(ref(db, `turnos/${sessionPressed}/${fulldate}`), {
            estado: "ocupado",
            idc: newIdc,
        });
    } else {
        console.error("error");
    }
}

let estadoTurno = "";

async function checkAvailableDateAgain(fulldate) {
    let snap = await get(ref(db, `turnos/${sessionPressed}/${fulldate}`));

    if(snap.exists()) {
        const datos = snap.val();
        estadoTurno = datos.estado;

    }

    console.log("FUI A LA BASE DE DATOS OTRA VEZ Y ENCONTRÉ ESTADO = ", (estadoTurno == "disponible"));
    return (estadoTurno == "disponible");
}

async function generateinumber() {
    let randinumber;
    let randexist = true;

    while (randexist) {
        randinumber = String(Math.floor(100000 + Math.random() * 900000));
        const codigoRef = ref(db, 'codes/' + randinumber);

        const snapshot = await get(codigoRef);
        randexist = snapshot.exists();
    }

    await set(ref(db, 'codes/' + randinumber), true);
    return randinumber;
}

async function checkInumberWithEmail(inumber) {
    return true;
}

function verifyfields(formData) {
    /*
    let form = (typeform == 1) ? formInterviewNames : formReservarTurno;
    console.log(formData.get(form["ihour"]));

    if (formData.get(form["ihour"]) == 0) {
        return false;
    }
    else {
        return true;
    }*/

    if (formData.get(formAgendarSesion["ihour"]) == 0) {
        return false;
    }
    else {
        return true;
    }

}


// -------------- Step 3 Currency Selector -------------- //

const select = document.querySelector('.s3-custom-select');
const trigger = document.querySelector('.s3-select-trigger');
const options = document.querySelectorAll('.s3-option');
let currency = "ARS";

// Abrir/Cerrar el menú
trigger.addEventListener('click', () => {
  select.classList.toggle('open');
});

// Seleccionar una opción
options.forEach(option => {
  option.addEventListener('click', () => {
    // Actualizar el trigger con el contenido de la opción elegida
    trigger.innerHTML = option.innerHTML;
    
    // Cerrar el menú
    select.classList.remove('open');
    
    // Aquí puedes disparar cualquier lógica extra (ej. cambiar precios)
    const val = option.getAttribute('data-value');
    currency = val;
    updateCurrency(currency);

  });
});

// Cerrar si se hace clic fuera
window.addEventListener('click', (e) => {
  if (!select.contains(e.target)) {
    select.classList.remove('open');
  }
});

function updateCurrency(currency) {
    // 1. Convertimos todo a números para evitar errores matemáticos
    let val = Number(slider.value);
    let min = Number(slider.min);
    let max = Number(slider.max);

    let minValues = {
        "ARS": {
            "": 18,
            "reiki": 18,
            "accompaniment": 18,
            "integrated": 28,
        },
        "USD": {
            "": 13,
            "reiki": 13,
            "accompaniment": 13,
            "integrated": 23,
        }
    }

    // 2. Calculamos el porcentaje actual ANTES de cambiar los límites
    let sliderPerc = ((val - min) / (max - min)); // Lo dejamos como decimal (0 a 1)

    // 3. Definimos los nuevos límites (usando números, no strings)
    if (currency === "ARS") {
        /*console.log("valor ARS:" + sessionPressed);
        console.log("valor ARS:" + minValues["ARS"][sessionPressed]);*/
        slider.min = minValues["ARS"][sessionPressed];
        //slider.min = 15;
        slider.max = 100;
    } else if (currency === "USD") {
        /*console.log("valor USD:" + minValues["USD"][sessionPressed]);
        console.log(minValues["ARS"][sessionPressed]);*/
        slider.min = minValues["USD"][sessionPressed];
        //slider.min = 11;
        slider.max = 75;
    }

    // 4. Recalculamos el nuevo valor basado en los nuevos límites
    let newMin = Number(slider.min);
    let newMax = Number(slider.max);
    
    slider.value = (newMax - newMin) * sliderPerc + newMin;

    updatePayButton(currency);
    updateSlider();
}

function updateStaticTexts(currency) {
    const base = document.getElementById("s3BasePrice");
    const info = document.getElementById("s3RangeInfo");

    const prices = {
        "ARS": {
            "": 20,
            "reiki": 20,
            "accompaniment": 20,
            "integrated": 30
        }, 
        "USD": {
            "": 15,
            "reiki": 15,
            "accompaniment": 25,
            "integrated": 25
        }, 
    }

    base.textContent = `$ ${prices["ARS"][sessionPressed]}.000`;
    info.textContent = "El monto está expresado en pesos argentinos (ARS) y el pago lo podés realizar a través de Mercado Pago";

    if (currency == "USD") {
        base.textContent = `U$ ${prices["USD"][sessionPressed]}`;
        info.textContent = "El monto está expresado en dólares estadounidenses (USD) y el pago lo podés realizar a través de Ko-fi";
    }
}

const s5xcontMp = document.getElementById("s5xcontMp");
const s5xnoteMp = document.getElementById("s5xnoteMp");
const s5xcontKf = document.getElementById("s5xcontKf");
const s5xnoteKf = document.getElementById("s5xnoteKf");

function updatePayButton(currency) {
    if (currency == "ARS") {
        s5xcontMp.classList.remove("hidden");
        s5xnoteMp.classList.remove("hidden");
        s5xcontKf.classList.add("hidden");
        s5xnoteKf.classList.add("hidden");
    } else if (currency == "USD") {
        s5xcontMp.classList.add("hidden");
        s5xnoteMp.classList.add("hidden");
        s5xcontKf.classList.remove("hidden");
        s5xnoteKf.classList.remove("hidden");
    }
}

// ----------------- Step 3 slider ------------------ //

const slider = document.getElementById("myRange");
const output = document.getElementById("currentValue");
let amount = "";

function updateSlider() {
    let value = 0;

    let minValues = {
        "ARS": {
            "": 18,
            "reiki": 18,
            "accompaniment": 18,
            "integrated": 28,
        },
        "USD": {
            "": 13,
            "reiki": 13,
            "accompaniment": 13,
            "integrated": 23,
        }
    }

    if (currency == "ARS") {
        slider.min = minValues["ARS"][sessionPressed];
        // Calculamos el porcentaje: (valor actual - mínimo) / (máximo - mínimo) * 100
        value = ((slider.value - slider.min) / (slider.max - slider.min)) * 100;
    } else if (currency == "USD") {
        slider.min = minValues["USD"][sessionPressed];
        value = ((slider.value - slider.min) / (slider.max - slider.min)) * 100;
    }

    const currencySign = (currency == "USD") ? "U" : "";
    const extraZero = (currency == "ARS") ? ".000" : "";
    
    // Aplicamos el color dinámico al fondo
    slider.style.background = `linear-gradient(to right, #6f2bbd ${value}%, #dcc8ff ${value}%)`;
    amount = `${currencySign}$ ${slider.value}${extraZero}`;
    output.innerHTML = amount;
    document.getElementById('famount').value = amount;
    document.getElementById('s5AmountText').textContent = amount;

    updateStaticTexts(currency);
}

// Ejecutamos al mover y también al cargar la página
slider.oninput = updateSlider;
updateSlider();


// -------------------------------------------------- //

function resetFlatPickerCalendar() {
    console.log(flatpickrdateElement);

    // Verificamos que el elemento existe Y que tiene una instancia de flatpickr vinculada
    if (flatpickrdateElement && flatpickrdateElement._flatpickr) {
        flatpickrdateElement._flatpickr.clear();
    } else {
        console.warn("El elemento no tiene una instancia de Flatpickr activa.");
    }

    destroyHourBlocks();
}