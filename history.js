let bookinghistory = JSON.parse(localStorage.getItem("bookinghistory")) || [];
    let list = document.getElementById("list");

function showhistory(){

    let selecteddate = document.getElementById("historydate").value;

    let filterhistory = bookinghistory;

    if(selecteddate !== ""){

        filterhistory = bookinghistory.filter(value => {

            return value.slotdate === selecteddate;

        });

    }


    list.innerHTML = "";

    if(filterhistory.length === 0){

        list.innerHTML = `
            <div class="alert alert-warning">
                No booking history found!
            </div>
        `;

        return;

    }

    filterhistory.forEach(value=>{

        list.innerHTML += `

            <div class="card p-4 mb-3 shadow">

                <h5>🚗 Parking Slot A${value.id}</h5>

                <p><b>Name:</b> ${value.personname.toUpperCase()}</p>

                <p><b>Mobile:</b> ${value.personnumber}</p>

                <p><b>Vehicle Number:</b> ${value.vechilenumber.toUpperCase()}</p>

                <p><b>Date:</b> ${value.slotdate}</p>

                <p><b>In Time:</b> ${value.slotintime}</p>

                <p><b>Out Time:</b> ${value.slotouttime}</p>

                <p><b>Status:</b> 
                    <span class="badge bg-success">${value.status}</span>
                </p>

            </div>

        `;

    });


}

function showvechile() {

let vechilenumber = document.getElementById("vechilenumber").value.trim().toUpperCase();

let filtervechile = bookinghistory;

if (vechilenumber !== "") {

    filtervechile = bookinghistory.filter(value => {

        let number = String(value.vechilenumber || "").trim().toUpperCase();

        return number.includes(vechilenumber);

    });

}
console.log(vechilenumber)

    let list = document.getElementById("list");

    list.innerHTML = "";

    if(filtervechile.length === 0){

        list.innerHTML = `
            <div class="alert alert-warning">
                No booking history found!
            </div>
        `;

        return;

    }

    filtervechile.forEach(value=>{

        list.innerHTML += `

            <div class="card p-4 mb-3 shadow">

                <h5>🚗 Parking Slot A${value.id}</h5>

                <p><b>Name:</b> ${value.personname.toUpperCase()}</p>

                <p><b>Mobile:</b> ${value.personnumber}</p>

                <p><b>Vehicle Number:</b> ${value.vechilenumber.toUpperCase()}</p>

                <p><b>Date:</b> ${value.slotdate}</p>

                <p><b>In Time:</b> ${value.slotintime}</p>

                <p><b>Out Time:</b> ${value.slotouttime}</p>

                <p><b>Status:</b> 
                    <span class="badge bg-success">${value.status}</span>
                </p>

            </div>

        `;

        

    });


}

function clearfilter(){

    document.getElementById("historydate").value = "";
    document.getElementById("vechilenumber").value = "";

    showhistory();

}


showhistory();
showvechile();