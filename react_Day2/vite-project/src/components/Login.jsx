import {useForm} from "react-hook-form";
import {z} from "zod";
import {zodResolver} from "@hookform/resolvers/zod";

let schema = z.object({
    email:z.string().email("Enter valid email"),
    password:z.string().min(7,"Enter valid password")
})

function Login()
{
    let {register,handleSubmit,formState:{errors}} = useForm({resolver:zodResolver(schema)});
    function loginUser(data)
    {
        console.log(data);
        alert("User logged in successfully");
    }
    return(
        <>
            <form onSubmit={handleSubmit(loginUser)}>
                <input type="email" placeholder="Enter email ID: " {...register("email")}/>
                <p>{errors.email?.message}</p>
                <input type="password" placeholder="Enter password: " {...register("password")}/>
                <p>{errors.password?.message}</p>
                <button type="submit">Submit</button>
            </form>
        </>
    )
}

export default Login;