// import Phones from "./components/Phones";
// import Watches from "./components/Watches";

import { useState } from "react";
function App(){
  let[name,setName]=useState("Kavinesh");
  let[age,setAge]=useState(18);
  function Change()
  {
    setName("Kavin");
    setAge(20);
  }
  return(
    <>
    {/* <h1>Kavin</h1>
    <h2>Kavinesh</h2> */}
    {/* <Watches/>
    <Phones/> */}
    <h1>{name}</h1>
    <h1>{age}</h1>
    <center><button onClick={Change}>Change name</button></center>
    </>
  )
}

export default App;