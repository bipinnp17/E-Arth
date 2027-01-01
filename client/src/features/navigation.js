


//* responsive navigation menu

export const menuToggle = document.getElementById("menu-toggle");
export const navLinks = document.getElementById("nav-links");

console.log("Menu button:", menuToggle);
console.log("Navigation links", navLinks);

//open and close the menu

menuToggle.addEventListener("click", function(){
    navLinks.classList.toggle("active");

    const isOpen = navLinks.classList.contains("active");

    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu"
    );

    menuToggle.textContent = isOpen ? "✕" : "☰";

});

//close the menu after clicking a navigation link

navLinks.querySelectorAll("a").forEach(function(link){
    link.addEventListener("click", function(){
        navLinks.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation menu");
        menuToggle.textContent = "☰";
    });

});

//close the menu when pressing Escape
document.addEventListener("keydown", function(event){
    if(event.key==="Escape"){
        navLinks.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation menu");
        menuToggle.textContent= "☰";

    }
});

/*auto year change*/

export const yearElement =  document.getElementById("current-year");

if (yearElement){
    yearElement.textContent = new Date().getFullYear();
}
