import { useEffect, useState } from "react";
import ProfileCard from './ProfileCard';
import axios from "axios";
import Header from "./Header";
import Header1 from "./Header1";

function Card()
{
    let [cards,setCards] = useState([]);
    useEffect(()=>{
        axios.get('https://dummyjson.com/users?limit=15')
        .then((data)=>{
            let user = data.data.users;
            console.log(user);
            setCards(user);
        })
        .catch((err)=>{
            console.log(err);
        })
    },[])

    return(
        <>
        <Header1/>
        <h1>Users</h1>
        <div className="cont1">
                {cards.map((element)=>{
                    return(
                <ProfileCard
                name={element.firstName}
                title="Software Engineer"
                handle={element.username}
                status="Online"
                contactText="Contact"
                avatarUrl={element.image}
                iconUrl="/assets/demo/iconpattern.png"
                holo={0.8}
                glare={0.5}
                tiltStrength={12}
                parallax={8}
                radius={16}
                enableTilt
                intro
                showUserInfo
                enableMobileTilt={false}
                theme="dark"
                onContactClick={() => console.log('Contact clicked')}
                />)
                })
            }
            </div>
        </>
    )
}

export default Card;