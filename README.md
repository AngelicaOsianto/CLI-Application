# Task Manager CLI

A simple Command-Line Interface (CLI) application built using Node.js to demonstrate asynchronous programming with **fs/promises** and **async/await**.  
This project was created for the "Pemrograman Web A" course (Week 10 Assignment).

## Features

1. **Add Task** – Add a new task to the list.  
2. **List Tasks** – Show all tasks with their status (done or not).  
3. **Mark Done** – Mark a task as completed.  
4. **Remove Task** – Delete a task from the list.  

All task data is stored in a local JSON file (`tasks.json`) and handled asynchronously.

## Technologies Used

- Node.js  
- fs/promises (for asynchronous file operations)  
- path (for handling file paths)  
- process.argv (for CLI argument parsing)  

No external libraries are required.
