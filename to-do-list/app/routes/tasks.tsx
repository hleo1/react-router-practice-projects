import type { Route } from "./+types/tasks"
import { db } from "../src/db"

export async function loader({params} : Route.LoaderArgs) {
    const todolist = db.getInstance();
    return todolist.getCompleteToDoList();
}

export default function Tasks({loaderData}: Route.ComponentProps) {
    const todolist = loaderData;
    return (
        <div className="flex gap-10">
            {todolist.map((elem, i: number) => (
                <>
                <div key={i}>{elem.title}</div>
                <div>{elem.description}</div>
                </>
                
            ))}
        </div>
    );
}