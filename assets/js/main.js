

    let arreglo = ["", "", "", "", ""];

    function allowDrop(ev){
        ev.preventDefault();
    };

    function drag(ev){
        ev.dataTransfer.setData("text", ev.target.id);
    }

    function drop(ev){
        if(arreglo[parseInt(ev.target.id)] == ""){
            var data = ev.dataTransfer.getData("text");
            arreglo[parseInt(ev.target.id)] = data;
            ev.target.appendChild(document.getElementById(data));
        }
    

    if(arreglo[0] != "" && arreglo[1] != "" && arreglo[2] != "" && arreglo[3] != "" && arreglo[4] != ""){
        if(arreglo[0] == "Caulkin" && arreglo[1] == "Jackie" && arreglo[2] == "Stoichkov" && arreglo[3] == "Freezer" && arreglo[4] == "Whoopi"){
            document.querySelector("h1").innerHTML = "GANASTES!!";
        }else{
            document.querySelector("h1").innerHTML = "!!INTENTALO OTRA VEZ!!";
        }
    }
}