import './App.css'
import { useState } from 'react'
import PasswordDisplay from './component/PasswordDisplay.jsx'
import generatePassword from './utils/generatePassword.js'

function App() {
    const [passwordOne, setPasswordOne] = useState('')
    const [passwordTwo, setPasswordTwo] = useState('')
    const [length, setLength] = useState(15)

    function handleGeneratePassword(){

      setPasswordOne(generatePassword(length))
      setPasswordTwo(generatePassword(length))
    }

    return (
        <>
          <div>
            <input 
            type = 'number' 
            value = {length}
            onChange = 
            {(event) => setLength(Number(event.target.value))}
            />

            <PasswordDisplay 
              password = {passwordOne}
            />
            <PasswordDisplay 
              password = {passwordTwo}
            />
          </div>

          <button onClick = {handleGeneratePassword}>Generate Password</button>
        </>
    )
}

export default App
