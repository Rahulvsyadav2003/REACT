import React from "react";

class Count extends React.Component{

    constructor(){
        super()
        this.state=
        {
            count :0
        }
    }
    increment = ()=>{
        this.setState({
            count :this.state.count + 1
        })
    }

    decrement = ()=>{
        this.setState({
            count :this.state.count - 1
        })
    }

    reset = ()=>{
        this.setState({
            count :this.state.count = 0
        })
    }
    render(){
        return(
            <>
            <h1>Count : {this.state.count}</h1>
            <button onClick={this.increment}>Increment</button>
            <button onClick={this.decrement}>decrement</button>
            <button onClick={this.reset}>reset</button>


            </>
        )
    }


}

export default Count