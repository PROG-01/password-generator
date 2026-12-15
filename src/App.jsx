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
              
            />
            <PasswordDisplay 

            />
          </div>
          
          <button>Genearate Password</button>
        </>
    )
  
}

export default App
