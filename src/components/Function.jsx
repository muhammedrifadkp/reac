import React from 'react'

function Function({fnc}) {
  return (
    <>
      <button onClick={()=>{fnc("Rifad")}}>click me</button>
      <button onClick={()=>{fnc("sooraj")}}>click me</button>
    </>
  )
}

export default Function
