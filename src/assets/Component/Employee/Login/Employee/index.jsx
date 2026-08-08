import { useState } from "react"
export function Employee()
{
    const [input,setinput]=useState("");
   function chanhehandler(e)
   {
    console.log(e.target.value)
   }
    return(
        <>
        <h1>Add employee</h1>
        <input type="text" value={name} onChange={chanhehandler}/>
        </>
    )
}