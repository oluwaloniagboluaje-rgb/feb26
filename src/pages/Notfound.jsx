import React from 'react'
import { useNavigate } from 'react-router-dom'

const Notfound = () => {
    const Navigate= useNavigate()
  return (
    <div>
        <h1>404 not found</h1>

        <button className='btn btn-dark' onClick={()=>Navigate('/', {replace:true})}>Go back Home</button>
    </div>
  )
}

export default Notfound