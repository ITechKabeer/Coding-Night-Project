const emailLogin = document.querySelector(".email")
const passwordLogin = document.querySelector(".password")

document.querySelector("#login").addEventListener("click", function(){
    if(!emailLogin.value || !passwordLogin.value){
        return alert("All fields are required")
    }
    if(passwordLogin.value.length < 8){
        return alert("password must be 8 Characters")
    }

    const allUsers = JSON.parse(localStorage.getItem("allusers")) || [];

   const isExist =  allUsers.find(function(userData){
     return userData.email == emailLogin.value
    })

    console.log(isExist, "is exist this email");
    if(!isExist){
        return alert("Please Create Your Account First")
    }

    if(isExist.password == passwordLogin.value){
        alert("congratulations! We are Signing up you")
        window.location = "/index.html"
    }else{
        alert("Incorrect Password")
    }
})