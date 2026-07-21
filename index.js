const input = document.getElementById("input");
const addBtn = document.querySelector(".btn");
const taskList = document.querySelector(".tasklist");

addBtn.addEventListener("click", function () {
    if (input.value === "") return;
    
    // const newdiv = document.createElement(div);
    const newtask = document.createElement("div");
    const edit = document.createElement("button");
    const remove = document.createElement("button");
    const tasks = document.createElement("div");
    newtask.textContent = input.value;
    newtask.classList.add("task");
    edit.classList.add("edit");
    edit.textContent = "Edit";
    edit.addEventListener("click", function () {
        const newinput = document.createElement("input");
        newtask.appendChild(newinput);
    })
    remove.textContent = "Remove";
    remove.classList.add("remove");
    remove.addEventListener("click", function () {
        tasks.remove();
    })
    tasks.classList.add("boxx");
    console.log(newtask);
    tasks.appendChild(newtask);
    // tasks.appendChild(newtask);
    tasks.appendChild(edit);
    tasks.appendChild(remove);
    taskList.appendChild(tasks);
    input.value = "";
});
