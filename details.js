function saveDetails(){

  const deathType =
  document.getElementById("deathType").value;

  const deathTime =
  document.getElementById("deathTime").value;

  localStorage.setItem(
    "deathType",
    deathType
  );

  localStorage.setItem(
    "deathTime",
    deathTime
  );

  window.location.href =
  "final.html";
}