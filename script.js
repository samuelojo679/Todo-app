const input = document.getElementById('input');
const display = document.getElementById('display');
const enterButton = document.getElementById('enter-button');

function show() {
    const userInput = input.value.trim();

    if (!userInput) {
        input.focus();
        return;
    }

    const task = document.createElement('p');
    task.textContent = userInput;
    display.appendChild(task);
    input.value = '';
    input.focus();
}

enterButton.addEventListener('click', show);
input.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
        show();
    }
});
