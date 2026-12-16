$(document).ready(function () {

  $('.my-slider').slick({
    slidesToShow: 3,       
    slidesToScroll: 1,     
    arrows: true,          
    dots: false,           
    infinite: true,       
    autoplay: true,
    autoplaySpeed: 3500,   

    // Chhoti screens ke liye
    responsive: [
      { breakpoint: 900, settings: { slidesToShow: 2 } },   // tablet par 2
      { breakpoint: 600, settings: { slidesToShow: 1 } }    // mobile par 1
    ]
  });

});