let result = document.getElementById('result');

function clearResult() {
    result.value = '0';
}

function backspace() {
    if (result.value === 'Error' || result.value === '¡ESTO ES BOCA!') {
        clearResult();
        return;
    }
    result.value = result.value.slice(0, -1);
    if (result.value === '') {
        result.value = '0';
    }
}

function addToResult(value) {
    if (result.value === 'Error' || result.value === '¡ESTO ES BOCA!') {
        result.value = '';
    }
    if (result.value === '0' && value !== '.') {
        result.value = '';
    }
    result.value += value;
}

function calculate() {
    try {
        // Replace 'x' with '*' for evaluation if user somehow inputs it,
        // though buttons send '*' directly.
        // Also handle cases where user might try to execute code.
        // For a simple calculator, we can use a safer parser or regex validation.
        // Here we'll stick to basic validation.

        let expression = result.value;

        // Basic validation: only allow numbers, operators, and decimal points
        if (!/^[0-9+\-*/.() ]+$/.test(expression)) {
            throw new Error("Invalid characters");
        }

        // Evaluate the expression
        // Using Function constructor as a slightly safer alternative to direct eval
        // in some contexts, but regex above handles the security mainly.
        let finalResult = new Function('return ' + expression)();

        if (!isFinite(finalResult) || isNaN(finalResult)) {
            result.value = 'Error';
            return;
        }

        // Easter egg for 7
        if (finalResult === 7) {
            result.value = '¡ESTO ES BOCA!';
            playBocaSound();
        } else {
            result.value = finalResult;
        }

    } catch (error) {
        result.value = 'Error';
    }
}

function playBocaSound() {
    // Optional: could play a sound if we had one.
    // Since we don't have a new audio file, we just show the message.
    // Or we could try to play the video sound?
    // The video is already playing.
}

// Keyboard support
document.addEventListener('keydown', function(event) {
    const key = event.key;

    if (/[0-9]/.test(key)) {
        addToResult(key);
    } else if (['+', '-', '*', '/'].includes(key)) {
        addToResult(key);
    } else if (key === '.') {
        addToResult('.');
    } else if (key === 'Enter' || key === '=') {
        event.preventDefault(); // Prevent form submission if inside form
        calculate();
    } else if (key === 'Backspace') {
        backspace();
    } else if (key === 'Escape') {
        clearResult();
    }
});
