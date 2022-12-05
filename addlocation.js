async function addAddress(stadt, plz , strasse ,  hausnummer) {
    const response = await fetch('https://nominatim.openstreetmap.org/search?format=json&limit=3&q=' + stadt + "," + plz + "," + strasse + "," + hausnummer);
    const names = await response.json();

   if( 'lat' in names[1] &&  'lon' in names[1] ){
    let latitude = names[1].lat;
    let longitude = names[1].lon;
    let marker = new L.Marker([latitude, longitude]);
    marker.addTo(map);
    document.getElementsByClassName("addWindow, form , form2")[0].hidden = true;
    document.getElementsByClassName("mainMenü")[0].hidden = false;
    } else {
      window.alert("Invalid Address");
    }
  }

  function onSaveClick() {
    let stdt = document.getElementById("stadt").value;
    let str = document.getElementById("straße").value;
    let haus = document.getElementById("hausnummer").value;
    let plz = document.getElementById("postleitzahl").value;

    addAddress(stdt, plz , str ,  haus);
  }


  

