import './App.css'
import { useState } from 'react'
import PasswordDisplay from './component/PasswordDisplay.jsx'

function App() {
    const [passwordOne, setPasswordOne] = useState('')
    const [passwordTwo, setPasswordTwo] = useState('')

    return (
        <>
          <div>
            <PasswordDisplay 
              password = {passwordOne}
            />
            <PasswordDisplay 
              password = {passwordTwo}
            />
          </div>

          <button>Generate Password</button>
        </>
    )
  
}

export default App
