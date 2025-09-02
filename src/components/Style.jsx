
function Style() {



  function btnHandle(){
    alert("you clicked the button")
  }
    
  return (
   <>

   <button onMouseOut={btnHandle}>click me</button>
   </>
  )
}

export default Style