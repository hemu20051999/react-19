import { Link,Outlet } from 'react-router'
import './header.css'

function NavBar() {
  

  return (
    <div>
     <ul>
      <li><Link to="/">Home</Link></li>
      <li><Link to="/about">About</Link></li>
      <li><Link to="/college">College</Link></li>
      <li><Link to="/user ">User</Link></li>
      <li><Link to="/useradd">Add User</Link></li>
      </ul>
      <Outlet />
    </div>
   
  )
}

export default NavBar
