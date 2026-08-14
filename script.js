let fridge = ["Milch","Eier", "Butter", "Käse"];

console.log(fridge);

//Splice entfernt Elemente aus einem Array
// indexStelle, Wie viele
fridge.splice(0,1);
console.log(fridge);


//push fügt dem Array ein Wert am Ende hinzu
// fridge.push("Wasser");

function addToFridge() {
    //Hole den Wert aus dem Input Feld und schreibe ihn in newItem
    let newItem = document.getElementById("input").value;
    console.log(newItem);
    fridge.push(newItem);
    console.log(fridge);
}

function checkMilch() {
    let index = fridge.indexOf("Milch");
    if (index == -1) {
        console.log('Wir haben keine Milch');
    } else {
        console.log('Milch ist vorhanden');
    }
}