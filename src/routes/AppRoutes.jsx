import { Routes, Route } from "react-router-dom";
import Dashboard from "../pages/Dashboard";
import CreateUser from "../pages/CreateUser";
import Users from "../pages/Users";
import EditUser from "../pages/EditUser";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Dashboard />} />
      <Route path="/users" element={<Users />} />
      <Route path="/users/create" element={<CreateUser />} />
      <Route path="/users/edit/:id" element={<EditUser />} />
    </Routes>
  );
}



