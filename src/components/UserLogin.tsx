import {FormEvent, useState} from "react";
import {CgMail} from 'react-icons/cg';
import {RiLockPasswordLine} from 'react-icons/ri';


export default function UserLogin(){

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    // Check validation on Email and password field
    const isFormValid = email.trim() !== "" && password.trim() !== "";

    // Create handle submite function
    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        // if form is not valid, finish
        if(!isFormValid) return;

        setIsLoading(true);

        await new Promise((resolve) => setTimeout(resolve, 1200));
        console.log("Login data:", {email, password});
        setIsLoading(false);
    }


    return (
        <div className='min-h-screen border border-blue-500 flex flex-col items-center justify-center px-4'>
            <h2 className='mb-4 text-2xl font-semibold'>User Login</h2>
            {/*user Login container*/}
            <div className="w-full max-w-sm bg-red-100  h-64 p-4" >
                {/*Forml*/}
                <label>Photo</label>
                <form onSubmit={handleSubmit}>
                    <div className="w-full">
                        {/*username*/}
                        <div className="flex items-center">
                                <i style={{marginRight:"20px"}}><CgMail size={40} color="blue"/></i>
                            <div className="w-full border-b-2 border-white" style={{border: "1px solid red"}} >
                                <input
                                    placeholder="Email ID"
                                    label="Username"
                                    style={{border: "1px solid blue"}}
                                />
                            </div>
                        </div>
                        <br />
                        <label>Password</label>
                        <br />
                        {/*button sub container*/}
                        <div>
                            <label>Remember me</label>
                            <label> Forgot Password</label>
                        </div>
                    </div>
                    <button> Login</button>
                </form>
            </div>
        </div>
    );
}
