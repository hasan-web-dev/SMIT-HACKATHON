const currentUser = JSON.parse(
    localStorage.getItem("loggedInUser")
);

if(currentUser){

document.getElementById("userName").textContent =
currentUser.name;

}

function logout(){

localStorage.removeItem("loggedInUser");

window.location.href="login.html";

}