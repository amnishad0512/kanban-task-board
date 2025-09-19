function render() {
    document.querySelectorAll(".dropzone").forEach(z => z.innerHTML = "")
    
    const priorities = { high: 3, medium: 2, low: 1 }
    const sortedTasks = [...tasks].sort((a, b) => priorities[b.priority] - priorities[a.priority])
    
    sortedTasks.forEach(task => {
        const div = document.createElement("div")
        div.className = "task"
        div.textContent = `${task.title} (${task.priority})`
        div.draggable = true
        div.dataset.id = task.id
        div.dataset.status = task.status

        // Delete button (BUG 2: sometimes deletes wrong task)
        const btn = document.createElement("button")
        btn.textContent = "x"
        btn.onclick = () => {
            tasks = tasks.filter(t => t.id !== task.id) // loses sync if IDs collided
            save()
            render()
        }
        div.appendChild(btn)

        div.addEventListener("dragstart", e => {
            div.classList.add("dragging")
            e.dataTransfer.setData("text/plain", task.id)
        })
        div.addEventListener("dragend", () => div.classList.remove("dragging"))

        document.getElementById(task.status).appendChild(div)
    })
}