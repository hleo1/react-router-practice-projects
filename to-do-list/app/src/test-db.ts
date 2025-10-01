import { db } from "./db";

let todo = new db();

console.log(todo.getCompleteToDoList())