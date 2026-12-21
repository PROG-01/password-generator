import { useState, useRef, useEffect } from 'react'
import './PasswordDisplay.css'

 function PasswordDisplay({password}) {
    const [copied, setCopied] = useState(false)
    const timerRef = useRef(null)

    async function handleCopy() {
        if (!password){
            return
        }

        try {
            await navigator.clipboard.writeText(password)

            setCopied(true)

            clearTimeout(timerRef.current)

            timerRef.current = setTimeout(() => setCopied(false), 2000)

        }
        catch(error) {
            console.error('failed to copy:', error)
        }

    }

    useEffect(() => {
        return () => {
            clearTimeout(timerRef.current)
        }
    }, [])

    return (
        <>
          <input 
            value = {password} 
            readOnly
            onClick={handleCopy}
            className='password'
          />

          {copied && <p>Copied</p>}
        </>
    )

}

export default PasswordDisplay