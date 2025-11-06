// tasks.js
import { promises as fs } from "fs";
import path from "path";

const filePath = path.resolve("./tasks.json");

// Membaca semua tugas
export async function getTasks() {
  try {
    const data = await fs.readFile(filePath, "utf-8");
    return JSON.parse(data);
  } catch (error) {
    console.error("Gagal membaca file tasks.json:", error);
    return [];
  }
}

// Menulis ke file
async function saveTasks(tasks) {
  await fs.writeFile(filePath, JSON.stringify(tasks, null, 2));
}

// Menambah tugas baru
export async function addTask(name) {
  const tasks = await getTasks();
  const newTask = {
    id: tasks.length + 1,
    name,
    done: false,
  };
  tasks.push(newTask);
  await saveTasks(tasks);
  console.log(`[+] Tugas ditambahkan: "${name}" (ID: ${newTask.id})`);
}

// Melihat daftar tugas
export async function listTasks() {
  const tasks = await getTasks();
  console.log("\nDAFTAR TUGAS");
  if (tasks.length === 0) return console.log("(belum ada tugas)\n");

  tasks.forEach((task) => {
    const status = task.done ? "(Selesai)" : "(Belum Selesai)";
    console.log(`[${task.id}] ${task.name} ${status}`);
  });
}

// Menandai tugas selesai
export async function markDone(id) {
  const tasks = await getTasks();
  const task = tasks.find((t) => t.id === parseInt(id));
  if (!task) return console.log("Tugas tidak ditemukan.");

  task.done = true;
  await saveTasks(tasks);
  console.log(`Tugas ditandai selesai: "${task.name}"`);
}

// Menghapus tugas
export async function removeTask(id) {
  let tasks = await getTasks();
  const task = tasks.find((t) => t.id === parseInt(id));
  if (!task) return console.log("Tugas tidak ditemukan.");

  tasks = tasks.filter((t) => t.id !== parseInt(id));
  await saveTasks(tasks);
  console.log(`[-] Tugas dengan ID ${id} telah dihapus.`);
}
