import { useState } from "react";

const Contador = ()=>{
    const [valor, setValor] = useState(0)

    const incrementar = ()=>{
        //setValor(  (prev)=>{     return prev+1}  )
        setValor(x=>x+1)
    }
 const decrementar = ()=>{
        //setValor(prev=>prev-1)
        setValor(x=>x-1)
    
    }

    return(

        <>
        <h2>Contandor</h2>
        <p>{valor}</p>
        <button onClick={incrementar}  >+</button>
        <button onClick={decrementar}>-</button>
        </>
    )

}

export default Contador

