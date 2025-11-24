import React from "react";
import "./App.css";
//import NewComp from "./Components/NewComp"

class App extends React.Component{

    styles={
        fontStyle: "bold",
        color: "teal"
    };
    render(){
        return( <div className="App">
            <h1 style ={this.styles}> Welcome</h1>
            
            </div> );
    }
}


export default App;