import { Route, BrowserRouter as Router, Routes } from "react-router-dom"
import Home from "../page/home/home"
import AddTask from "../page/add-task/add-task"
import NotFound from "../page/not-found/not-found"

function AppRoutes() {
    return (
        <Router>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/add-task" element={<AddTask />} />
                 <Route path="*" element={<NotFound />} />
            </Routes>
        </Router>
    )
}

export default AppRoutes