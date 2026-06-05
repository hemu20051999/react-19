import { lazy,Suspense } from "react";
import { Route, Routes, Link } from "react-router";
const NavBar = lazy(() => import("./NavBar.jsx"));
// import NavBar from "./NavBar.jsx";
import Home from "./Home.jsx";
import About from "./About.jsx";
import College from "./College.jsx";
import Student from "./Student.jsx";
import Department from "./Department.jsx";
import PageNotFound from "./PageNotFound.jsx";
const User = lazy(() => import("./User.jsx"));
// import User from "./User.jsx";
import UserDetail from "./UserDetail.jsx";
import UserEdit from "./Useredit.jsx";

import UserAdd from "./UserAdd.jsx";
import { useEffect ,useState } from "react";
function App() {
  
  return (
    <>
      {/* <NavBar /> */}
<Suspense fallback={<h2>Loading...</h2>}>
      <Routes>
        
        <Route element={<NavBar />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/user" element={<User />} />
          <Route path="/userAdd" element={<UserAdd   />} />
          <Route path="/user/:id" element={<UserDetail />} />
          <Route path="/useredit/:id" element={<UserEdit />} />
          <Route path="/*" element={<Home />} />
        </Route>

        <Route path="/college" element={<College />}>
          <Route index  element={<Student />} />
          <Route path="department" element={<Department />} />
        </Route>

        
      </Routes>
      </Suspense>
    
    </>
  );
}

export default App;
