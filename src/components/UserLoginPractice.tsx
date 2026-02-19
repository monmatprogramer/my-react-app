import {CgMail} from 'react-icons/cg';
import {FormEvent, useState} from "react";
import {RiLockPasswordLine} from 'react-icons/ri';

export default function UserLoginPractice(){
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    // State of errors
    const [emailError, setEmailError] = useState("");
    const [passwordError, setPasswordError] = useState("");

    // State of status
    const [statusMessage, setStatusMessage] = useState("");
    const [statusType, setStatusType] = useState<"success" | "error" |"">("");


    // Check validation on Email and password field
    const validationForm = () =>{
        let isValid = true;

        // Make to default value
        setEmailError("");
        setPasswordError("");
        setStatusMessage("");
        setStatusType("");

        // Valid email
        if(!email.trim()){
            // Set email error
            setEmailError("Email is required");
            isValid = false;
        }else if(!email.includes("@")){
            setEmailError("Please enter a valid email.");
            isValid = false;
        }

        if(!password.trim()){
            // Set password error
            setPasswordError("Password is required")
            isValid=false;
        }else if(password.length < 6){
            setPasswordError("Password must be at least 6 characters");
            isValid=false;
        }
        return isValid; // return true or valid both, email and password

    }

    // Create handle submite function
    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        const isValid = validationForm();//return true or false

        // if form is not valid, finish
        if(!isValid) return;

        setIsLoading(true);

        try{
            await new Promise((resolve) => setTimeout(resolve, 1200));
            if(email.toLowerCase().includes("fail")){
                throw new Error("Invalid email or password");
            }

            setStatusType("success");
            setStatusMessage("Login successful!");
        }catch(error){
            setStatusType("error");
            setStatusMessage(error instanceof Error ? error.message:"Something went wrong.");
        }finally{
            setIsLoading(false);
        }
    }

    return(
        <div className=" min-h-screen flex flex-col items-center justify-center px-4 sm:px-6 md:px-8">
            <h2 className='mb-4 text-xl sm:text-2xl font-semibold '>User Login</h2>
            <div className=' w-full max-w-md rounded-xl border border-blue-200 bg-blue-200 px-4 py-6 sm:px-6 md:px-8'>
                <label className="mb-4 block text-center font-medium"> Profile Image</label>
                <form onSubmit={handleSubmit} noValidate>
                    <div>
                        {/*Email ID*/}
                        <div className='mb-4 flex items-center border-b-2 border-white'>
                            <i className='pr-3 text-2xl' aria-hidden="true">
                                <CgMail/>
                            </i>
                            <div className='w-full'>
                                <label htmlFor="email" className="sr-only">Email ID</label>
                                <input
                                    id="email"
                                    type="email"
                                    autoComplete='email'
                                    placeholder="Email ID"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className=' w-full bg-transparent py-2 outline-none'
                                />
                            </div>
                        </div>
                        {/*Error message*/}
                        {emailError && <p className="mb-3 text-sm text-red-600">{emailError}</p>}
                        {/*Password*/}
                        <div className='mb-4 flex items-center border-b-2 border-white '>
                            <i className='pr-3 text-2xl' arai-hidden="true">
                                <CgMail/>
                            </i>
                            <div className='w-full'>
                                <label htmlFor="password" className="sr-only">
                                    Password
                                </label>
                                <input
                                    id="password"
                                    type="password"
                                    autoComplete="current-password"
                                    placeholder="Password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className=' w-full pg-transparent py-2 outline-none'
                                />
                            </div>
                        </div>
                    </div>
                    {/*Error message for password*/}
                    {passwordError && <p className="mb-3 text-sm text-red-600">{passwordError}</p>}
                    {/*Container of sub buttons*/}
                    <div className='mb-4 flex flex-col gap-2 text-sm sm:flex-row sm:items-center'>
                        <label className="flex items-center gap-2">
                            <input type="checkbox" />
                            Remember me
                        </label>
                        <p className='sm:ml-auto cursor-pointer hover:underline'>Forgot Password</p>
                    </div>
                    <button
                        type="submit"
                        disabled={isLoading}
                        className="mb-3 w-full rounded-xl bg-blue-500 py-2 text-sm font-semibold text-white shadow-lg transition hover:-translate-y-0.5 hover:shadow-2xl disabled:cursor-not-allowed">Login</button>
                   {isLoading && <button
                       type="button"
                        disabled={false}
                        className='mb-2 flex w-full cursor-not-allowed items-center justify-center gap-1 text-xs text-red-500 opacity-60'>
                       <span >Loading</span>
                       <span className='animate-bounce'>...</span>
                   </button>}
                   {/*Status*/}
                   {statusMessage && (
                        <p className={`text-sm font-medium ${statusType === "success" ? "text-green-700" : "text-red-600"}`}>{statusMessage}</p>
                    )}
                </form>
            </div>
        </div>
    );
}
