import {useForm} from "react-hook-form";
import {z} from "zod";
import {zodResolver} from "@hookform/resolvers/zod";

let schema = z.object({
    name:z.string().min(3,"Name should be atleast 3 characters"),
    email:z.string().email("Enter valid password"),
    age:z.coerce.number().gt(18,"Enter valid age"),
    password:z.string().min(4,"Enter valid password")
})

function Reg()
{
    let {register,handleSubmit,formState:{errors}} = useForm({resolver:zodResolver(schema)});
    function registerUser(data)
    {
        console.log(data);
        alert("User created successfully");
    }

    return(
        <>
        <h1>Register</h1>
            <form onSubmit={handleSubmit(registerUser)}>
                <input type="text" placeholder="Enter name" {...register("name")}/>
                <p>{errors.name?.message}</p>
                <input type="email" placeholder="Enter email ID: " {...register("email")}/>
                <p>{errors.email?.message}</p>
                <input type="number" placeholder="Enter age: " {...register("age")}/>
                <p>{errors.age?.message}</p>
                <input type="password" placeholder="Enter password: " {...register("password")}/>
                <p>{errors.password?.message}</p>
                <button type="submit">Submit</button>
            </form>
        </>
    )
}
export default Reg;