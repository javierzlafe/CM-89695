import React from "react";
import { useEffect, useState } from "react";


function ConsumoApi(){

    const [post, setPost] = useState([])
    const [loading, setLoading]= useState(true)


    useEffect(   ()=>{

        const cargarPost= async ()=>{
            const respuesta = await fetch("https://jsonplaceholder.typicode.com/posts")
            const data = await respuesta.json()

            setPost(data)
            setLoading(false)
        }
        cargarPost()
    },[]   )


    return(
        <>
        <h1>listtado dinamico de post</h1>

        { loading? (<p>Cargando post...</p>) : (
          <ul>
            {post.slice(0,10).map(  (post)=>(
                <li key={post.id}>
                    <strong> {post.title}  </strong>
                    <p>{post.body}</p>

                </li>

            )     )}
          </ul>  
        )       }
        
        
        </>
    )
}


export default ConsumoApi