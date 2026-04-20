const mbl_mainIcon = document.getElementById('mblMainIcon');
const mbl_mainColumn = document.getElementById('mblMainColumn');

mbl_mainIcon.addEventListener("click", (event) => {   
  event.stopPropagation();
  mbl_mainColumn.classList.add("active"); 
});

// Esto evita que se cierre el si se hace clic dentro del menú
mbl_mainColumn.addEventListener("click", (event) => {
  event.stopPropagation();
});

document.body.addEventListener("click", (event) => {
  event.stopPropagation();
  mbl_mainColumn.classList.remove("active");
});