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
const numberButtons = document.querySelectorAll('.number');
const numbersAndOperators = document.querySelectorAll('.number','.operator');
let expressionArray = [];
let expressionString = "";
let lastAnswer = "";
// Takes an array as an argument, converts to string, and returns the value


function solve(expressionArray) {
    let expressionString = expressionArray.join("");
    let result = new Function(`return ${expressionString}`) ();
    return [result, expressionString];
}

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
        storeinArray(element,expressionArray,lastAnswer)
    })

})

//let example = ["1", "+", "4"];
//alert(solve(example));