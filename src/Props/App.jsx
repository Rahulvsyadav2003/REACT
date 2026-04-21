import React from "react";
import PropsTask from "./PropsTask";

const App =() => {
    let city ="Vashi"

    return (
        <div>
            <PropsTask name="Rahul" age={22} city={city}></PropsTask>
        </div>
    )
}

export default App