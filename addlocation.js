async function addAddress(stadt, plz , strasse ,  hausnummer) {
    const response = await fetch('https://nominatim.openstreetmap.org/search?format=json&limit=3&q=' + stadt + "," + plz + "," + strasse + "," + hausnummer);
    const names = await response.json();

    if( stadt === 'Berlin' && plz>10000 ) {
      let latitude = names[1].lat;
      let longitude = names[1].lon;
      let marker = new L.Marker([latitude, longitude]);
      marker.bindPopup(strasse +" "+hausnummer+" "+plz+" "+stadt).openPopup();
      marker.addTo(map);

      document.getElementsByClassName("addWindow, form , form2")[0].hidden = true;
      document.getElementsByClassName("mainMenü")[0].hidden = false;

      var ul = document.getElementById("list");
      var li = document.createElement("li");
      
      let newLoc = document.getElementById("nameLadestation").value;
      li.appendChild(document.createTextNode(newLoc));
      ul.appendChild(li);
      }else {
        alert("Inavalid Address");
      }
  }

  function standort5() { // noch nie verwendet
    document.getElementById("popupForm").style.display = "block";
    let stdt = document.getElementById("stadt").value;
    let str = document.getElementById("straße").value;
    let haus = document.getElementById("hausnummer").value;
    let plz = document.getElementById("postleitzahl").value;
    var neu = str +" "+haus+" "+plz+" "+stdt;
    document.getElementById('demo123').innerHTML = neu;
  }

  function onSaveClick() {
    let stdt = document.getElementById("stadt").value;
    let str = document.getElementById("straße").value;
    let haus = document.getElementById("hausnummer").value;
    let plz = document.getElementById("postleitzahl").value;

    addAddress(stdt, plz , str ,  haus);
  }

  function onCancelClick() {
    document.getElementsByClassName("addWindow, form , form2")[0].hidden = true;
    document.getElementsByClassName("mainMenü")[0].hidden = false;
    document.getElementsByClassName("editWindow, form , form2")[0].hidden = true;
  }


  

