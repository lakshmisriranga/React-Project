import React from 'react'
import { useEffect } from 'react'
import { useState } from 'react'
import axios from 'axios'

const Jokes = () => {
    const [jk, setjk] = useState([])
    useEffect(()=>{
        axios.get("/api/Jokes")
        .then((res)=>{
            setjk(res.data)
        })
        .catch((error)=>{
            console.log(error);
        })
    }, [])
   return (
    <>
    <div id='jujk'>
      <header>
      <h1>WELLCOME TO JOKES APP</h1>
      <p>jokes : {jk.length}</p>
      </header>
      {
        jk.map((joke)=>(
            <div key={joke.id}>
                <h2>{joke.category}</h2>
                <p>{joke.joke}</p>
            </div>
        ))
      }
     </div>
    </>
  )
}

export default Jokes
