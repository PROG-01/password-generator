import './App.css'
import { useState } from 'react'
import PasswordDisplay from './component/PasswordDisplay.jsx'
import generatePassword from './utils/generatePassword.js'

function App() {
    const [passwordOne, setPasswordOne] = useState('')
    const [passwordTwo, setPasswordTwo] = useState('')
    const [length, setLength] = useState(15)
    const isValidLength = length >= 8 && length <= 32 && Number.isInteger(length)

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

            {!isValidLength && <p>Password length must be a whole number between 8 and 32.</p>}

            <PasswordDisplay 
              password = {passwordOne}
            />
            <PasswordDisplay 
              password = {passwordTwo}
            />
          </div>

          <button 
          onClick={handleGeneratePassword} 
          disabled={!isValidLength}>
            Generate Password
          </button>
        </>
    )
}

export default App
