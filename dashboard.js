let parking = JSON.parse(localStorage.getItem("parking")) || [];

function occupiedslot(){

    let occupied = parking.filter((value) => value.status === "Booked");

    document.getElementById("occupiedslots").innerHTML = occupied.length;

}

function availableSlot(){

    let available = parking.filter((value) => value.status === "active");

    document.getElementById("availableslots").innerHTML = available.length;

}

function totalSlots(){

    document.getElementById("totalslots").innerHTML = parking.length;

}

occupiedslot();
availableSlot();
totalSlots();