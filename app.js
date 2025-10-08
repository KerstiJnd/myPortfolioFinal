const btnHamburger = document.querySelector(".hamburger");
const menuPanel = document.querySelector(".menu-panel");
const menuLinks = document.querySelectorAll(".menu-panel a");
const frameImage = document.querySelector("#frame");
const images = ["1.work.jpg", "2.work.jpg", "3.work.jpg", "4.work.jpg", "5.work.jpg", "6.work.jpg"];
const modal = document.querySelector(".modal");
const btnOpenModal = document.querySelector("#btn-open-form");
const inputName = document.querySelector("#name");
const inputEmail = document.querySelector("#email");
const inputMessage = document.querySelector("#message");
const contactForm = document.querySelector(".contact-form");

let currentImageIndex = 0;


contactForm.addEventListener("submit", (event)=>{
    event.preventDefault();

    const name = inputName.value;
    const email = inputEmail.value;
    const message = inputMessage.value;

    const formData = {
        userName: name,
        userEmail: email,
        userMessage: message
    };

    localStorage.setItem("name", JSON.stringify(formData.userName));
    localStorage.setItem("email", JSON.stringify(formData.userEmail));
    localStorage.setItem("message", JSON.stringify(formData.userMessage));

    console.log("Form submitted:", formData);

    if(window.innerWidth < 600){
        contactForm.classList.remove("active");
    }

    contactForm.reset();
});

btnOpenModal.addEventListener("click", ()=>{
    modal.style.display = "flex";
    contactForm.classList.add("active");
});


modal.addEventListener("click", (event) => {
    if (window.innerWidth < 600){
        if (!contactForm.contains(event.target)){
            contactForm.classList.remove("active");
        }
    }
});

frameImage.addEventListener("click", ()=>{
    if(window.innerWidth<992) {
    currentImageIndex++;//+1

    if(currentImageIndex >= images.length){
        currentImageIndex = 0;
    }
    frameImage.src ="images/" + images [currentImageIndex];
}
});

btnHamburger.addEventListener("click", ()=> {
    menuPanel.classList.toggle("active");
});

document.addEventListener("click", (event)=>{
    if(!menuPanel.contains(event.target) && !btnHamburger.contains(event.target)) {
        menuPanel.classList.remove("active");
    }

})

menuLinks.forEach((link)=>{

    link.addEventListener("click", ()=>{
        menuPanel.classList.remove("active");
    })

});