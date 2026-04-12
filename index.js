<<<<<<< HEAD
const characters = ["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9","~","`","!","@","#","$","%","^","&","*","(",")","_","-","+","=","{","[","}","]",",","|",":",";","<",">",".","?",
=======
const characters = ["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9","~","`","!","@","#","$","%","^","&","*","(",")","_","-","+","=","{","[","}","]",",","|",":",";","<",">",".","?",
>>>>>>> ae654961483b534ac45a646bf4d737aba624febf
"/"];
let randomPassOne = document.getElementById("random-pass-one")
let randomPassTwo = document.getElementById("random-pass-two")

function generatePassword() {
  let passwordOne = ""
  let passwordTwo = ""
  for (let i = 0; i < 15; i++) {
      let randomIndexOne = Math.floor(Math.random() * characters.length)
      let randomIndextwo = Math.floor(Math.random() * characters.length)
      passwordOne += characters[randomIndexOne]
      passwordTwo += characters[randomIndextwo]
  }
  
  randomPassOne.value = passwordOne
  randomPassTwo.value = passwordTwo
}