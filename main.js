


//for ai chat bot

const aiDiv = document.querySelector('#aiBody');
const Btn = document.querySelector('.ai');

Btn.addEventListener("click",  () => {
  if (Btn.innerText == "AI") {
    Btn.innerText = "ai";
    
    aiDiv.style.display = "block";
  } else {
    Btn.innerText = "AI";
    
   aiDiv.style.display ="none";
  }
}) 