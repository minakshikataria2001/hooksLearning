import { useState } from "react";


export function NameForm(){

    const[name,setName]=useState("");
    
    
    return(
<div className="p-4">
    <input className="border rounded px-3 p-2" placeholder="type your name" value={name} onChange={(e)=> setName(e.target.value)} />
    <p className="mt-2"> hello {name}</p>
</div>



    );


}