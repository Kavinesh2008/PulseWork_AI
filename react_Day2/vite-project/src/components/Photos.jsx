import { useEffect, useState } from 'react';
import GridMotion from './GridMotion';
import axios from 'axios';
import Header from './Header';
import { Color } from 'ogl';
import Header1 from './Header1';

function Photos()
{
    let [items,setItems] = useState([]);
    useEffect(()=>{
        axios.get("https://jsonplaceholder.typicode.com/photos?_limit=500")
        .then((data)=>{
            let pics = data.data.map((element)=>element.url);
            setItems(pics);
            console.log(pics);
        })
        .catch((err)=>{
            console.log(err);
        })
    },[])

    return(
        <>
            <Header1/>
            <h1>Photos</h1>
            <div style={{ position: 'relative', width: '100%', height: 600 }}>
                {
                    items.length>0 ? 

            <GridMotion
                items={items}
                rows={10}
                aspectRatio={1.33}
                gap={10}
                radius={15}
                angle={-12}
                tilt={0}
                speed={24}
                direction="alternate"
                parallax={0.5}
                spotlight={0.6}
                dim={0.35}
                fade={0.5}
                grayscale={false}
            />
            :
            <h2 id="pics">Loading pics</h2>
            }
            </div>
        </>
    )
}
export default Photos;