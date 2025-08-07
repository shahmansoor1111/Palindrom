let type = document.getElementById("type")
let display = document.getElementById("display")
let palindrome = document.getElementById("palin")


function reverse() {
    let olika = type.value;
    let ogora = olika.split("").reverse().join("")
   display.value=ogora
   if (  olika ==ogora) {
    palindrome.value = "palindrome"
     
   }
   else{
    palindrome.value = "not palindrome"
   }
}
