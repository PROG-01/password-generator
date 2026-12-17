import { useState } from 'react'

 function PasswordDisplay({password}) {
    const [copied, setCopied] = useState(false)

    async function handleCopy() {
        if (!password){
            return
        }

        try {
            await navigator.clipboard.writeText(password)

            setCopied(true)

            setTimeout(() => setCopied(false), 2000)
        }
        catch(error) {
            console.error('failed to copy:', error)
        }
         
    }

    return (
        <>
          <input 
            value = {password} 
            readOnly
            onClick={handleCopy}
          />

          {copied && <p>Copied</p>}
        </>
    )

}

export default PasswordDisplay