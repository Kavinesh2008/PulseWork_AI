import { useEffect, useState } from "react";
import Header from "./Header";
import Header1 from "./Header1";

function Gallery()
{
    let [image,setImage] = useState([])
    useEffect(()=>{
    fetch('https://jsonplaceholder.typicode.com/photos')
    .then((data)=>{
        return data.json();
    })
    .then((res)=>{
        console.log(res.slice(0, 100));
        setImage(res.slice(0,100));
    })
    .catch((err)=>{
        console.log(err);
    })
},[])

    return(
        <>
            <Header1/>
            <h1>Gallery</h1>
            <div className="cont">
            {
                image.map((element,index,arr)=>{
                    return(
                        <>
                            <div className="food-box">
                                <img src={element.url} alt="" id="i1"/>
                            </div>
                        </>
                    )
                })
            }
            </div>
        </>
    )
}

export default Gallery;