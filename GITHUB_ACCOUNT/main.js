import React from "react";
import ReactDOM from "react-dom/client";
import Header from "./src/component/Header";
import Body from "./src/component/Body";

  //header
    //body :10 card shown 

function Githubprofile(){
  
    return (
        <>
            <Header></Header>
            <Body></Body>
        </>
    )

    
}

ReactDOM.createRoot(document.getElementById('root')).render(<Githubprofile/>);