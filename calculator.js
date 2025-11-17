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

let keyEntry;
document.addEventListener("keydown", (e) => {
    switch (e.key) {
        case "0":  keyEntry = "0"; break;
        case "1":  keyEntry = "1"; break;
        case "2":  keyEntry = "2"; break;
        case "3":  keyEntry = "3"; break;
        case "4":  keyEntry = "4"; break;
        case "5":  keyEntry = "5"; break;
        case "6":  keyEntry = "6"; break;
        case "7":  keyEntry = "7"; break;
        case "8":  keyEntry = "8"; break;
        case "9":  keyEntry = "9"; break;
        case ",":  keyEntry = "."; break;
        case "*":  keyEntry = "*"; break;
        case "+":  keyEntry = "+"; break;
        case "-":  keyEntry = "-"; break;
        case "/":  keyEntry = "/"; break;
        default:   keyEntry = null;
    }

    if (e.key === "Enter") {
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
    };
    
    if (["0","1","2","3","4","5","6","7","8","9",","].includes(e.key)) {
        if ((currentNumber.textContent === "0") || shouldResetDisplay) {
            (e.key === ",") ? currentNumber.textContent = "0." : currentNumber.textContent = keyEntry;
            shouldResetDisplay = false;
        } else if (!(e.key === "," && currentNumber.textContent.includes("."))) {
            currentNumber.textContent = currentNumber.textContent + keyEntry;
        }
    }

    if (["*","+","-","/"].includes(e.key)) {
       if (memory.textContent === "*5318008*" || memory.textContent === "Didn't your parents teach you not to divide by zero" || stored.length === 0) {
            stored = [(+currentNumber.textContent), (keyEntry)]; 
            shouldResetDisplay = false;
            currentNumber.textContent = "0";
            memory.textContent = stored[0] + " " + stored[1];
        } else {
            stored = [operate(stored[1],stored[0],+currentNumber.textContent),(keyEntry)];
            shouldResetDisplay = false;
            currentNumber.textContent = "0";
            memory.textContent = stored[0] + " " + stored[1]; 
        }  
    }

    if (e.key === "Backspace") {
        if (!(currentNumber.textContent === "0")) {
        if (!(currentNumber.textContent.length === 1)) {
            currentNumber.textContent = currentNumber.textContent.slice(0,-1)
        } else currentNumber.textContent = "0";
    }
    }

    if (e.key === "Delete") {
        stored = [];
        currentNumber.textContent = "0";
        memory.textContent = "*5318008*";
        shouldResetDisplay = false;
    }
})