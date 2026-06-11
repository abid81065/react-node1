import {useEffect,useState} from "react";

function App(){

const [user,setUser]=useState({});


useEffect(()=>{

fetch("http://localhost:5000/api/user")
.then(res=>res.json())
.then(data=>setUser(data))

},[])


return(
<div>

<h1>My React App</h1>

<h2>
Name: {user.name}
</h2>

<h2>
Course: {user.course}
</h2>

</div>
)

}

export default App;