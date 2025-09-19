// CLUMSY GLOBALS
let tasks = JSON.parse(localStorage.getItem("tasks") || "[]")

const form = document.getElementById("taskForm")
const input = document.getElementById("taskTitle")
const priorityInput = document.getElementById("taskPriority")

function createTask(title) {
    return { 
        id: Date.now().toString() + Math.random(), 
        title,
        priority: priorityInput.value,
        status: "todo"
    }
}

function save() {
    localStorage.setItem("tasks", JSON.stringify(tasks))
}

form.onsubmit = e => {
    e.preventDefault()
    const t = createTask(input.value)
    tasks.push(t)
    input.value = ""
    priorityInput.value = "" // Reset to default "Select Priority..."
    save()
    render()
}

render()