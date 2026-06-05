
import { Link, NavLink, Outlet } from 'react-router'
function College() {
  

  return (
    
    <div style={{ textAlign: 'center' }}>
      <h1>College Page</h1> 
       <NavLink to="">Student</NavLink>
      <NavLink to="department">Department</NavLink>
      <Outlet />
      </div>
   
  )
}

export default College
