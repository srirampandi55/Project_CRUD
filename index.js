const fs = require('fs');
const readline = require('readline');
const filePath = './tasks.json';

if(!fs.existsSync(filePath)){
    fs.writeFileSync(filePath,JSON.stringify([]));
}

const rl=readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function loadTasks(){
    const data=fs.readFileSync(filePath,'utf8');
    return JSON.parse(data);
}

function saveTasks(tasks){
    fs.writeFileSync(filePath,JSON.stringify(tasks,null,2));
}
function displayMenu() {
    console.log("\n--- Vishnu's TO-DO LIST MENU ---");
    console.log('1.View Tasks');
    console.log('2.Add Task');
    console.log('3.Update Task');
    console.log('4.Delete Task');
    console.log('5.Exit');
    rl.question('Choose an option: ', handleMenu);
}

function handleMenu(choice) {
    let tasks = loadTasks();
    switch (choice) {
        case '1':
            if (tasks.length === 0) {
                console.log('\nNo tasks found.');
            } else {
                console.log('\nYour Tasks:');
                tasks.forEach((task, index) => {
                    console.log(`${index + 1}. ${task}`);
                });
            }
            displayMenu();
            break;
        case '2':
            rl.question('Enter new task: ', (task) => {
                tasks.push(task);
                saveTasks(tasks);
                console.log('Task added.');
                displayMenu();
            });
            break;
        case '3':
            rl.question('Enter task number to update: ', (num) => {
                const index = parseInt(num) - 1;
                if (index >= 0 && index < tasks.length) {
                    rl.question('Enter updated task: ', (updatedTask) => {
                        tasks[index] = updatedTask;
                        saveTasks(tasks);
                        console.log('Task updated.');
                        displayMenu();
                    });
                } else {
                    console.log('Invalid task number.');
                    displayMenu();
                }
            });
            break;
        case '4':
            rl.question('Enter task number to delete: ', (num) => {
                const index = parseInt(num) - 1;
                if (index >= 0 && index < tasks.length) {
                    tasks.splice(index, 1);
                    saveTasks(tasks);
                    console.log('Task deleted.');
                } else {
                    console.log('Invalid task number.');
                }
                displayMenu();
            });
            break;
        case '5':
            console.log('Goodbye!');
            rl.close();
            break;

        default:
            console.log('Invalid choice.');
            displayMenu();
            break;
    }
}

displayMenu();
