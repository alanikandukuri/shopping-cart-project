function login() {

    const user = document.getElementById("username").value;
    const pass = document.getElementById("password").value;

    const savedUser = localStorage.getItem("username");
    const savedPass = localStorage.getItem("password");

    if(user === savedUser && pass === savedPass){

        localStorage.setItem("loggedIn","true");

        alert("Login Successful");

        window.location.href = "index.html";
    }
    else{
        alert("Invalid Credentials");
    }
}