import { Link } from "react-router";
import { useEffect, useState,useActionState } from "react";
function UserAdd() {
    const[name,setName]=useState("");
    const[nameErr,setNameErr]=useState("");
    const[age,setAge]=useState("");
    const[email,setEmail]=useState("");
    

    const handleLogin=(prevData,formData)=>{
        let name= formData.get("name");
        let age= formData.get("age");
        let email= formData.get("email");
        if (name.length<5){
           return {error:"Name should be atleast 5 characters"};    
        } else {
            return {message:"User Added Successfully"};
        } 
        console.log(name,age,email);

    }
    const [data,action,pending]=useActionState(handleLogin);



    const handleName=(event)=>{
        console.log(event.target.value);
        if(event.target.value.length<5){
            setNameErr("Name should be atleast 5 characters");
        } else {
            setNameErr("");
        }
    }


    const createUser=async ()=>{
        console.log(name,age,email);
        const url="http://localhost:3000/users";
        let response=await fetch(url,{
            method:"POST",
            body:JSON.stringify({
                name,
                age,
                email
            })
        });
        let data=await response.json();
        console.log(data);
        if(response){
            alert("User Added Successfully");
        }
    }
  return (
    <>
      <div>
        <h1>Add New User</h1>
        <form action={action}>
            {data?.message && <div style={{ color: "green" }}>{data.message}</div>}
            {data?.error && <div style={{ color: "red" }}>{data.error}</div>}
          <input type="text" onChange={handleName} placeholder="Name" name="name" />
          <span style={{ color: "red" }}>{nameErr}</span> 
          <br />
          <br />
          <input type="text" onChange={(event)=>setAge(event.target.value)} placeholder="Age" name="age" />
          <br />
          <br />
          <input type="text" onChange={(event)=>setEmail(event.target.value)} placeholder="Email" name="email" />
          <br />
          <br />
          <button disabled={nameErr } onClick={createUser}>
            Add User
          </button>
        </form>
      </div>
    </>
  );
}

export default UserAdd;
