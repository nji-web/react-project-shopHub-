import {useForm} from "react-hook-form";
import { useState } from "react";
import { useContext } from "react";
import AuthContext from "../context/AuthContext";
export default function Auth(){
    const [mode,setMode] = useState("signup");
    const {register,handleSubmit,formState:{errors}} = useForm();
    const {signUp} = useContext(AuthContext);
    function onSubmit(data){
        signUp(data.email,data.password);
    }
    return(
        <div className="page">
            <div className="container">
                <div className="auth-container">
                    <h1 className="page-title">
                        {mode === "signup" ? "Sign Up" : "Login"}
                        </h1>
                    <form  className="auth-form" onSubmit={handleSubmit(onSubmit)}>
                        <div className="form-group">
                        <label htmlFor="email" className="form-label">
                            Email
                        </label>
                        <input type="email" className="form-input" id="email" {...register("email",{required:"Email is required"})} />
              
                            {errors.email && <p className="form-error">{errors.email.message}</p>}
              
                        </div>

                        <div className="form-group">
                        <label htmlFor="password" className="form-label">
                            Password
                        </label>
                        <input type="password" className="form-input" id="password" {...register("password",
                        {required:"Password is required",
                        minLength: {
                            value:6,
                            message:"Password must be at least 6 characters",
                        },
                        maxLength:{
                            value: 12,
                            message:"Password must be at most 12 characters",
                        }
                        
                        })} />


                             {errors.password && <p className="form-error">{errors.password.message}</p>}

                        </div>
                        <button type="submit" className="btn btn-primary btn-large">
                            {mode === "signup" ? "Sign Up" : "Login"}                               
                        </button>
                    </form>
                    <div className="auth-switch">
                        {mode === "signup" ? <p>Already have an account? <span className=" auth-link" onClick={()=>setMode("Login")}>Login</span></p> :
                         <p>Don't have an account? <span className="auth-link" onClick={()=>setMode("signup")}>Sign Up</span></p>}
                    </div>
                </div>
            </div>
        </div>
    )
}