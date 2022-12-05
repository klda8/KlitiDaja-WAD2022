const loginForm = document.getElementById("login-form");
const loginButton = document.getElementById("login-form-submit");
const loginErrorMsg = document.getElementById("login-error-msg");

document.getElementsByClassName("login-page")[0].hidden = false;

function myFunction() {
    marker.bindPopup('This is Tutorialspoint').openPopup();
    var latLngs = [ marker.getLatLng() ];
    var markerBounds = L.latLngBounds(latLngs);
    map.fitBounds(markerBounds);
  }

  function ausloggen() {
    location.reload();
}
// Sichtbarkeit von add 
function addElement() {
    document.getElementsByClassName("mainMenü")[0].hidden = true;
    document.getElementsByClassName("addWindow, form , form2")[0].hidden = false;
    
}

 
 
  
loginButton.addEventListener("click", (e) => {
    e.preventDefault();
    const username = loginForm.username.value;
    const password = loginForm.password.value;

    

     if (username === "user" && password === "user") {
    alert("You have successfully logged in.");
 
     document.getElementsByClassName("login-page")[0].hidden = true;
      
     document.getElementsByClassName("add")[0].hidden = false;
      document.getElementsByClassName("mainMenü")[0].hidden = false;
     // $('#mydiv'). load(document. URL + ' #mydiv');
     setTimeout(function () {  // damit die mapp vollständigt lädt
        window.dispatchEvent(new Event('resize'));
    }, 1000);

   
     
    }

    else if (username === "use" && password === "user"){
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

  




