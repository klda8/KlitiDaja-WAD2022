const loginForm = document.getElementById("login-form");
const loginButton = document.getElementById("login-form-submit");
const loginErrorMsg = document.getElementById("login-error-msg");

document.getElementsByClassName("login-page")[0].hidden = false;

function standort() {
    document.getElementById("popupForm").style.display = "block";
    var neu = "Gruner Straße 20 10179 Berlin";
    document.getElementById('demo123')
        .innerHTML = neu;
     var latLngs = [ marker.getLatLng() ];
  var markerBounds = L.latLngBounds(latLngs);
  map.fitBounds(markerBounds);
  }
  function standort2() {
    document.getElementById("popupForm").style.display = "block";
    var neu = "Jüdenstrasse.1 10178 Berlin";
    document.getElementById('demo123')
        .innerHTML = neu;
      var latLngs = [ marker1.getLatLng() ];
  var markerBounds = L.latLngBounds(latLngs);
  map.fitBounds(markerBounds);
  }
  function standort3() {
    document.getElementById("popupForm").style.display = "block";
    var neu = "Alexanderstr.9 10178 Berlin";
    document.getElementById('demo123')
        .innerHTML = neu;
      var latLngs = [ marker2.getLatLng() ];
  var markerBounds = L.latLngBounds(latLngs);
  map.fitBounds(markerBounds);
  }

function standort4() {
    document.getElementById("popupForm").style.display = "block";
    var neu = "Alexanderstr.4 10178 Berlin";
    document.getElementById('demo123')
        .innerHTML = neu;
    var latLngs = [ marker3.getLatLng() ];
  var markerBounds = L.latLngBounds(latLngs);
  map.fitBounds(markerBounds);
  }
  function closeForm() {
    document.getElementById("popupForm").style.display = "none";
  }

  function ausloggen() {
    location.reload();
}
// Sichtbarkeit von add 
function addElement() {
    document.getElementsByClassName("mainMenü")[0].hidden = true;
    document.getElementsByClassName("addWindow, form , form2")[0].hidden = false;
    
}

function updateForm() {
    document.getElementById("popupForm").style.display = "none";
    document.getElementsByClassName("mainMenü")[0].hidden = true;
    document.getElementsByClassName("editWindow, form , form2")[0].hidden = false;
}

function addCancel(){
    document.getElementsByClassName("mainMenü")[0].hidden = false;
    document.getElementsByClassName("addWindow, form , form2")[0].hidden = true;
}

function updateCancel(){
    document.getElementsByClassName("mainMenü")[0].hidden = false;
    document.getElementsByClassName("editWindow, form , form2")[0].hidden = true;
}
 
 
  
loginButton.addEventListener("click", (e) => {
    e.preventDefault();
    const username = loginForm.username.value;
    const password = loginForm.password.value;

    

 if (username === "admina" && password === "password") {
    alert("You have successfully logged in.");
 
     document.getElementsByClassName("login-page")[0].hidden = true;
      
     document.getElementsByClassName("add")[0].hidden = false;
      document.getElementsByClassName("mainMenü")[0].hidden = false;
      document.getElementsByClassName("btn")[0].hidden = false;
     // $('#mydiv'). load(document. URL + ' #mydiv');
     setTimeout(function () {  // damit die mapp vollständigt lädt
        window.dispatchEvent(new Event('resize'));
    }, 1000);

   
     
    }

     else if (username === "guest" && password === "password"){
        document.getElementsByClassName("login-page")[0].hidden = true;
        document.getElementsByClassName("mainMenü")[0].hidden = false;
        setTimeout(function () {  // damit die mapp vollständigt lädt
            window.dispatchEvent(new Event('resize'));
        }, 1000);
    }
      
    
    else {
      
        loginErrorMsg.style.opacity = 1;
    }




}

)

  




