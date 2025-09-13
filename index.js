const inputEl = document.getElementById("input-el");
const convertBtn = document.getElementById("convert-btn");


convertBtn.addEventListener("click", function() {
    //length
    const val = Number(inputEl.value);
    let meters = (val * 3.281).toFixed(3);
    let feet = (val / 3.281).toFixed(3);
    document.getElementById("length-el").innerHTML = `${val} meters = ${meters} feet | ${val} feet = ${feet} meters`;

    //volume
    let liters = (val * 0.264).toFixed(3);
    let gallons = (val / 0.264).toFixed(3);
    document.getElementById("volume-el").innerHTML = `${val} liters = ${liters} gallons | ${val} gallons = ${gallons} liters`;

    //mass
    let kilos = (val * 2.20462).toFixed(3);
    let pounds = (val / 2.20462).toFixed(3);
    document.getElementById("mass-el").innerHTML = `${val} kilos = ${kilos} pounds | ${val} pounds = ${pounds} kilos`;
});
    
   




















































const input = document.querySelector("input");

input.addEventListener("input", () => {
  const length = input.value.length;

 
  let newWidth = 80;
  let newFont = 20;

  if (length > 0) {
    newWidth = 80 + (length - 1) * 10;   
    newFont  = 20 + (length - 1) * 2;    
  }

  input.style.width = newWidth + "px";
  input.style.fontSize = newFont + "px";
});


