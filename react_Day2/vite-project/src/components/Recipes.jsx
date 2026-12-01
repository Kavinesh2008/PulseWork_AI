import React, { useEffect, useState } from 'react'
import Header from './Header';
import Header1 from './Header1';

function Recipes() {
    let [food,setFood] = useState([]);
    useEffect(()=>{
        fetch("https://dummyjson.com/recipes")
        .then((data)=>{
            return data.json();
        })
        .then((res)=>{
            console.log(res.recipes);
            setFood(res.recipes);
        })
        .catch((err)=>{
            console.log(err);
        })
    },[/*Dependency array*/])
    console.log(food);
  return (
    <>
        <Header1/>
        <h1>Recipes</h1>
        <div className="cont">
        {
            food.map((element,index,arr)=>{//map returns value, forEach not
                return(
                    <>
                    <center>
                        <div className="food-box">
                            <h2>{element.name}</h2>
                            <img src={element.image} alt="" />
                            <h3><h2>Rating:</h2>{element.rating}</h3>
                            <h3><h2>Cuisine:</h2>{element.cuisine}</h3>
                            
                        </div>
                    </center>
                    </>
                )
            })
        }
        </div>
    </>
  )
}

export default Recipes;