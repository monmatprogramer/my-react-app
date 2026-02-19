import {useState} from 'react';

type LeadFormData = {
    fullName: string;
    phone: string;
};

type FormErrors = {
    fullName?: string;
    phone?: string;
}

export default function LeadForm(){
    const [form,setForm] = useState<LeadFormData>({fullName:"",phone:"",});
    const [errors, setErrors] = useState<FormErrors>({});
    const [submitted, setSubmitted] = useState<LeadFormData | null>(null);

    function validate(data: LeadFormData): FormErrors{
        const newErrors: FormErrors = {};
        if(data.fullName.trim().length < 3){
            newErrors.fullName = "Full name must be at least 3 characters.";
        }

        const onlyDigits = /^\d+$/;
        if(!onlyDigits.test(data.phone)){
            newErrors.phone = "Phone must contain digits only (0-9).";
        }else if(data.phone.length <0 || data.phone.length>12){
            newErrors.phone = "Phone must be 8 to 12 digits.";
        }
        return newErrors;
    }
    function handleChange(e:React.ChangeEvent<HTMLInputElement>){
        const {name, value}=e.target;
        setForm((prev) =>({
            ...prev,
            [name]: value,
        }));
    }
    function handlSubmit(e: React.ChangeEvent<HTMLInputElement>){
        e.preventDefault();
        const validationErrors = validate(form);
        setErrors(validationErrors);
        const hasErrors = Object.keys(validationErrors).length >0;
        if(hasErrors){
            setSubmitted(null);
            return;
        }
        setSubmitted(form);

        setForm({fullNam:"", phone:""});
    }
    return (
        <div style={{border: "1px solid #add", padding: 16, borderRadius:8}}>
            <h2>Lead Form</h2>
            <form onSubmit={handlSubmit} style={{display:"grid", gap:10}}>
                <div>
                    <label>Full Name</label>
                    <br />
                    <input
                        name="fullName"
                        value={form.fullName}
                        onChange={handleChange}
                        placeholder="e.g, Sokean Mon"
                        style={{width: "100%", padding:8 }}
                    />
                    {errors.fullName &&(<p style={{color:"red", margin:"6px 0 0"}}>{errors.fullName}</p>)}
                </div>
                <div>
                    <label>Phone</label>
                    <br />
                    <input
                        name="phone"
                        value={form.phone}
                        onChange={handleChange}
                        placeholder="eg. 0123434"
                        style={{width: "100%", padding: 8}}
                    />
                    {errors.phone && (<p style={{color: "red", margin: "6px 0 0"}}>{errors.phone}</p>)}
                </div>
                <button  type="submit">Submit</button>
            </form>
            <hr style={{margin:"16px 0"}}/>
            <h3>Sample Output</h3>
            {submitted ? (
                <div>
                    <p>Submitted successfully!</p>
                    <p>
                        <b>Name:</b> {submitted.fullName}
                    </p>]
                    <p>
                        <b>Phone:</b> {submitted.phone}
                    </p>
                </div>
            ):(
                <p>No submission yet.</p>
            )}
        </div>
    );
}
