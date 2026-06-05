import { useParams, Link } from "react-router";
function UserDetail() {
    const { id } = useParams();
   
  return (
    <>
      <h1>User Detail Page {id}</h1>
      <h3><Link to="/user">Back to Users</Link></h3>
    </>
  );
}

export default UserDetail;
