export interface ToDoList {
    id: number;
    title: string, 
    description: string, 
    lastedited: string,
    checked: boolean
}

export class db {
    private static instance: db;    
    todolist: ToDoList [];
    curr_id: number;

    constructor() {
        this.curr_id = 1;
        this.todolist = [];
    }

    static getInstance(): db {
        if (!db.instance) {
            db.instance = new db();
        }
        return db.instance;
    }

    getCompleteToDoList() {
        return (this.todolist);
    }

    addToDoList(title: string, description: string): ToDoList {
        let newToDoList: ToDoList = {
            title: title , 
            description: description,
            lastedited: new Date().toString(),
            checked: false,
            id: this.curr_id++
        }
        this.todolist.push(newToDoList);
        return newToDoList
    }

    editToDoList(id: number, title: string, description: string, checked: boolean): ToDoList {
        this.todolist = this.todolist.filter(elem => elem.id !== id);
        let editedToDoList = { 
            id: id,
            title: title, 
            description: description, 
            checked: checked, 
            lastedited: new Date().toString(),
        }
        this.todolist.push(editedToDoList);
        return editedToDoList
    }
}