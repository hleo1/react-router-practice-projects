import { type RouteConfig, index, route } from "@react-router/dev/routes";


export default [index("routes/home.tsx"),
    route("/tasks", "routes/tasks.tsx"),
    route("/tasks/new", "routes/create-tasks.tsx")
] satisfies RouteConfig;
