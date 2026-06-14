import React, { useState } from 'react';

const App = () => {
  let handleShow = () => {
    setShow(!show);
  }
  let [show, setShow] = useState(false)
  return (
    <div>
      <button onClick={handleShow}>{show ? 'Hide' : 'Show'}</button>
     {
      show&& 
      <ul>
        <li>Home</li>
        <li>About</li>
        <li>Contact</li>
        <li>Blog</li>
        <li>Categories</li>
        <li>Contacts</li>
      </ul>
     
     }
    </div>
  )
}

export default App