document.querySelectorAll(".dropzone").forEach(zone => {
    zone.addEventListener("dragover", e => {
        e.preventDefault()
    })
    zone.addEventListener("drop", e => {
        e.preventDefault()
        const id = document.querySelector('.task.dragging').dataset.id
        const task = tasks.find(t => t.id === id)

        // BUG 3 (intentional): dropping into "inprogress" sometimes fails
        // because we forget to handle undefined task gracefully
        if (!task) {
            console.error("Task not found for drop:", id)
            return
        }

        task.status = zone.id
        save()
        render()
    })
})