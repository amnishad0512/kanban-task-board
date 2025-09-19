// CLUMSY GLOBALS
let tasks = JSON.parse(localStorage.getItem("tasks") || "[]")

const form = document.getElementById("taskForm")
const input = document.getElementById("taskTitle")

// BUG 1: IDs collide if two tasks added quickly
function createTask(title) {
    return { id: Date.now().toString(), title, status: "todo" }
}

function save() {
    localStorage.setItem("tasks", JSON.stringify(tasks))
}

console.log(form)

form.onsubmit = e => {
    e.preventDefault()
    const t = createTask(input.value)
    tasks.push(t)
    input.value = ""
    save()
    render()
}

render()
