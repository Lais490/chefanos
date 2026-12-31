//Strings
const chefName = "Chefanos";
const phone = "+61 400 000 000";
const email = "contact@chefanos.com";
const instagram = "@chefanos";





//Number
const numberOfDishes = 12;



//Boolean
const isRestaurantOpen = true;



//Valor que pode mudar
let availableTables = 8;

//Mostrar informacoes no console
console.log("Restaurant:", chefName);
console.log("Phone:", phone);
console.log("Email:", email);
console.log("Instagram:", instagram);
console.log("Number od dishes:", numberOfDishes);
console.log("Restaurant open:", isRestaurantOpen);
console.log("Available tables:", availableTables);  


//Condicoes

const hour = new Date().getHours();
let greeting;

if (hour <12){
    greeting ="Good Morning!";
} else if (hour <18){
    greeting = "Good Afternoon!";
} else {
    greeting = "Goog Evening!";
}



const greetingElement = document.getElementById("greeting");
if (greetingElement){
    greetingElement.innerText = greeting;
}

//Funcoes

function showWelcomeMessage() {
    alert("Welcome to Chefanos");
}

function scrollToCards() {
    const cardsSection = document.querySelector("#cards");

    if(cardsSection) {
        cardsSection.scrollIntoView({
            behavior: "smooth"
        });
    }
}

const cardsButton = document.querySelector("#cardsButton");
if (cardsButton) {
    cardsButton.addEventListener("click", scrollToCards)
}

const welcomeButtons = document.querySelectorAll(".welcomeButton");
welcomeButtons.forEach( (button) => {
    button.addEventListener("click", showWelcomeMessage);
});


const bookingBtn = document.querySelector(".btn")

if (bookingBtn) {
    bookingBtn.addEventListener("click", () => {
        alert("Thank you for your interest!");
    });
}

const menu = document.querySelector(".navs");
const button = document.querySelector(".menu-button");

if (button && menu){
button.addEventListener("click", () =>{
    menu.classList.toggle("open");

    const isOpen = menu.classList.contains("open");
    button.setAttribute("aria-expanded", String(isOpen));
    button.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu"
    );
});
}


const modal = document.querySelector(".modal");
const openModalButton = document.querySelector(".open-modal");
const closeModalButton = document.querySelector(".close-modal")
if (modal && openModalButton && closeModalButton){
openModalButton.addEventListener("click", () =>{
    modal.classList.add("open");

});

closeModalButton.addEventListener("click", () =>{
    modal.classList.remove("open");
});
}

//dishes

const gallery = document.querySelector("#gallery");
//URLs DE FOTOS de comida do unsplash
const foodImages = [

    {title:"Lamb",
     category:"Main",
     price: 54,
     image: "//images.unsplash.com/photo-1616671285410-2a676a9a433d?q=80&w=2235&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"

    },
    
    {title:"Panacotta",
    category:"Dessert",
    price: 26,
    image: "//images.unsplash.com/photo-1452968011964-24f8831c43c3?q=80&w=2340&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
    },

    {title:"Salmon",
    category:"Canape",
    price: 17,
    image:  "https://images.unsplash.com/photo-1745742370451-db82ec200809?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
    }
];
if (gallery) {
    gallery.innerHTML += "<h3>Our Special Dishes</h3>";
}
if(gallery){
    for (let i = 0; i <15; i++){

    foodImages.forEach((photo, index) =>{
        const image = document.createElement("img");

        image.src = photo.image;
        image.alt = photo.title;
        image.loading = "lazy";
        gallery.appendChild(image);
    });


}
}

//filters

const filtered = foodImages.filter(
    d => d.category === "Dessert"
);

console.log(filtered);


const dishInfo = document.querySelector("#dish-info");

if (dishInfo) {
   foodImages.forEach((dish) => {
        dishInfo.innerHTML += `<p>${dish.title} -${dish.category} - $${dish.price}</p>`;
   });
}





const cards = document.querySelectorAll(".card");
const observer = new IntersectionObserver ((entries) =>{
    entries.forEach((entry) =>{
        if (entry.isIntersecting){
            entry.target.classList.add("visible");
        }
    });
});

cards.forEach((card)=> {
    observer.observe(card);
});


//form contact

const form = document.querySelector(".contact-form");

if (form) {
const saved = localStorage.getItem("name");
if (saved) {
    document.querySelector("#name").value = saved;
}

    form.addEventListener("submit", (event) =>{
        event.preventDefault();


const name= document.querySelector("#name").value;
const phone= document.querySelector("#phone").value;
const email= document.querySelector("#email").value;
const message= document.querySelector("#message").value;

if (name.trim() === "") {
    alert("Please enter your name.");
    return;
}

if (phone.trim() === "") {
    alert("Please enter your phone.");
    return;
}

if (email.trim() === "") {
    alert("Please enter your email.");
    return;
}
//se nao for o formato desejado(tambem a mesma premissa para telefone;)
if (!email.includes("@")) {
    alert("Please enter a valid email.");
    return;
}

//para armazenar os dados
localStorage.setItem("name", name);

alert("Form validated successfully!");
form.reset();

    });
}

//Wather API

async function loadWeather() {
   console.log("Weather functionn started");
    const response = await fetch("https://api.open-meteo.com/v1/forecast?latitude=-33.87&longitude=151.21&current=temperature_2m");
    const data = await response.json();
    console.log(response);
    console.log(data);
    const temperature = data.current.temperature_2m;
    console.log(temperature);

}

loadWeather();