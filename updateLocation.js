function onUpdateClick() {
    let stdt = document.getElementById("stadt").value;
    let str = document.getElementById("straße").value;
    let haus = document.getElementById("hausnummer").value;
    let plz = document.getElementById("postleitzahl").value;

    addAddress(stdt, plz , str ,  haus);
  }


  function onDeleteClick() {
    var ul = document.getElementById("list");
    let name = document.getElementById("name2").value;
        for (var i = 0; (li = ul[i]); i++) {
            if(li.value === name)
            li.parentNode.removeChild(li);
            }

    document.getElementsByClassName("mainMenü")[0].hidden = false;
    document.getElementsByClassName("editWindow, form , form2")[0].hidden = true;
  }