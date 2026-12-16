import './App.css'
import { useState } from 'react'
import PasswordDisplay from './component/PasswordDisplay.jsx'
import generatePassword from './utils/generatePassword.js'

function App() {
    const [passwordOne, setPasswordOne] = useState('')
    const [passwordTwo, setPasswordTwo] = useState('')

    function handleGeneratePassword(){

      setPasswordOne(generatePassword())
      setPasswordTwo(generatePassword())
    }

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

          <button onClick = {handleGeneratePassword}>Generate Password</button>
        </>
    )
  
}

export default App
