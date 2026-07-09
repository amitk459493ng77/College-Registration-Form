document.getElementById("admissionForm").addEventListener("submit", function(e){

e.preventDefault();

let name=document.getElementById("name").value.trim();
let email=document.getElementById("email").value.trim();
let mobile=document.getElementById("mobile").value.trim();
let password=document.getElementById("password").value;
let confirmPassword=document.getElementById("confirmPassword").value;

if(name==""){
alert("Enter Full Name");
return;
}

if(email==""){
alert("Enter Email");
return;
}

let emailPattern=/^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

if(!email.match(emailPattern)){
alert("Invalid Email");
return;
}

if(mobile.length!=10){
alert("Enter Valid Mobile Number");
return;
}

if(password.length<6){
alert("Password must contain at least 6 characters");
return;
}

if(password!=confirmPassword){
alert("Password does not match");
return;
}

alert("Registration Successful");

document.getElementById("admissionForm").reset();

});