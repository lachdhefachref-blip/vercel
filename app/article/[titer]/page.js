"use client"

import { useParams } from "next/navigation";

function titer() {
    
    const params = useParams()  
    console.log(params.titer);
    
  return (
    <div className='box-body'>
        <h1>details of {params.titer}</h1>
    </div>
  )
}

export default titer