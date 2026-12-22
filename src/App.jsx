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
        <div className='container'>
          <h1>Password <span>Generator</span></h1>
          <p>Generate secure, random passwords with configuarable length</p>
          <div>
            <div className='length'>
              <p>Password length</p>
              <div>
                <input 
                type = 'number' 
                value = {length}
                onChange = 
                {(event) => setLength(Number(event.target.value))}
                className='text-field'
              />
              <p>Enter a length between 8 and 32</p>
              </div>
            </div>

            {!isValidLength && <p className='error'>Password length must be a whole number between 8 and 32.</p>}

            <button 
              onClick={handleGeneratePassword} 
              disabled={!isValidLength}
              className='btn'
            >
              Generate Password
          </button>

          <div className='output'>
            <PasswordDisplay 
              password = {passwordOne}
            />
            <PasswordDisplay 
              password = {passwordTwo}
            />
          </div>
            
            <p className='footer'>Click a password to copy it.</p>
          </div>
        </div>
    )
}

export default App
