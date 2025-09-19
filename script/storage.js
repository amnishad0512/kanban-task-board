// CLUMSY GLOBALS
let tasks = JSON.parse(localStorage.getItem("tasks") || "[]")

const form = document.getElementById("taskForm")
const input = document.getElementById("taskTitle")

function createTask(title) {
    return { id: Date.now().toString() + Math.random(), title, status: "todo" }
}

function save() {
    localStorage.setItem("tasks", JSON.stringify(tasks))
}

form.onsubmit = e => {
    e.preventDefault()
    const t = createTask(input.value)
    tasks.push(t)
    input.value = ""
    save()
    render()
}

render()