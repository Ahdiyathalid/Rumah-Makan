window.addEventListener("load",()=>{

    setTimeout(()=>{

        const preloader =
        document.getElementById("preloader");

        preloader.style.opacity="0";

        preloader.style.transition=
        "opacity .8s ease";

        setTimeout(()=>{

            preloader.remove();

        },800);

    },2500);

});

/* ============================= */
/* STICKY NAVBAR */
/* ============================= */

window.addEventListener("scroll",()=>{

    const navbar=
    document.querySelector(".navbar");

    navbar.classList.toggle(
        "scrolled",
        window.scrollY > 50
    );

});

/* ============================= */
/* BURGER MENU */
/* ============================= */

const burger=
document.querySelector(".burger");

const mobileMenu=
document.querySelector(".mobile-menu");

burger.addEventListener("click",()=>{

    burger.classList.toggle("active");

    mobileMenu.classList.toggle("active");

});



/* ============================= */
/* CLOSE MOBILE MENU */
/* ============================= */

document
.querySelectorAll(".mobile-menu a")
.forEach(link=>{

    link.addEventListener("click",()=>{

        mobileMenu.classList.remove("active");

    });

});


/* ============================= */
/* SCROLL REVEAL */
/* ============================= */

function reveal(){

    const reveals=
    document.querySelectorAll(".reveal");

    reveals.forEach(item=>{

        const windowHeight=
        window.innerHeight;

        const top=
        item.getBoundingClientRect().top;

        if(top < windowHeight - 100){

            item.classList.add("active");

        }

    });

}

window.addEventListener(
    "scroll",
    reveal
);

reveal();


const menuData = {

    ayam: {

        title: "Ayam Taliwang",

        image: "AyamTaliwang.jpg",

        description:
        "Ayam Taliwang adalah ikon kuliner Lombok yang terkenal dengan perpaduan rasa pedas, gurih dan aroma rempah yang kuat.",

        ingredients:
        "Ayam Kampung, Cabai, Bawang Merah, Bawang Putih, Terasi",

        spicy:
        "Sangat Pedas",

        price:
        "Rp35.000"

    },

    plecing: {

        title:
        "Plecing Kangkung",

        image:
        "PelecingKangkung.jpg",

        description:
        "Kangkung segar yang direbus dan disajikan bersama sambal tomat khas Lombok.",

        ingredients:
        "Kangkung, Cabai, Tomat, Terasi",

        spicy:
        "Pedas",

        price:
        "Rp15.000"

    },

    rembiga: {

        title:
        "Sate Ayam",

        image:
        "SateKambing.jpg",

        description:
        "Daging ayam lembut dengan bumbu kacang yang manis dan kaya rempah.",

        ingredients:
        "Daging Ayam, Cabai, Ketumbar, Bawang",

        spicy:
        "Sedang",

        price:
        "Rp15.000"

    },

    balap: {

        title:
        "Nila Goreng",

        image:
        "NilaGoreng.jpg",

        description:
        "Nila goreng maknyus dengan lalap timun dan dan sambal khas pedas.",

        ingredients:
        "Ikan Nila, Timun, Sambal",

        spicy:
        "Pedas",

        price:
        "Rp30.000"

    },

    ikan: {

        title:
        "Cumi Bakar Lombok",

        image:
        "CumiBakar.jpg",

        description:
        "Cumi segar bakar dengan bumbu khas Lombok dan sambal pedas menggugah selera.",

        ingredients:
        "Cumi Segar, Jeruk, Bawang, Cabai",

        spicy:
        "Sedang",

        price:
        "Rp20.000"

    },

    beberuk: {

        title:
        "Ayam Bakar",

        image:
        "AyamBakar.jpg",

        description:
        "Ayam bakar manis dengan sambal khas Lombok yang penuh cita rasa.",

        ingredients:
        "Ayam, Cabai, Kecap, Madu, Jeruk Limau",

        spicy:
        "Sedang",

        price:
        "Rp35.000"

    }

};

function openModal(menu){

    const data = menuData[menu];

    document.getElementById("modalTitle")
    .innerText = data.title;

    document.getElementById("modalImage")
    .src = data.image;

    document.getElementById("modalDescription")
    .innerText = data.description;

    document.getElementById("modalIngredients")
    .innerText = data.ingredients;

    document.getElementById("modalSpicy")
    .innerText = data.spicy;

    document.getElementById("modalPrice")
    .innerText = data.price;

    document
    .getElementById("menuModal")
    .classList.add("showModal");

}

function closeModal(){

    document
    .getElementById("menuModal")
    .classList.remove("showModal");

}

window.addEventListener("click", function(e){

    const modal =
    document.getElementById("menuModal");

    if(e.target === modal){

        closeModal();

    }

});

/* ============================= */
/* FAQ */
/* ============================= */

const faqItems =
document.querySelectorAll(".faq-item");

faqItems.forEach(item => {

    const btn =
    item.querySelector(".faq-question");

    btn.addEventListener("click", () => {

        item.classList.toggle("active");

    });

});