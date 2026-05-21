
const inputText = document.getElementById('input-text');

const addBtn = document.getElementById('add-Btn');

const todoItems = document.getElementById('todo-items');

addBtn.addEventListener('click', function () {
    const value = inputText.value;

    const li = document.createElement('li');
    li.innerText = value;
    li.style.display = 'flex';
    li.style.justifyContent = 'space-between';
    li.style.alignItems = 'center';
    li.style.padding = '8px';
    li.style.backgroundColor = 'green';
    li.style.marginBottom = '8px';

    todoItems.appendChild(li);
    inputText.value = '';

    //del button to delete li element
    const delButton = document.createElement('button');
    delButton.innerText = 'X';
    delButton.style.color = 'white';
    delButton.style.padding = '6px 10px';
    delButton.style.marginLeft = '10px';
    delButton.style.borderRadius = '4px';
    delButton.style.cursor = 'pointer';

    li.appendChild(delButton);

    delButton.addEventListener('click', function () {
        li.remove();
    })

})