import React, {useState} from "react";


const ChangeN =() =>{
    let [name,setName]= useState("Rahul")
    return (
        <div>
            <h1>{name}</h1>
             <button onClick={()=>setName(name=="Rahul" ? "Yadav":"Rahul")}>Click to Change name</button>
      </div>
    
    )
}

export default ChangeN