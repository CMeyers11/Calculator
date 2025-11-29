/* 
Key Criteria:
- Ability to backspace
- Create numbers from button presses
- Update window in real time
- Save up to 10 entries in history
- Calculate when equal is clicked

Pseudocode:
On equal click:
    add event listener for equal button
    run solve function that takes a string as an input and returns the value of the expression
    display the output on the bottom line of the display window, push the previous lines up
    saves the value of the expression as last answer

On number or operator button click:
    If expression array is blank (length =0) 
        Move prior lines up one in the display window   
        if button class is operator, make the first element in the string last answer and the clicked button the second element
        if expression array is not blank, make the clicked button the first element
    Show the current expression in the bottom line of the display window bottom 
On clear click:
    Overwrite expression array as empty array
*/
const buttons = document.querySelectorAll('button');
const numberButtons = document.querySelectorAll('.number');
const numbersAndOperators = document.querySelectorAll('.number','.operator');
const equalsButton = document.querySelector('#equal');
const displayLines = document.querySelectorAll('#display-line');

// Takes pushes the display lines up one, designed to be used after equals is pressed. Display line 1 (position 0) will 
// update after every expression update so no need to have new line as an argument
function pushDisplay(currentDisplayArray) {
    for(let i = currentDisplayArray.length-1; i>0;i--) {
        currentDisplayArray[i].textContent = currentDisplayArray[i-1].textContent;
    }
    currentDisplayArray[0] = "";
}

// Takes an array as an argument, converts to string, and returns the value
function solve(expressionArray) {
    let expressionString = expressionArray.join("");
    let result = new Function(`return ${expressionString}`) ();
    return result;
}

// Takes an element and updates the existing expression array checking if we are updating the last answer or starting fresh
function storeinArray(element,existingArray,lastAnswer) {
    let arrayLength = existingArray.length;
    let elementValue = element.textContent;
    if (arrayLength === 0 && element.classList.contains('operator')) {
            existingArray[arrayLength] = lastAnswer;
            existingArray[arrayLength+1] = elementValue;
    } else {
            existingArray[arrayLength] = elementValue;
    }
    return existingArray;
}

numbersAndOperators.forEach(element => {
    element.addEventListener('click', () => {
        let expressionArray = displayLines[0].textContent.split;
        let lastAnswer = displayLines[1].textContent;
        storeinArray(element,expressionArray,lastAnswer);
    })
})

equalsButton.addEventListener('click', () => {
    let solveResult = solve(expressionArray);
    lastAnswer = solveResult;
    pushDisplay(displayLines);
})




function updateDisplayLine(displayLineArray,clickedCharacter) {
    characterValue = clickedCharacter.textContent;
}

//let example = ["1", "+", "4"];
//alert(solve(example));

/* 
User flow starting from blank:
    Press a number ->  (event listener for click on a number)
        expressionArray updates to contain the number (Function 1: storeInArray)
        displayWindowLine 0 updates with a string showing the expression (Function 2: updateDisplayLine)
    Press equals -> (event listener for click on equals)
        expressionArray is evaluated to return a number (Function 3: solve)
        Display window updates (function 4: pushDisplay)
            displayWindowLine 2 updates with expression from line 0
            displayWindowLine 1 updates with solution
            displayWindowLine 0 is cleared

*/

/*
buttons.foreach(element => {
    element.addEventListener('click', event => {
        let clickedElement = event.target
        if (clickedElement.id === "equal") {
            
        }

    })
}
)
*/