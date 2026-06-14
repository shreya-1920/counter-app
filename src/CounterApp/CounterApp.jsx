import { useState } from "react"; //use useSTATE is a react hook
import "./CounterApp.css"; //import css file

const CounterApp = () => {    //creates react component called counter app

    const [count, setCount] = useState(0); //count - current value , setCount-func to change value 

    return (
        <div>
            <div className="counter_container"> {/*creates the white card*/ }

                <h1>Counter App</h1> {/*displays the counter app*/}

                <div className="count_display">
                    {count}      {/*displays value of count*/}
                </div>

                {/* Buttons */}
                <div className="button-group">

                    {/* Decrement Button */}
                    <button
                        onClick={() => setCount(count - 1)}
                        className="btn btn-decrement"
                    >
                        −
                    </button>

                    {/* Reset Button */}
                    <button
                        onClick={() => setCount(0)}
                        className="btn btn-reset"
                    >
                        Reset
                    </button>

                    {/* Increment Button */}
                    <button
                        onClick={() => setCount(count + 1)}
                        className="btn btn-increment"
                    >
                        +
                    </button>

                </div>

            </div>
        </div>
    );
};

export default CounterApp;