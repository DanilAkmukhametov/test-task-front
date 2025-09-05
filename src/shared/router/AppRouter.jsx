import { RouteConfig } from "./RouterConfig.tsx";
import { Routes, Route } from "react-router-dom";

function AppRouter() {
    return(
    <Routes>
        {Object.values(RouteConfig).map(({ element, path }) => (
            <Route key={path} path={path} element={element} />
        ))}
    </Routes>
    )
}

export default AppRouter;