
import { NavLink, Route, Routes } from "react-router";
import "./App.css";
import UserList from "./userList";
import UserAdd from "./userAdd";
import UserEdit from "./userEdit";
import Input from "./inputField";

function App() {

  return (
    <div>
      <ul className="nav-list">
        <li>
          <NavLink to="/" >Home</NavLink>
        </li>
        <li>
          <NavLink to="/add" >Add User</NavLink>
          </li>
          <li><NavLink to="/input">Login</NavLink></li>
      </ul>
      <h1>Integrate JSON Server API and Loader</h1>
      <Routes>
        <Route path="/" element={<UserList />} />
        <Route path="/add" element={<UserAdd />} />
        <Route path="/edit/:id" element={<UserEdit/>}></Route>
        <Route path="/input" element={<Input/>}></Route>
      </Routes>
      {/* <Input/>    */}
    </div>
  );
}

export default App;
