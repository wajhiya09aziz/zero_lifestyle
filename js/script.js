function dropdown() {

    let li = document.querySelector("#nav-links .first")
    let second = document.querySelector("#nav-links .second")

    let tl = gsap.timeline({ paused: true })
    tl.from(".dropdown", {
        opacity: 0,
        duration: 0.2
    })
    tl.from(".dropdown ul", {
        y: 20,
        stagger: 0.1,
        opacity: 0,
        duration: 0.2
    })

    li.addEventListener("mouseenter", function () {
        tl.play()
    })
    li.addEventListener("mouseleave", function () {
        tl.reverse()
    })

    let stl = gsap.timeline({ paused: true })
    stl.from(".second-dropdown", {
        opacity: 0,
        duration: 0.2
    })
    stl.from(".second-dropdown ul", {
        y: 20,
        stagger: 0.1,
        opacity: 0,
        duration: 0.2
    })

    second.addEventListener("mouseenter", function () {
        stl.play()
    })
    second.addEventListener("mouseleave", function () {
        stl.reverse()
    })
}
dropdown()

function cartopen() {

    let cartopen = document.querySelector("#shopping")
    let cartclose = document.querySelector("#cross")
    let cartitmeline = gsap.timeline({ paused: true })

    cartitmeline.to(".cart-page", {
        x: 0,
        ease: "power1.out",
    })

    cartopen.addEventListener("click", function () {
        cartitmeline.play()
    })
    cartclose.addEventListener("click", function () {
        cartitmeline.reverse()
    })
}
cartopen()

gsap.to(".whats-app img", {
    y: -15,
    yoyo: true,
    repeat: -1,
    duration: 1,
    ease: "power1.out"
})

function searchopen() {

    let searchopen = document.querySelector("#search-icon")
    let searchclose = document.querySelector("#second-cross")
    let searchtmeline = gsap.timeline({ paused: true })

    searchtmeline.to("#search-page", {
        x: 0,
        ease: "power1.out",
    })

    searchopen.addEventListener("click", function () {
        searchtmeline.play()
    })
    searchclose.addEventListener("click", function () {
        searchtmeline.reverse()
    })
}
searchopen()

var swiper = new Swiper(".mySwiper", {
    loop: true,
    autoplay: {
        delay: 3000, disableOnInteraction: false,
    },
    pagination: {
        el: ".swiper-pagination",
        clickable: true,
    },
});


let hamburgericon = document.querySelector(".hamburger-plus-icon")
let hamburgerlinks = document.querySelector(".hamburger-links")

hamburgericon.addEventListener("click", function () {
    hamburgericon.classList.toggle("active")
    hamburgerlinks.classList.toggle("toggle")

})

let hamburger = document.querySelector("#hamburger")
let hamburgercontent = document.querySelector(".hamburger-content")
hamburger.addEventListener("click", function () {
    hamburgercontent.classList.toggle("stoggle")
})

let hamburgercross = document.querySelector("#hamburger-cross")
hamburgercross.addEventListener("click", function () {
    hamburgercontent.classList.remove("stoggle")
})
var swiper = new Swiper(".smySwiper", {
    loop: true,
    autoplay: {
        delay: 2000,
        disableOnInteraction: false
    },
    breakpoints: {
        // 👇 Mobile: 0px – 599px
        0: {
            slidesPerView: 1,
            spaceBetween: 10
        },
        392: {
            slidesPerView: 2,
            spaceBetween: 10,
        },
        // 👇 Small Tablet: 600px – 767px
        600: {
            slidesPerView: 3,
            spaceBetween: 10,
        },
        // 👇 Medium screens: 768px – 1023px
        805: {
            slidesPerView: 4,
            spaceBetween: 12,
        },
        // 👇 Large screens: 1024px – 1279px
        1004: {
            slidesPerView: 5,
            spaceBetween: 10,
        },
        // 👇 Extra large: 1280px and above

    }
});



let loader = gsap.timeline()

loader.from(".loader h3", {
    x: 200,
    opacity: 0,
    stagger: 0.3,
    duration: 2,
})
loader.to(".loader h3", {
    opacity: 0,
    x: -200,
    duration: 1,
    stagger: 0.3
})
loader.to(".loader", {
    y: -800,
    duration: 1
})


let buttons = document.querySelectorAll(".first-animated-cards button")

buttons.forEach(function (button) {
    button.addEventListener("click", function () {
        buttons.forEach(button => button.classList.remove("active"))
        button.classList.toggle("active")
    })
})
let image = document.querySelector(".imageall")
var ai = document.querySelector(".ai")
var stand = document.querySelector(".stand")
var agg = document.querySelector(".agg")

ai.addEventListener("click", function () {
    image.innerHTML = `<img src="img/animated-first-cards.first.jpg" alt="">`
    console.log(1)

})
stand.addEventListener("click", function () {
    image.innerHTML = `<img src="img/sedond-animated.second.jpg" alt="">`
})
agg.addEventListener("click", function () {
    image.innerHTML = `<img src="img/fourth-hero-banner.jpg" alt="">`
})
let sbuttons=document.querySelectorAll(".second-animated-cards button")
sbuttons.forEach(function(button){
    button.addEventListener("click",function(){
     sbuttons.forEach(button=>button.classList.remove("active"))  
    button.classList.toggle("active")
    })
})
let simageall=document.querySelector(".simageall")
let sai=document.querySelector(".sai")
let sstand=document.querySelector(".sstand")
let sagg=document.querySelector(".sagg")

 sai.addEventListener("click",function(){
    simageall.innerHTML=`<img src="img/animated-first-cards.first.jpg" alt="">`
 })

 sstand.addEventListener("click",function(){
    simageall.innerHTML=`<img src="img/sedond-animated.second.jpg" alt="">`
 })
 sagg.addEventListener("click",function(){
    simageall.innerHTML=`<img src="img/fourth-hero-banner.jpg" alt="">`
 })

 let tbuttons=document.querySelectorAll(".third-animated-cards button")

 tbuttons.forEach(function(button){
    button.addEventListener("click",function(){
        tbuttons.forEach(button=>button.classList.remove("active"))
        button.classList.toggle("active")
    })
 })

 let timageall=document.querySelector(".timageall")
let tai=document.querySelector(".tai")
let tstand=document.querySelector(".tstand")
let tagg = document.querySelector(".tagg")

tai.addEventListener("click",function(){
    timageall.innerHTML = `<img src="img/animated-first-cards.first.jpg" alt="">`
})
tstand.addEventListener("click",function(){
       timageall.innerHTML=`<img src="img/sedond-animated.second.jpg" alt="">`
  
})
tagg.addEventListener("click",function(){
        timageall.innerHTML=`<img src="img/fourth-hero-banner.jpg" alt="">`

})


 var swiper = new Swiper(".tmySwiper", {
      slidesPerView: 4,
      spaceBetween: 8,
      pagination: {
        el: ".swiper-pagination",
        clickable: true,
      },
       breakpoints: {
    0: {
      slidesPerView: 1.1,
    },
  450:{
      slidesPerView:1.4
  },
  550:{
        slidesPerView:1.7
  },
  640:{
    slidesPerView:2
  },
  750:{
  slidesPerView:2.5
  },
    900: {
      slidesPerView: 3,
    },
    1024: {
      slidesPerView: 4,
    }
  }
    });