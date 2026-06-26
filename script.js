// ===============================
// Mobile Navigation
// ===============================

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.querySelector(".nav-links");

if (menuBtn) {
    menuBtn.addEventListener("click", () => {
        navLinks.classList.toggle("active");
    });
}

// ===============================
// Sticky Navbar Shadow
// ===============================

window.addEventListener("scroll", () => {
    const header = document.querySelector("header");

    if (window.scrollY > 50) {
        header.style.boxShadow = "0 8px 20px rgba(0,0,0,0.15)";
    } else {
        header.style.boxShadow = "0 2px 15px rgba(0,0,0,0.08)";
    }
});

// ===============================
// Scroll To Top Button
// ===============================

const topBtn = document.createElement("button");

topBtn.innerHTML = "↑";
topBtn.id = "topBtn";

document.body.appendChild(topBtn);

topBtn.style.display = "none";

window.addEventListener("scroll", () => {

    if (window.scrollY > 400) {
        topBtn.style.display = "block";
    } else {
        topBtn.style.display = "none";
    }

});

topBtn.onclick = () => {

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

};

// ===============================
// Newsletter Validation
// ===============================

const subscribeBtn = document.querySelector(".newsletter .btn");

if(subscribeBtn){

subscribeBtn.addEventListener("click",()=>{

const email=document.querySelector(".newsletter input").value;

if(email===""){

alert("Please enter your email.");

return;

}

if(!email.includes("@")){

alert("Enter a valid email.");

return;

}

alert("Thank you for subscribing!");

document.querySelector(".newsletter input").value="";

});

}
// =========================
// Course Search
// =========================

const search = document.getElementById("courseSearch");

if(search){

search.addEventListener("keyup",()=>{

const value=search.value.toLowerCase();

const cards=document.querySelectorAll(".course-card");

cards.forEach(card=>{

const text=card.innerText.toLowerCase();

if(text.includes(value)){

card.style.display="block";

}

else{

card.style.display="none";

}

});

});

}
// =========================
// Gallery Filter
// =========================

const filterButtons = document.querySelectorAll(".filter-btn");
const galleryCards = document.querySelectorAll(".gallery-card");

filterButtons.forEach(button => {

button.addEventListener("click",()=>{

filterButtons.forEach(btn=>btn.classList.remove("active"));

button.classList.add("active");

const filter=button.dataset.filter;

galleryCards.forEach(card=>{

if(filter==="all"){

card.style.display="block";

}

else if(card.classList.contains(filter)){

card.style.display="block";

}

else{

card.style.display="none";

}

});

});

});
// =========================
// Registration Form Validation
// =========================

const registerForm = document.getElementById("registerForm");

if(registerForm){

registerForm.addEventListener("submit",function(e){

e.preventDefault();

const fullname=document.getElementById("fullname").value.trim();
const email=document.getElementById("email").value.trim();
const phone=document.getElementById("phone").value.trim();
const age=document.getElementById("age").value.trim();
const city=document.getElementById("city").value.trim();
const course=document.getElementById("course").value;
const message=document.getElementById("message").value.trim();

const success=document.getElementById("successMessage");

if(
fullname==="" ||
email==="" ||
phone==="" ||
age==="" ||
city==="" ||
course==="" ||
message===""){

success.style.color="red";
success.innerHTML="Please fill all fields.";

return;

}

if(phone.length!=10 || isNaN(phone)){

success.style.color="red";
success.innerHTML="Enter a valid 10-digit mobile number.";

return;

}

success.style.color="green";

success.innerHTML="🎉 Registration Successful! We will contact you soon.";

registerForm.reset();

});

}
// =========================
// Contact Form Validation
// =========================

const contactForm = document.getElementById("contactForm");

if(contactForm){

contactForm.addEventListener("submit",function(e){

e.preventDefault();

const name=document.getElementById("contactName").value.trim();

const email=document.getElementById("contactEmail").value.trim();

const message=document.getElementById("contactMessage").value.trim();

const result=document.getElementById("contactSuccess");

if(name===""||email===""||message===""){

result.style.color="red";

result.innerHTML="Please fill all fields.";

return;

}

if(!email.includes("@")){

result.style.color="red";

result.innerHTML="Please enter a valid email.";

return;

}

result.style.color="green";

result.innerHTML="✅ Your message has been sent successfully!";

contactForm.reset();

});

}
