const display = document.getElementById("display");
const history = document.getElementById("history");

let lastAnswer = 0;

function appendValue(value){
    display.value += value;
}

function clearDisplay(){
    display.value = "";
}

function deleteLast(){
    display.value =
    display.value.slice(0,-1);
}

function useAns(){
    display.value += lastAnswer;
}

function squareRoot(){

    try{

        let value = eval(display.value);

        let result = Math.sqrt(value);

        history.innerText = "√(" + value + ")";

        display.value = result;

        lastAnswer = result;

    }
    catch{

        display.value = "Error";

    }
}

function changeSign(){

    if(display.value !== ""){

        display.value =
        parseFloat(display.value) * (-1);

    }
}

function calculate(){

    try{

        let expression = display.value;

        history.innerText = expression;

        let result = eval(expression);

        display.value = result;

        lastAnswer = result;

    }
    catch{

        display.value = "Error";

    }
}

document.addEventListener("keydown",function(event){

    const key = event.key;

    if(
        (key >= '0' && key <= '9') ||
        key === '+' ||
        key === '-' ||
        key === '*' ||
        key === '/' ||
        key === '.' ||
        key === '%' ||
        key === '(' ||
        key === ')'
    ){
        appendValue(key);
    }

    else if(key === "Enter"){
        calculate();
    }

    else if(key === "Backspace"){
        deleteLast();
    }

    else if(key === "Escape"){
        clearDisplay();
    }

});