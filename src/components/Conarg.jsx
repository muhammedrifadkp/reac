
function Conarg() {

    let count = 0;

    function handleClick(name){
        if(count < 3){
            count++
            console.log(`${name} you clicked butten ${count} times`);
        }else{
            console.log(`${name} , stop click button`);
        }
    }
  return (
    <>
      <button onClick={()=>{handleClick("ali")}}>click me 3 times</button>
    </>
  )
}

export default Conarg
