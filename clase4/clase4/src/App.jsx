import { useState, useEffect } from 'react'
import './App.css'
import ConsumoApi from './components/ConsumoApi'

function App() {
 

 const [paises, setPaises]= useState([])
 const [loading, setLoading]= useState(true)


 useEffect( ()=>{


  setTimeout(  ()=>{
    setPaises(["argentina","chile", "peru"])
    setLoading(false)
  }, 3000)

 },[])






return(
<>
<ConsumoApi/>
<h1>Comunicacion simulada</h1>

{ loading ? (<p>Cargando paises...</p>) : 

<ul>
      {paises.map( (pais,index)=>(
        <li key={index}>  {pais}  </li>
      )     )      }

  </ul>

}




  

</>

)



}

export default App
