import React, { useState } from "react";
function Home(){
    const [username,setUsername] = useState('');
    const [password,setPassword] = useState('');
    const handleUsernameChange=(event)=>{
        setUsername(event.target.value);
    }
    const handlePasswordChange=(event)=>{
        setPassword(event.target.value);
    };

    const handleSubmit=(event)=>{
        event.preventDefault();
        localStorage.setItem("user",username);
        alert(username);
    }
    

    return(
        <>
        <h1>Home</h1>
        <div className="login-form">
            <label>UserName</label><input value={username} type="text" onChange={handleUsernameChange}></input>
            <label>Password</label><input value={password} type="text" onChange={handlePasswordChange}></input>
            <button type="submit" onClick={handleSubmit}>Submit</button>
        </div>
        </>
    );
}
export default Home;