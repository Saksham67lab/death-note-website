const text =
"The human whose name is written in this note shall die.";

let i = 0;

function typing(){

  if(i < text.length){

    document.getElementById("typingText").innerHTML +=
    text.charAt(i);

    i++;

    setTimeout(typing, 45);
  }
}

typing();

function writeName(){

  const name =
  document.getElementById("nameInput").value;

  if(name === ""){
    return;
  }

  localStorage.setItem(
    "victimName",
    name
  );

  window.location.href =
  "details.html";
}