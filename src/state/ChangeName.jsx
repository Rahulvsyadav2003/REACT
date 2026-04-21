import React from "react";


class ChangeName extends React.Component{

    constructor(){
        super()

            this.state={
                name : "Rahul"
            }
        
    }
    render() {

        return(
            <>
            <h1>{this.state.name}</h1>
            <button onClick={()=>this.setState({name:this.state.name="Yadav"})}>Change Name</button>
            </>
        )
    }
}

export default ChangeName