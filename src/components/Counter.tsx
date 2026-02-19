import {useState} from "react";


export default function Counter(){
    const [count, setCount] = useState<number>(0);

    function increase(){
        setCount((prev) => prev + 5);
    }

    function decrease(){
        setCount((prev) => prev > 0 ? prev - 5 : prev);
    }

    function reset(){
        setCount(0)

    }

    return (
        <div style={{border: "1px solid #add",margin: "16px 0", padding: 16, borderRadius:8}}>
            <h2>Counter</h2>
            <p style={{fontSize: 24}}>Counter: {count}</p>
            <div>
                <button onClick={decrease}>-</button>
                <button onClick={increase}>+</button>
                <button onClick={reset}>Reset</button>
            </div>
        </div>
    );
}
