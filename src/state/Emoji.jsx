import React from "react";


class Emoji extends React.Component{

    constructor(){
        super()

            this.state={
                emoji : '😎'
            }
        
    }
    render() {

        return(
            <>
            <h1>{this.state.emoji}</h1>
            <button onClick={()=>this.setState({name:this.state.emoji="🐯"})}>Click to change mood</button>
            </>
        )
    }
}

export default Emoji