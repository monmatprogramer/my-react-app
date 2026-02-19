import {useState,useRef} from 'react';

export default function InputCounter(){
    const [count, setCount] = useState<number>(0);
    const inputRef = useRef<HTMLInputElement>(null);
    function test(){

    }
    function handleChange  () {
        const v = inputRef.current?.value;
        setCount(Number(v) || 0);
    }
    return(
        <div >
           {/* Container */}
            <div style={{border:"1px solid",padding:"0px 20px 0px 20px", borderRadius:"8px", width: "100%",height:"300px"}}>

                {/* Input container*/}
                <div style={{border:"none", backgroundColor:"transparent", display: "flex", justifyContent: 'center', alignItems: 'center'}}>
                    <input
                        ref={inputRef}
                        type="text"
                        id="counterinput"
                        name="counterinput"
                        style={{
                            width: "90%",
                            height:"40px",
                            borderRadius: "16px",
                            marginLeft:"10px",
                            fontSize: '24px',
                            paddingLeft:"10px"
                        }}
                    />
                    <p>&nbsp;</p>
                    <button
                    
                        style={{border:"none", height:"40px", backgroundColor: "blue"}}
                        onClick={handleChange}>Set</button>
                </div>

                {/* Display box*/}
                <div >
                  <h1>Counter</h1>
                  <h2>Count: {count}</h2>
                </div>

            </div>
        </div>
    );
}
