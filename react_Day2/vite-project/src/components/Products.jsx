import { useEffect, useState } from "react";
import Header from "./Header";
import Header1 from "./Header1";

function Products()
{
    let [prod,setProd] = useState([]);
    useEffect(()=>{
        fetch("https://dummyjson.com/products")
        .then((data)=>{
            return data.json();
        })
        .then((res)=>{
            console.log(res.products);
            setProd(res.products);
        })
        .catch((err)=>{
            console.log(err);
        })
    },[])
    return(
        <>
            <Header1/>
            <h1>Products</h1>
            <div className="cont">
            {
                prod.map((element,index,arr)=>{
                    return(
                        <center>
                        <div className="food-box">
                            <h2>{element.title}</h2>
                            <img src={element.images} alt="" />
                            <h3><h2>Price:</h2>{element.price}</h3>
                            <h3><h2>Category:</h2>{element.category}</h3>
                        </div>
                        </center>
                    )
                })
            }
            </div>
        </>
    )
}
export default Products;