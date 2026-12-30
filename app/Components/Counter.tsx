import { useEffect, useState } from "react";



export function Counter(){


const [width,setWidth] = useState(0);



    useEffect(()=>{
       
            const update =()=> setWidth(window.innerWidth);
            update();
            window.addEventListener("resize",update);


    },[]);
    
    return(
        <div>

<p>width:{width}</p>
<p >{width < 650 ? "choti screen" : "badi screen"}</p>

        </div> 



    );
}