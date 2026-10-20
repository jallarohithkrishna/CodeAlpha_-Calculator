class Calculator {
    constructor(previousOperandTextElement, currentOperandTextElement) {
        this.previousOperandTextElement = previousOperandTextElement;
        this.currentOperandTextElement = currentOperandTextElement;
        this.clear();
    }

    clear() {
        this.currentOperand = '0';
        this.previousOperand = '';
        this.operation = undefined;
    }

    delete() {
        if (this.currentOperand === '0') return;
        this.currentOperand = this.currentOperand.toString().slice(0, -1);
        if (this.currentOperand === '') {
            this.currentOperand = '0';
        }
    }

    appendNumber(number) {
        if (number === '.' && this.currentOperand.includes('.')) return;
        if (this.currentOperand === '0' && number !== '.') {
            this.currentOperand = number.toString();
        } else {
            this.currentOperand = this.currentOperand.toString() + number.toString();
        }
    }

    chooseOperation(operation) {
        if (this.currentOperand === '0' && this.previousOperand === '') return;
        if (this.previousOperand !== '') {
            this.compute();
        }
        
        let displayOp = operation;
        if (operation === '*') displayOp = '×';
        if (operation === '/') displayOp = '÷';
        if (operation === '-') displayOp = '−';

        this.operation = displayOp;
        this.previousOperand = this.currentOperand;
        this.currentOperand = '0';
    }

    compute() {
        let computation;
        const prev = parseFloat(this.previousOperand);
        const current = parseFloat(this.currentOperand);
        
        if (isNaN(prev) || isNaN(current)) return;
        
        switch (this.operation) {
            case '+':
                computation = prev + current;
                break;
            case '−':
            case '-':
                computation = prev - current;
                break;
            case '×':
            case '*':
                computation = prev * current;
                break;
            case '÷':
            case '/':
                if (current === 0) {
                    alert("Cannot divide by zero");
                    this.clear();
                    return;
                }
                computation = prev / current;
                break;
            default:
                return;
        }
        
        computation = Math.round(computation * 10000000000) / 10000000000;
        
        this.currentOperand = computation.toString();
        this.operation = undefined;
        this.previousOperand = '';
    }

    getDisplayNumber(number) {
        const stringNumber = number.toString();
        const integerDigits = parseFloat(stringNumber.split('.')[0]);
        const decimalDigits = stringNumber.split('.')[1];
        
        let integerDisplay;
        if (isNaN(integerDigits)) {
            integerDisplay = '';
        } else {
            integerDisplay = integerDigits.toLocaleString('en', { maximumFractionDigits: 0 });
        }
        
        if (decimalDigits != null) {
            return `${integerDisplay}.${decimalDigits}`;
        } else {
            return integerDisplay;
        }
    }

    updateDisplay() {
        if (this.currentOperand === '0' && this.previousOperand === '') {
            this.currentOperandTextElement.innerText = '0';
        } else {
            this.currentOperandTextElement.innerText = this.getDisplayNumber(this.currentOperand);
        }

        if (this.operation != null) {
            this.previousOperandTextElement.innerText = 
                `${this.getDisplayNumber(this.previousOperand)} ${this.operation}`;
        } else {
            this.previousOperandTextElement.innerText = '';
        }

        const currentLen = this.currentOperand.length;
        if (currentLen > 12) {
            this.currentOperandTextElement.style.fontSize = '1.6rem';
        } else if (currentLen > 8) {
            this.currentOperandTextElement.style.fontSize = '2.1rem';
        } else {
            this.currentOperandTextElement.style.fontSize = '2.75rem';
        }
    }
}

const numberButtons = document.querySelectorAll('[data-number]');
const operationButtons = document.querySelectorAll('[data-operation]');
const equalsButton = document.querySelector('[data-action="equals"]');
const deleteButton = document.querySelector('[data-action="delete"]');
const clearButton = document.querySelector('[data-action="clear"]');
const previousOperandTextElement = document.getElementById('previous-operand');
const currentOperandTextElement = document.getElementById('current-operand');

const calculator = new Calculator(previousOperandTextElement, currentOperandTextElement);

numberButtons.forEach(button => {
    button.addEventListener('click', () => {
        calculator.appendNumber(button.innerText);
        calculator.updateDisplay();
        buttonAnimation(button);
    });
});

operationButtons.forEach(button => {
    button.addEventListener('click', () => {
        calculator.chooseOperation(button.innerText);
        calculator.updateDisplay();
        buttonAnimation(button);
    });
});

equalsButton.addEventListener('click', button => {
    calculator.compute();
    calculator.updateDisplay();
    buttonAnimation(equalsButton);
});

clearButton.addEventListener('click', button => {
    calculator.clear();
    calculator.updateDisplay();
    buttonAnimation(clearButton);
});

deleteButton.addEventListener('click', button => {
    calculator.delete();
    calculator.updateDisplay();
    buttonAnimation(deleteButton);
});

document.addEventListener('mousedown', () => {
    document.querySelector('.calculator').classList.remove('keyboard-active');
});

document.addEventListener('keydown', e => {
    document.querySelector('.calculator').classList.add('keyboard-active');
    let buttonToAnimate = null;

    if (/^[0-9]$/.test(e.key) || e.key === '.') {
        calculator.appendNumber(e.key);
        buttonToAnimate = document.querySelector(`[data-number="${e.key}"]`);
    }
    
    if (e.key === '+' || e.key === '-' || e.key === '*' || e.key === '/') {
        calculator.chooseOperation(e.key);
        const opSymbol = e.key === '*' ? '×' : e.key === '/' ? '÷' : e.key === '-' ? '−' : '+';
        buttonToAnimate = document.querySelector(`[data-operation="${opSymbol}"]`);
    }
    
    if (e.key === 'Enter' || e.key === '=') {
        e.preventDefault();
        calculator.compute();
        buttonToAnimate = equalsButton;
    }
    
    if (e.key === 'Backspace') {
        calculator.delete();
        buttonToAnimate = deleteButton;
    }
    
    if (e.key === 'Escape') {
        calculator.clear();
        buttonToAnimate = clearButton;
    }

    calculator.updateDisplay();
    
    if (buttonToAnimate) {
        buttonAnimation(buttonToAnimate);
    }
});

function buttonAnimation(buttonElement) {
    buttonElement.classList.add('active-anim');
    buttonElement.style.transform = 'scale(0.95)';
    
    setTimeout(() => {
        buttonElement.classList.remove('active-anim');
        buttonElement.style.transform = '';
    }, 100);
}
