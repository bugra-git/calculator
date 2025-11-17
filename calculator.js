function add(a,b) {
	return a+b;
};

function subtract(a,b) {
	return a-b;
};

function multiply(a,b) {
    return a*b;
};

function divide(a,b) {
    return a / b;
};

function operate(operator,num1,num2) {
    switch (operator) {
        case "+":
            return add(num1,num2);
        case "-":
            return subtract(num1,num2);
        case "*":
            return multiply(num1,num2);
        case "/":
            return divide(num1,num2);
    }
}

const dig = document.querySelectorAll(".digit");
const oper = document.querySelectorAll(".operator");
let stored = [];
let shouldResetDisplay = false;

dig.forEach(addDigit);
oper.forEach(selectOperator);

returner.addEventListener("click",() => {
    if (stored.length > 0) {
        stored.push(+currentNumber.textContent);
        currentNumber.textContent = operate(stored[1],stored[0],stored[2]);
        memory.textContent = stored[0] + " " + stored[1] + " " + stored[2] + " " + "=";
        stored = [];
        shouldResetDisplay = true;
    }
    if (!isFinite(Number(currentNumber.textContent))) {
        stored = [];
        currentNumber.textContent = "0";
        memory.textContent = "Didn't your parents teach you not to divide by zero";
    }
});

function addDigit(item) {
    item.addEventListener("click",() => {
        if ((currentNumber.textContent === "0") || shouldResetDisplay) {
            (item.textContent === ".") ? currentNumber.textContent = "0." : currentNumber.textContent = item.textContent;
            shouldResetDisplay = false;
        } else if (!(item.textContent === "." && currentNumber.textContent.includes("."))) {
            currentNumber.textContent = currentNumber.textContent + item.textContent;
        }
    })
}

function selectOperator(item) {
    item.addEventListener("click",() => {
        if (memory.textContent === "*5318008*" || memory.textContent === "Didn't your parents teach you not to divide by zero" || stored.length === 0) {
            stored = [(+currentNumber.textContent), (item.textContent)]; 
            shouldResetDisplay = false;
            currentNumber.textContent = "0";
            memory.textContent = stored[0] + " " + stored[1];
        } else {
            stored = [operate(stored[1],stored[0],+currentNumber.textContent),(item.textContent)];
            shouldResetDisplay = false;
            currentNumber.textContent = "0";
            memory.textContent = stored[0] + " " + stored[1]; 
        } 
    })
}

cleanAll.addEventListener("click",() => {
    stored = [];
    currentNumber.textContent = "0";
    memory.textContent = "*5318008*";
    shouldResetDisplay = false;
})

cleanLast.addEventListener("click",() => {
    if (!(currentNumber.textContent === "0")) {
        if (!(currentNumber.textContent.length === 1)) {
            currentNumber.textContent = currentNumber.textContent.slice(0,-1)
        } else currentNumber.textContent = "0";
    }
});