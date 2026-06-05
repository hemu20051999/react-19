import { Link } from "react-router";
import "./header.css";

function PageNotFound() {
  return (
    <>
      <h1> 404 </h1>
      <p>Oops! The page you're looking for is not here.</p>
      <Link to="/">Go Back to Home</Link>
    </>
  );
}

export default PageNotFound;
