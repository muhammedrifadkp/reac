import { useState } from "react";

function Events() {

    let [isOn,setIsOn] = useState(true)

    function handlebtn(){
        setIsOn(!isOn)
    }

    return (
        <>
            <h1>Handle Events</h1>
            <button onClick={handlebtn}>{isOn ? "On":"Off"}</button>
        </>
    )
}

export default Events
