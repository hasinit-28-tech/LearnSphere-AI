// =========================================
// LearnSphere AI - Premium JavaScript
// Part 1
// =========================================

// Mobile Navigation

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.querySelector(".nav-links");

if (menuBtn) {

    menuBtn.addEventListener("click", () => {

        navLinks.classList.toggle("active");

    });

}

// =========================================
// Sticky Header
// =========================================

const header = document.querySelector("header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {

        header.style.boxShadow =
            "0 10px 30px rgba(0,0,0,.15)";

    } else {

        header.style.boxShadow =
            "0 5px 25px rgba(0,0,0,.08)";

    }

});

// =========================================
// Scroll To Top Button
// =========================================

const topBtn = document.createElement("button");

topBtn.id = "topBtn";

topBtn.innerHTML = "↑";

document.body.appendChild(topBtn);

window.addEventListener("scroll", () => {

    if (window.scrollY > 350) {

        topBtn.style.display = "block";

    } else {

        topBtn.style.display = "none";

    }

});

topBtn.addEventListener("click", () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});

// =========================================
// Smooth Scroll
// =========================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function (e) {

        e.preventDefault();

        const target = document.querySelector(
            this.getAttribute("href")
        );

        if (target) {

            target.scrollIntoView({

                behavior: "smooth"

            });

        }

    });

});
// =========================================
// Animated Statistics Counter
// =========================================

const counters = document.querySelectorAll(".stat h2, .stat-box h2");

const counterObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            const counter = entry.target;

            const text = counter.innerText;

            const target = parseInt(text.replace(/\D/g, ""));

            const suffix = text.replace(/[0-9]/g, "");

            let current = 0;

            const increment = Math.max(1, Math.ceil(target / 80));

            const updateCounter = () => {

                current += increment;

                if (current >= target) {

                    counter.innerText = target + suffix;

                } else {

                    counter.innerText = current + suffix;

                    requestAnimationFrame(updateCounter);

                }

            };

            updateCounter();

            counterObserver.unobserve(counter);

        }

    });

}, {

    threshold: 0.5

});

counters.forEach(counter => {

    counterObserver.observe(counter);

});

// =========================================
// Fade In Animation
// =========================================

const revealElements = document.querySelectorAll(

    ".course-card, .why-card, .mentor-card, .gallery-card, .resource-card, .testimonial-card, .stat-box"

);

const revealObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.style.opacity = "1";

            entry.target.style.transform = "translateY(0)";

        }

    });

}, {

    threshold: 0.15

});

revealElements.forEach(card => {

    card.style.opacity = "0";

    card.style.transform = "translateY(40px)";

    card.style.transition = "all .8s ease";

    revealObserver.observe(card);

});

// =========================================
// Button Ripple Effect
// =========================================

const buttons = document.querySelectorAll(".btn");

buttons.forEach(button => {

    button.addEventListener("click", function(e){

        const ripple = document.createElement("span");

        ripple.classList.add("ripple");

        this.appendChild(ripple);

        const rect = this.getBoundingClientRect();

        ripple.style.left = (e.clientX - rect.left) + "px";

        ripple.style.top = (e.clientY - rect.top) + "px";

        setTimeout(() => {

            ripple.remove();

        },600);

    });

});
// =========================================
// Course Search
// =========================================

const searchInput = document.getElementById("courseSearch");

if(searchInput){

    searchInput.addEventListener("keyup",()=>{

        const value = searchInput.value.toLowerCase();

        const cards = document.querySelectorAll(".course-card");

        cards.forEach(card=>{

            const text = card.innerText.toLowerCase();

            if(text.includes(value)){

                card.style.display="block";

            }

            else{

                card.style.display="none";

            }

        });

    });

}

// =========================================
// Gallery Filter
// =========================================

const filterButtons=document.querySelectorAll(".filter-btn");
const galleryCards=document.querySelectorAll(".gallery-card");

filterButtons.forEach(button=>{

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

// =========================================
// Registration Form
// =========================================

const registerForm=document.getElementById("registerForm");

if(registerForm){

registerForm.addEventListener("submit",(e)=>{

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
fullname===""||
email===""||
phone===""||
age===""||
city===""||
course===""||
message===""
){

success.style.color="red";

success.innerHTML="⚠ Please fill all the fields.";

return;

}

const emailPattern=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;

if(!emailPattern.test(email)){

success.style.color="red";

success.innerHTML="⚠ Enter a valid email.";

return;

}

if(phone.length!==10||isNaN(phone)){

success.style.color="red";

success.innerHTML="⚠ Enter a valid 10-digit phone number.";

return;

}

success.style.color="green";

success.innerHTML="🎉 Registration Successful! Welcome to LearnSphere AI.";

registerForm.reset();

});

}

// =========================================
// Contact Form
// =========================================

const contactForm=document.getElementById("contactForm");

if(contactForm){

contactForm.addEventListener("submit",(e)=>{

e.preventDefault();

const name=document.getElementById("contactName").value.trim();
const email=document.getElementById("contactEmail").value.trim();
const message=document.getElementById("contactMessage").value.trim();

const result=document.getElementById("contactSuccess");

if(name===""||email===""||message===""){

result.style.color="red";

result.innerHTML="⚠ Please fill all the fields.";

return;

}

const emailPattern=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;

if(!emailPattern.test(email)){

result.style.color="red";

result.innerHTML="⚠ Please enter a valid email.";

return;

}

result.style.color="green";

result.innerHTML="✅ Thank you! Your message has been sent.";

contactForm.reset();

});

}

// =========================================
// Newsletter
// =========================================

const newsletterBtn=document.querySelector(".newsletter .btn");

if(newsletterBtn){

newsletterBtn.addEventListener("click",()=>{

const input=document.querySelector(".newsletter input");

const email=input.value.trim();

const emailPattern=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;

if(email===""){

alert("Please enter your email.");

return;

}

if(!emailPattern.test(email)){

alert("Please enter a valid email.");

return;

}

alert("🎉 Thanks for subscribing!");

input.value="";

});

}
// =========================================
// Active Navigation Highlight
// =========================================

const sections = document.querySelectorAll("section");
const navItems = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 120;

        if (window.scrollY >= sectionTop) {

            current = section.getAttribute("id");

        }

    });

    navItems.forEach(link => {

        if (!current) return;

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {

            link.classList.add("active");

        }

    });

});

// =========================================
// Hero Typing Effect
// =========================================

const heroTitle = document.querySelector(".hero h1");

if(heroTitle){

const originalText = heroTitle.innerHTML;

heroTitle.innerHTML="";

let i=0;

function typeWriter(){

if(i<originalText.length){

heroTitle.innerHTML += originalText.charAt(i);

i++;

setTimeout(typeWriter,30);

}

}

typeWriter();

}

// =========================================
// Floating Hero Cards
// =========================================

const heroStats=document.querySelectorAll(".stat");

heroStats.forEach((card,index)=>{

setInterval(()=>{

card.style.transform="translateY(-8px)";

setTimeout(()=>{

card.style.transform="translateY(0px)";

},800);

},2500+(index*300));

});

// =========================================
// Reading Progress Bar
// =========================================

const progress=document.createElement("div");

progress.id="progressBar";

document.body.appendChild(progress);

window.addEventListener("scroll",()=>{

const totalHeight=document.documentElement.scrollHeight-window.innerHeight;

const progressHeight=(window.pageYOffset/totalHeight)*100;

progress.style.width=progressHeight+"%";

});

// =========================================
// Welcome Message
// =========================================

window.addEventListener("load",()=>{

console.log("Welcome to LearnSphere AI 🚀");

});

// =========================================
// Button Hover Glow
// =========================================

document.querySelectorAll(".btn").forEach(btn=>{

btn.addEventListener("mouseenter",()=>{

btn.style.transition=".3s";

btn.style.boxShadow="0 15px 35px rgba(91,95,239,.35)";

});

btn.addEventListener("mouseleave",()=>{

btn.style.boxShadow="";

});

});

// =========================================
// End
// =========================================