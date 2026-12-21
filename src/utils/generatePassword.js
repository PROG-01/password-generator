const characters = ["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9","~","`","!","@","#","$","%","^","&","*","(",")","_","-","+","=","{","[","}","]",",","|",":",";","<",">",".","?",
"/"];

function generatePassword(length = 15){
    
    let password = ''
    const randomValues = new Uint32Array(1)

    const totalValues = 2 ** 32

    const limit = totalValues - (totalValues % characters.length)

    for (let i = 0; i < length; i++){

        crypto.getRandomValues(randomValues)

        while(randomValues[0] >= limit){
            crypto.getRandomValues(randomValues)
        }

        const randomIndex = (randomValues[0] % characters.length)

        password += characters[randomIndex]
    }

    return password
}

export default generatePassword