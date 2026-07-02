// Typing Effect

const text = [
    "Software Developer",
    "ASP.NET MVC Developer",
    "C# Developer",
    "Java Developer"
];

let count = 0;
let index = 0;
let current = "";
let letter = "";

(function type(){

    if(count === text.length){

        count = 0;

    }

    current = text[count];

    letter = current.slice(0, ++index);

    document.getElementById("typing").textContent = letter;

    if(letter.length === current.length){

        count++;

        index = 0;

        setTimeout(type,1500);

    }else{

        setTimeout(type,120);

    }

})();


// Dark Mode

const themeBtn = document.getElementById("theme-btn");

themeBtn.onclick = ()=>{

    document.body.classList.toggle("dark");

};


// Mobile Menu

const menuBtn=document.getElementById("menu-btn");

const nav=document.querySelector(".nav-links");

menuBtn.onclick=()=>{

    nav.classList.toggle("active");

};


// Scroll Button

const topBtn=document.getElementById("topBtn");

window.onscroll=()=>{

    if(document.documentElement.scrollTop>300){

        topBtn.style.display="block";

    }else{

        topBtn.style.display="none";

    }

};

topBtn.onclick=()=>{

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

};


// Contact Form

document.getElementById("contactForm").addEventListener("submit",function(e){

    e.preventDefault();

    alert("Thank you! Your message has been received.");

    this.reset();

});