
import { useState } from 'react';
import './App.css'

function App() {

  const [message,setMessage]= useState(null);

    const eventSource = new EventSource("http://localhost:3000/events");
    eventSource.onmessage = function (event) {
        console.log(event.data);
        setMessage(event.data);
    };


  return (
    <div>
      <h1>Server Sent Events</h1>
      <p>{message}</p>


        



    </div>
     
  )
}

export default App
