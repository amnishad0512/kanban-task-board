# Kanban Task Board

## Why you structured the code into render/storage/dragdrop modules.

I split the code into three files to make it easier to work with. Each file handles a specific part of the functionality:

storage.js takes care of saving and loading tasks. 

render.js handles how tasks look on the screen.

dragdrop.js manages moving tasks between columns.

## How you ensure only changed DOM elements are updated (not full re-renders).

To avoid full re-renders, I keep track of task changes using their IDs. When a task is updated (like moving it to a new column), I find its existing DOM element and only update that specific element's properties. For deleting, I remove just the specific task element. For adding, I only create and insert the new task element. This way, unchanged tasks on the screen stay the same and don't need to be redrawn.

## One additional feature you would add next, and a short explanation of how you'd implement it.

I will Implement due dates to tasks. This would be pretty straightforward - add a date picker when creating tasks, store the date with each task, and sort tasks by both priority and due date. This would help people track when things need to be done, not just what needs to be done.

