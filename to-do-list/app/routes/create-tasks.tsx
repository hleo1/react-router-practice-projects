import type { Route } from "./+types/create-tasks";
import { Form} from "react-router";

import { db } from "../src/db"

export async function action({
    request,
}: Route.ActionArgs) {
    let formData = await request.formData();
    let title = String(formData.get("title"));
    let description = String(formData.get("description"));
    let todolist = db.getInstance();
    let newtodolist = todolist.addToDoList(title, description)
    return newtodolist;
}

export default function CreateTasks({actionData} : Route.ComponentProps) {
    return (<>
    <h1>Create To Do List</h1>

    <Form method="post">
        <input type="text" name="title"/>
        <input type="text" name="description"/>
        <button type="submit">Submit</button>
    </Form>

    {actionData ? (
        <p>{actionData.title} updated</p>
      ) : null}

    
    </>)
}