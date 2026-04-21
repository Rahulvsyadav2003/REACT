import React from "react";


function PropsTask (props) {
    console.log(props)

    // props.name="Yadav"
    return <>
    <h1>Hello {props.name} and your age is {props.age} and your location is {props.city}</h1>
    </>
}

export default PropsTask;