const taskInput = document.getElementById('taskInput');
const taskList = document.getElementById('taskList');

function addTask(){
    const task = taskInput.value;
    if(task === ""){
        return;
    }

    const li = document.createElement('li');
    li.textContent = task;
    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = " Delete";
    deleteBtn.addEventListener("click", 
        function(){
            li.remove();
        }
    );
    li.appendChild(deleteBtn);
    taskList.appendChild(li);
    taskInput.value = ''; 
}