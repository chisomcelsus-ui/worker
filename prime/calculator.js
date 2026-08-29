const expressionDisplay = document.getElementById('expressionDisplay');
const resultDisplay = document.getElementById('resultDisplay');
const memoryIndicator = document.getElementById('memoryIndicator');
const angleToggle = document.getElementById('angleToggle');
const angleLabel = angleToggle.querySelector('.angle-label');

let expression = '';
let lastResult = '0';
let memory = 0;
let hasMemory = false;
let useRadians = false;
let justEvaluated = false;

const MAX_FACTORIAL = 170;
const DISPLAY_PRECISION = 12;

function formatNumber(value) {
    if (!Number.isFinite(value)) {
        return String(value);
    }

    if (Math.abs(value) >= 1e14 || (Math.abs(value) < 1e-9 && value !== 0)) {
        return value.toExponential(8).replace(/\.?0+e/, 'e');
    }

    const rounded = Number.parseFloat(value.toPrecision(DISPLAY_PRECISION));
    const str = Object.is(rounded, -0) ? '0' : String(rounded);
    return str.includes('.') ? str.replace(/\.?0+$/, '') : str;
}

function updateDisplay(errorMessage = null) {
    expressionDisplay.textContent = expression || '\u00a0';

    if (errorMessage) {
        resultDisplay.textContent = errorMessage;
        resultDisplay.classList.add('error');
        return;
    }

    resultDisplay.classList.remove('error');

    if (!expression) {
        resultDisplay.textContent = lastResult;
        return;
    }

    try {
        const preview = evaluateExpression(expression, { preview: true });
        resultDisplay.textContent = formatNumber(preview);
    } catch {
        resultDisplay.textContent = lastResult;
    }
}

function updateMemoryIndicator() {
    memoryIndicator.hidden = !hasMemory;
}

function setAngleMode(radians) {
    useRadians = radians;
    angleToggle.setAttribute('aria-pressed', String(radians));
    angleLabel.textContent = radians ? 'RAD' : 'DEG';
    updateDisplay();
}

function insertText(text) {
    if (justEvaluated && /^[\d.(πe]/.test(text)) {
        expression = '';
    }
    justEvaluated = false;
    expression += text;
    updateDisplay();
}

function insertFunction(name) {
    if (justEvaluated) {
        expression = '';
        justEvaluated = false;
    }
    expression += `${name}(`;
    updateDisplay();
}

function clearAll() {
    expression = '';
    justEvaluated = false;
    updateDisplay();
}

function backspace() {
    if (justEvaluated) {
        expression = '';
        justEvaluated = false;
    } else if (expression.length > 0) {
        expression = expression.slice(0, -1);
    }
    updateDisplay();
}

function insertFactorial() {
    if (justEvaluated) {
        expression = `${lastResult}!`;
        justEvaluated = false;
    } else if (expression) {
        expression += '!';
    } else {
        expression = `${lastResult}!`;
    }
    updateDisplay();
}

function getCurrentValue() {
    if (expression) {
        return evaluateExpression(expression);
    }
    return Number.parseFloat(lastResult) || 0;
}

function memoryClear() {
    memory = 0;
    hasMemory = false;
    updateMemoryIndicator();
}

function memoryRecall() {
    const value = formatNumber(memory);
    if (justEvaluated || !expression) {
        expression = value;
    } else {
        expression += value;
    }
    justEvaluated = false;
    updateDisplay();
}

function memoryAdd() {
    try {
        memory += getCurrentValue();
        hasMemory = true;
        updateMemoryIndicator();
    } catch {
        updateDisplay('Error');
    }
}

function memorySubtract() {
    try {
        memory -= getCurrentValue();
        hasMemory = true;
        updateMemoryIndicator();
    } catch {
        updateDisplay('Error');
    }
}

function equals() {
    if (!expression) {
        return;
    }

    try {
        const result = evaluateExpression(expression);
        expressionDisplay.textContent = `${expression} =`;
        lastResult = formatNumber(result);
        resultDisplay.textContent = lastResult;
        resultDisplay.classList.remove('error');
        expression = '';
        justEvaluated = true;
    } catch (error) {
        updateDisplay(error.message || 'Error');
        justEvaluated = false;
    }
}

function tokenize(input) {
    const tokens = [];
    let i = 0;

    while (i < input.length) {
        const char = input[i];

        if (/\s/.test(char)) {
            i += 1;
            continue;
        }

        if (/[\d.]/.test(char)) {
            let num = char;
            i += 1;
            while (i < input.length && /[\d.]/.test(input[i])) {
                num += input[i];
                i += 1;
            }
            if ((num.match(/\./g) || []).length > 1) {
                throw new Error('Invalid number');
            }
            tokens.push({ type: 'number', value: Number.parseFloat(num) });
            continue;
        }

        if ('+-*/^(),!'.includes(char)) {
            tokens.push({ type: char === '!' ? 'postfix' : 'operator', value: char });
            i += 1;
            continue;
        }

        const rest = input.slice(i);
        const fnMatch = rest.match(/^(sin|cos|tan|log|ln|sqrt)\b/);
        if (fnMatch) {
            tokens.push({ type: 'function', value: fnMatch[1] });
            i += fnMatch[1].length;
            continue;
        }

        if (rest.startsWith('π')) {
            tokens.push({ type: 'number', value: Math.PI });
            i += 1;
            continue;
        }

        if (rest.startsWith('e') && !/^e\d/.test(rest)) {
            tokens.push({ type: 'number', value: Math.E });
            i += 1;
            continue;
        }

        throw new Error('Invalid expression');
    }

    return tokens;
}

function toRadians(value) {
    return useRadians ? value : (value * Math.PI) / 180;
}

function factorial(n) {
    if (!Number.isInteger(n) || n < 0) {
        throw new Error('Invalid factorial');
    }
    if (n > MAX_FACTORIAL) {
        throw new Error('Overflow');
    }
    if (n <= 1) {
        return 1;
    }
    let result = 1;
    for (let i = 2; i <= n; i += 1) {
        result *= i;
    }
    return result;
}

function applyFunction(name, arg) {
    switch (name) {
        case 'sin':
            return Math.sin(toRadians(arg));
        case 'cos':
            return Math.cos(toRadians(arg));
        case 'tan': {
            const rad = toRadians(arg);
            const cos = Math.cos(rad);
            if (Math.abs(cos) < 1e-12) {
                throw new Error('Undefined');
            }
            return Math.tan(rad);
        }
        case 'log':
            if (arg <= 0) {
                throw new Error('Invalid log');
            }
            return Math.log10(arg);
        case 'ln':
            if (arg <= 0) {
                throw new Error('Invalid ln');
            }
            return Math.log(arg);
        case 'sqrt':
            if (arg < 0) {
                throw new Error('Invalid √');
            }
            return Math.sqrt(arg);
        default:
            throw new Error('Unknown function');
    }
}

function parseExpression(tokens) {
    let index = 0;

    function peek() {
        return tokens[index];
    }

    function consume(expected) {
        const token = tokens[index];
        if (!token || (expected && token.value !== expected)) {
            throw new Error('Invalid expression');
        }
        index += 1;
        return token;
    }

    function parsePrimary() {
        const token = peek();

        if (!token) {
            throw new Error('Invalid expression');
        }

        if (token.type === 'number') {
            consume();
            let value = token.value;

            while (peek()?.value === '!') {
                consume('!');
                value = factorial(value);
            }

            return value;
        }

        if (token.type === 'function') {
            const fn = token.value;
            consume();
            consume('(');
            const arg = parseExpression();
            consume(')');
            return applyFunction(fn, arg);
        }

        if (token.value === '(') {
            consume('(');
            const value = parseExpression();
            consume(')');

            let result = value;
            while (peek()?.value === '!') {
                consume('!');
                result = factorial(result);
            }
            return result;
        }

        if (token.value === '-') {
            consume('-');
            return -parsePrimary();
        }

        if (token.value === '+') {
            consume('+');
            return parsePrimary();
        }

        throw new Error('Invalid expression');
    }

    function parsePower() {
        let left = parsePrimary();

        while (peek()?.value === '^') {
            consume('^');
            const right = parsePrimary();
            left = left ** right;
        }

        return left;
    }

    function parseTerm() {
        let left = parsePower();

        while (peek()?.value === '*' || peek()?.value === '/') {
            const op = consume().value;
            const right = parsePower();
            if (op === '*') {
                left *= right;
            } else {
                if (right === 0) {
                    throw new Error('Division by zero');
                }
                left /= right;
            }
        }

        return left;
    }

    function parseExpression() {
        let left = parseTerm();

        while (peek()?.value === '+' || peek()?.value === '-') {
            const op = consume().value;
            const right = parseTerm();
            left = op === '+' ? left + right : left - right;
        }

        return left;
    }

    const result = parseExpression();
    if (index !== tokens.length) {
        throw new Error('Invalid expression');
    }
    return result;
}

function evaluateExpression(input, { preview = false } = {}) {
    const normalized = input
        .replace(/×/g, '*')
        .replace(/÷/g, '/')
        .replace(/−/g, '-')
        .replace(/√\(/g, 'sqrt(');

    if (!normalized.trim()) {
        throw new Error('Empty');
    }

    const tokens = tokenize(normalized);
    const result = parseExpression(tokens);

    if (!Number.isFinite(result)) {
        throw new Error('Undefined');
    }

    if (!preview && Math.abs(result) > Number.MAX_VALUE) {
        throw new Error('Overflow');
    }

    return result;
}

function handleAction(action) {
    switch (action) {
        case 'clear':
            clearAll();
            break;
        case 'backspace':
            backspace();
            break;
        case 'equals':
            equals();
            break;
        case 'factorial':
            insertFactorial();
            break;
        case 'mc':
            memoryClear();
            break;
        case 'mr':
            memoryRecall();
            break;
        case 'm-plus':
            memoryAdd();
            break;
        case 'm-minus':
            memorySubtract();
            break;
        default:
            break;
    }
}

document.querySelectorAll('.key').forEach((button) => {
    button.addEventListener('click', () => {
        const action = button.dataset.action;
        const insert = button.dataset.insert;
        const fn = button.dataset.fn;

        if (action) {
            handleAction(action);
        } else if (fn) {
            insertFunction(fn);
        } else if (insert) {
            insertText(insert);
        }
    });
});

angleToggle.addEventListener('click', () => {
    setAngleMode(!useRadians);
});

document.addEventListener('keydown', (event) => {
    const key = event.key;

    if (key === 'Enter' || key === '=') {
        event.preventDefault();
        equals();
        return;
    }

    if (key === 'Escape') {
        event.preventDefault();
        clearAll();
        return;
    }

    if (key === 'Backspace') {
        event.preventDefault();
        backspace();
        return;
    }

    if (/^\d$/.test(key)) {
        event.preventDefault();
        insertText(key);
        return;
    }

    if (key === '.') {
        event.preventDefault();
        insertText('.');
        return;
    }

    if ('+-*/^()'.includes(key)) {
        event.preventDefault();
        insertText(key);
        return;
    }

    if (key === '!') {
        event.preventDefault();
        insertFactorial();
    }
});

document.querySelectorAll('.key').forEach((button) => {
    let glowTimeout;

    const triggerTapGlow = () => {
        clearTimeout(glowTimeout);
        button.classList.remove('tap-glow');
        void button.offsetWidth;
        button.classList.add('tap-glow');
        glowTimeout = setTimeout(() => button.classList.remove('tap-glow'), 400);
    };

    button.addEventListener('pointerdown', triggerTapGlow);
});

updateDisplay();
