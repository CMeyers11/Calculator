/* 
User flow starting from blank:
    Press a number ->  (event listener for click on a number)
        displayWindowLine 0 updates with a string showing the expression (Function 1: updateDisplayLine) (takes displayLines and clicked number as arguments)
    Press equals -> (event listener for click on equals)
        expressionArray is evaluated to return a number (Function 2: solve) (takes displayLines as argument)
        Display window updates (function 3: pushDisplay) (takes displayLines and solution as argument)
            displayWindowLine 2 updates with expression from line 0
            displayWindowLine 1 updates with solution
            displayWindowLine 0 is cleared

*/

//-- Create nodes
const buttons = document.querySelectorAll('button');
const displayLines = document.querySelectorAll('.display-line');

// Event listeners

buttons.forEach(element => {
    element.addEventListener('click', event => {
        let clickedElement = event.target
        if (clickedElement.id === "equal") {
            let answer = solve(displayLines);
            pushDisplay(displayLines,answer);
        } else if (clickedElement.classList.contains('number') || clickedElement.classList.contains('operator')) {
            updateDisplayLine(displayLines,clickedElement);
        } else if (clickedElement.id === 'clear') {
            clear(displayLines);
        } else if (clickedElement.id === 'back') {
            erase(displayLines);
        }
    })
})

// --- helper functions ---- 

function updateDisplayLine(displayLineArray,clickedCharacter) {
    let characterValue = clickedCharacter.textContent;
    let expressionString = displayLineArray[0].textContent;
    let expressionArray = expressionString.split('');
    let arrayLength = expressionArray.length;
    let lastAnswer = displayLineArray[1].textContent;
    if (arrayLength === 0 && clickedCharacter.classList.contains('operator')) {
            expressionArray[arrayLength] = lastAnswer;
            expressionArray[arrayLength+1] = characterValue;
    } else {
            expressionArray[arrayLength] = characterValue;
    } 
    expressionString = expressionArray.join('');
    displayLineArray[0].textContent = expressionString;
    return displayLineArray;
}


function solve(displayLineArray) {
    let expressionString = displayLineArray[0].textContent;
    let result = new Function(`return ${expressionString}`) ();
    return result;
}

function pushDisplay(displayLineArray,solution) {
    for(let i = displayLineArray.length-1; i>1; i--) {
        displayLineArray[i].textContent = displayLineArray[i-2].textContent;
    }
    displayLineArray[1].textContent = solution;
    displayLineArray[0].textContent = "";
}

function clear(displayLineArray) {
    displayLineArray[0].textContent = "";
}

function erase(displayLineArray) {
    let expressionArray = displayLineArray[0].textContent.split('');
    if(expressionArray.length === 1) {
        expressionArray[0] = "";
    } else {
        expressionArray = expressionArray.splice(-1,1);
    }
    let expressionString = expressionArray.join('');
    displayLineArray[0].textContent = expressionString;
}