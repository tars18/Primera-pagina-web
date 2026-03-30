window.onload = function(){
    let number = [];
    for (let i = 0; i < 4; i++) {
    let min = 1;
    let max = 8;
    do {
        alea = Math.floor(Math.random() * (max - min + 1) + min);
    } while (number.includes(alea));
    number.push(alea);
    }
    console.log(number)
    for (let i=0; i<number.length; i++){
        switch (number[i]){
            case 1:
                let q= document.getElementById("pregunta1")
                q.className = "visible"
                break;
            case 2:
                let q2= document.getElementById("pregunta2")
                q2.className = "visible"
                break;
            case 3:
                let q3= document.getElementById("pregunta3")
                q3.className = "visible"
                break;
            case 4:
                let q4= document.getElementById("pregunta4")
                q4.className = "visible"
                break;
            case 5:
                let q5= document.getElementById("pregunta5")
                q5.className = "visible"
                break;
            case 6:
                let q6= document.getElementById("pregunta6")
                q6.className = "visible"
                break;
            case 7:
                let q7= document.getElementById("pregunta7")
                q7.className = "visible"
                break;
            case 8:
                let q8= document.getElementById("pregunta8")
                q8.className = "visible"
                break;
        }
    }

}

let correctas = [1, 2, 3, 2, 2, 2, 2, 2];
let opcion_elegida=[];
let cantidad_correctas=0;
function respuesta(num_pregunta, seleccionada){
    opcion_elegida[num_pregunta] = seleccionada.value;
}
function corregir(){
    cantidad_correctas = 0;
    for(i=0; i < correctas.length; i++){
        if(correctas[i]==opcion_elegida[i]){
            cantidad_correctas++;
        }
    }
    if (cantidad_correctas==1){
        let lv1= document.getElementById("nivel1")
        lv1.className = "visible"
    }
    if (cantidad_correctas==2){
        let lv1= document.getElementById("nivel2")
        lv1.className = "visible"
    }
    if (cantidad_correctas==3){
        let lv1= document.getElementById("nivel3")
        lv1.className = "visible"
    }
    if (cantidad_correctas==4){
        let lv1= document.getElementById("nivel4")
        lv1.className = "visible"
    }
    let valor = cantidad_correctas*25
    document.getElementById("progreso").value = valor
    let ocultar = document.getElementById("boton2")
    ocultar.className = "oculto"
    let mostrar = document.getElementById("boton3")
    mostrar.className = "visible"
}
