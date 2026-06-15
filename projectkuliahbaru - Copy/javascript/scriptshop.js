const navbar = document.querySelector(".navbar");
const hero = document.querySelector(".hero");

window.addEventListener("scroll", function(){


const heroHeight = hero.offsetHeight;

if(window.scrollY > heroHeight - 100){
    navbar.classList.add("scrolled");
}
else{
    navbar.classList.remove("scrolled");
}


});

const mobileMenu = document.getElementById("mobileMenu");
const menuOpen = document.getElementById("menuOpen");
const menuClose = document.getElementById("menuClose");

menuOpen.addEventListener("click", () => {
mobileMenu.classList.add("active");
document.body.style.overflow = "hidden";
});

menuClose.addEventListener("click", () => {
mobileMenu.classList.remove("active");
document.body.style.overflow = "auto";
});

const form = document.getElementById("orderForm");
const dialogBox = document.getElementById("dialog-box");

form.addEventListener("submit", function(e){


e.preventDefault();

const customerName = document.getElementById("customerName").value.trim();
const email = document.getElementById("email").value.trim();
const service = document.getElementById("service").value;

const transfer = document.getElementById("transfer");
const cash = document.getElementById("cash");

const antiReflective = document.getElementById("antiReflective");
const blueLight = document.getElementById("blueLight");
const premiumCase = document.getElementById("premiumCase");

const policy = document.getElementById("policy");

let errorMessage = "";

if(customerName === ""){
    errorMessage = "Customer name must be filled";
}
else if(customerName.length < 3){
    errorMessage = "Customer name must be at least 3 characters";
}
else if(email === ""){
    errorMessage = "Email must be filled";
}
else if(!email.includes("@")){
    errorMessage = "Email must contain @";
}
else if(service === ""){
    errorMessage = "Please select a frame";
}
else if(!transfer.checked && !cash.checked){
    errorMessage = "Please choose a payment method";
}
else if(
    !antiReflective.checked &&
    !blueLight.checked &&
    !premiumCase.checked
){
    errorMessage = "Please choose at least one add-on";
}
else if(!policy.checked){
    errorMessage = "You must agree to the terms and conditions";
}
else{
    errorMessage = "Order placed successfully";
    form.reset();
}

dialogBox.innerHTML = errorMessage;
dialogBox.style.display = "block";

setTimeout(() => {
    dialogBox.style.display = "none";
}, 3000);


});
