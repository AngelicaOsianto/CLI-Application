// index.js
import { addTask, listTasks, markDone, removeTask } from "./tasks.js";

const args = process.argv.slice(2);
const command = args[0];

async function main() {
  switch (command) {
    case "add":
      const name = args.slice(1).join(" ");
      if (!name) return console.log("Masukkan nama tugas!");
      await addTask(name);
      break;

    case "list":
      await listTasks();
      break;

    case "done":
      const doneId = args[1];
      if (!doneId) return console.log("Masukkan ID tugas!");
      await markDone(doneId);
      break;

    case "remove":
      const removeId = args[1];
      if (!removeId) return console.log("Masukkan ID tugas!");
      await removeTask(removeId);
      break;

    default:
      console.log(`
Gunakan perintah:
  node index.js add "Nama Tugas"
  node index.js list
  node index.js done <id>
  node index.js remove <id>
      `);
  }
}

main();
