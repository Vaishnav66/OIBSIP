let tasks =
JSON.parse(
localStorage.getItem("tasks")
) || [];

function saveTask(){

    let title =
    document.getElementById("title")
    .value.trim();

    let description =
    document.getElementById("description")
    .value.trim();

    if(title === "" || description === ""){

        alert(
        "Please fill all fields"
        );

        return;
    }

    tasks.push({

        title,
        description

    });

    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );

    document.getElementById("title").value = "";
    document.getElementById("description").value = "";

    displayTasks();
}

function displayTasks(){

    let taskList =
    document.getElementById("taskList");

    taskList.innerHTML = "";

    tasks.forEach((task,index)=>{

        taskList.innerHTML +=

        `
        <div class="task-card">

            <div>
                ${task.title}
            </div>

            <div>
                ${task.description}
            </div>

            <button
                class="delete-btn"
                onclick="deleteTask(${index})">
                X
            </button>

        </div>
        `;
    });
}

function deleteTask(index){

    tasks.splice(index,1);

    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );

    displayTasks();
}

displayTasks();