import React, { useState } from 'react'
import Home from './pages/Home'
import Navbar from './components/Navbar'
import Login from './components/Login';

const App = () => {

  const [showLogin, setShowLogin] = useState(false);

  return (
    <div>
      {showLogin && <Login setShowLogin={setShowLogin} />}
      <Navbar setShowLogin={setShowLogin} />
      <Home />
    </div>
  )
}

export default App