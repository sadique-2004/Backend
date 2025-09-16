import { useState } from 'react'
import './App.css'

import axios from 'axios';
import { useEffect } from 'react';

function App() {
  
  const [jokes, setJokes] = useState([]);

  useEffect(()=> {
    axios.get('/api/jokes')
    .then((response)=>{
      setJokes(response.data);
    })
    .catch((err)=>{
        console.log(err);
    })
  })

  return (
    <>
      <h1>Backend with sadique</h1>
      <br />
      <p>Jokes: {jokes.length}</p>

      {
        jokes.map((joke, index)=> (
            <div id={joke.id}>
                 <h3>{joke.title}</h3>
                 <p>{joke.content}</p>
            </div>
        ))
      }
    </>
  )
}

export default App
