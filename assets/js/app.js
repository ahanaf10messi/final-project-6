let searching = document.querySelector(`.mobile_searching`)
let searchBody = document.querySelector(`#mobile`)

searching.addEventListener('click', function () {

   searchBody.classList.add('mobile_search_active')
});

let cross = document.querySelector('.close')

cross.addEventListener('click', function () {

   searchBody.classList.remove('mobile_search_active')
});

//BANNER STARTS

$('.parent_slider').slick({
   dots: true,
   infinite: true,
   autoplay: true,
   autoplaySpeed: 2000,
   nextArrow: `<span class="right"><iconify-icon icon="solar:arrow-right-linear" width="24" height="24"></iconify-icon></span>`,
   prevArrow: `<span class="left"><iconify-icon icon="solar:arrow-left-linear" width="24" height="24"></iconify-icon></span>`,
});


$('.category-button').categoryFilter();

// BANNER ENDS

const tooltipTriggerList = document.querySelectorAll('[data-bs-toggle="tooltip"]')
const tooltipList = [...tooltipTriggerList].map(tooltipTriggerEl => new bootstrap.Tooltip(tooltipTriggerEl))

const buttons = document.querySelectorAll('.category-button');
const items = document.querySelectorAll('.boxes');

$('#getting-started').countdown('2033/12/31', function (event) {
   $('.day').html(event.strftime('%d'));
   $('.hour').html(event.strftime('%H'));
   $('.min').html(event.strftime('%M'));
   $('.sec').html(event.strftime('%S'));

});

let close = document.querySelector(`.klose`)
let news = document.querySelector("#news")

window.addEventListener("load", function () {
   setTimeout(() => {
      news.classList.add("active");
   }, "2000");
})

close.addEventListener("click", function () {
   news.classList.remove("active")
})

const popup = document.querySelector(".pop");






