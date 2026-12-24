

	let parking = JSON.parse(localStorage.getItem("parking")) || [];
	var slotindex=-1
	console.log(parking)

	let today = new Date().toISOString().split("T")[0];



	// document.getElementById("slotdate").setAttribute("min", today);
	document.getElementById("filterdate").setAttribute("min", today);
	


	if(parking.length === 0){

    for(let i=1; i<=20; i++){

        parking.push({
            id:i,
            status:"active"
        })

    }

    localStorage.setItem("parking",JSON.stringify(parking))
}

	console.log(parking)

	let parkingslot=document.getElementById('parkingslots')

function displayslots(){

    parkingslot.innerHTML = "";

    let selecteddate = document.getElementById("filterdate").value;

    let bookinghistory = JSON.parse(localStorage.getItem("bookinghistory")) || [];

    parking.forEach((value,index)=>{

        let booked = bookinghistory.some(item=>{

            return item.id === value.id &&
            item.slotdate === selecteddate &&
            item.status === "Booked" &&
            item.slotintime < item.slotouttime;

        });

        parkingslot.innerHTML += `

            <div class="parkingslot container">

                <h5>ID:A${value.id}</h5>

                <p>Status: ${booked ? "Occupied" : "Available"}</p>

                <button class="btn btn-primary"
                onclick="bookslot(${index})">

                BOOK SLOT

                </button>
        	<button class="btn btn-success"
onclick="showfreetiming(${value.id})">

View Free Timing

</button>

            </div>

        `;

    });

}
	let slotinfo=document.getElementById("slotinfo")


function bookslot(index){

    let selecteddate = document.getElementById("filterdate");

    if(selecteddate.value === ""){

        alert("Please select date");

        selecteddate.focus();

        return;

    }

    slotindex = index;

    document.getElementById("slotinfo").style.display = "block";

}


	function closeslot(){
		document.getElementById("slotinfo").style.display="none"
	}
function payment(){

    let personname = document.getElementById("personname").value;
    let personnumber = document.getElementById("personnumber").value;
    let vechilenumber = document.getElementById("vechilenumber").value;

    let filterdate = document.getElementById("filterdate").value;

    let slotintime = document.getElementById("slotintime").value;
    let slotouttime = document.getElementById("slotouttime").value;

    if(!personname || !personnumber || !vechilenumber ||
       !filterdate || !slotintime || !slotouttime){

        alert("Please fill all fields");
        return;

    }

    if(slotintime >= slotouttime){

        alert("Out time must be greater than In time");
        return;

    }

    let bookinghistory = JSON.parse(localStorage.getItem("bookinghistory")) || [];

    // Check existing booking

    let checkbooking = bookinghistory.some(item=>{

        return item.id === parking[slotindex].id &&
        item.slotdate === filterdate &&
        item.status === "Booked" &&
        slotintime < item.slotouttime &&
        slotouttime > item.slotintime;

    });

    if(checkbooking){

        alert("This slot is already booked for this time!");

        return;

    }

    // Save booking

    bookinghistory.push({

        id: parking[slotindex].id,

        personname: personname,
        personnumber: personnumber,
        vechilenumber: vechilenumber,

        slotdate: filterdate,

        slotintime: slotintime,
        slotouttime: slotouttime,

        status: "Booked"

    });

    localStorage.setItem("bookinghistory",JSON.stringify(bookinghistory));

    document.getElementById("slotinfo").style.display = "none";

    displayslots();

    alert("Parking slot booked successfully!");

}


function checkslotstatus(){

    let currenttime = new Date();
    let updated = false;

    parking.forEach((value,index)=>{

        if(value.status === "Booked"){

            let outtime = new Date(value.slotdate + "T" + value.slotouttime);

            if(currenttime >= outtime){

                value.status = "active";

                updated = true;
                localStorage.setItem("parking", JSON.stringify(parking));

            }

        }

    })

    if(updated){

        localStorage.setItem("parking",JSON.stringify(parking));

        
        displayslots();

    }

}
function showfreetiming(slotid){

let selecteddate = document.getElementById("filterdate");

    if(selecteddate.value === ""){

        alert("Please select date");

        selecteddate.focus();

        return;

    }


    let bookinghistory = JSON.parse(localStorage.getItem("bookinghistory")) || [];

    let filterbooking = bookinghistory.filter(value=>{

        return value.id === slotid &&
        value.slotdate === selecteddate.value &&
        value.status === "Booked";

    });

    filterbooking.sort((a,b)=>{

        return a.slotintime.localeCompare(b.slotintime);

    });

    let starttime = "09:00";
    let endtime = "20:00";

    let freehtml = "";

    filterbooking.forEach(value=>{

        if(starttime < value.slotintime){

            freehtml += `
                <div class="alert alert-success">
                    🟢 Free: ${starttime} - ${value.slotintime}
                </div>
            `;

        }

        freehtml += `
            <div class="alert alert-danger">
                🔴 Booked: ${value.slotintime} - ${value.slotouttime}
            </div>
        `;

        if(value.slotouttime > starttime){

            starttime = value.slotouttime;

        }

    });

    if(starttime < endtime){

        freehtml += `
            <div class="alert alert-success">
                🟢 Free: ${starttime} - ${endtime}
            </div>
        `;

    }

    if(filterbooking.length === 0){

        freehtml = `
            <div class="alert alert-success">
                🟢 Full Day Available (09:00 - 20:00)
            </div>
        `;

    }

    document.getElementById("freeslottiming").innerHTML = freehtml;

    // Open popup

    let popup = new bootstrap.Modal(document.getElementById("freeslotpopup"));

    popup.show();

}

	displayslots()
	setInterval(checkslotstatus, 1000);
