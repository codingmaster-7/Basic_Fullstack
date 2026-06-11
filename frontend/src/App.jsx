import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import axios from 'axios'
function App() {
  const [jokes,setJokes] = useState([]);
  useEffect(()=>{
    axios.get('/api/jokes').then((response)=>{
       setJokes(response.data)
    }).catch((error)=>{
      console.log(error)
    })
  })
  return (
    <>
    <h1>Welcome Back!</h1>
    <h2>{jokes.length} JOKES</h2>
    {
      jokes.map((joke,index)=>(
          <div key={joke.id}>
            <h2>{joke.type}</h2>
            <p>{joke.joke}</p>
          </div>
      ))
    }
    </>
  )
}

export default App
