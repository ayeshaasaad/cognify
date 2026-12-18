$(document).ready(function () {

    $(window).scroll(function () {

        if ($(window).scrollTop() > 50) {

            $("header").addClass("scrolled");

        } else {

            $("header").removeClass("scrolled");

        }

    });

// MOBILE MENU

$(".menu-toggle").click(function () {

    $(".navbar-content").toggleClass("open");

    $(this).attr(
        "aria-expanded",
        $(".navbar-content").hasClass("open")
    );

});


// Close menu when a link is clicked

$(".navbar-content a").click(function () {

    $(".navbar-content").removeClass("open");

    $(".menu-toggle").attr("aria-expanded", "false");

});


// Reset menu when returning to desktop

$(window).resize(function () {

    if ($(window).width() > 768) {

        $(".navbar-content").removeClass("open");

        $(".menu-toggle").attr("aria-expanded", "false");

    }

});

// SLIDER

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

// PARTNERs
$('.partners-slider').slick({

    slidesToShow: 5,
    slidesToScroll: 1,

    arrows: false,
    dots: false,

    infinite: true,
    autoplay: true,

    autoplaySpeed: 0,
    speed: 4000,

    cssEase: 'linear',
    pauseOnHover: true,

    responsive: [

        {
            breakpoint: 1100,
            settings: {
                slidesToShow: 4
            }
        },

        {
            breakpoint: 850,
            settings: {
                slidesToShow: 3
            }
        },

        {
            breakpoint: 600,
            settings: {
                slidesToShow: 2
            }
        }

    ]

});

    $("#pricing-tabs").tabs();
    $("#parent-tabs").tabs();
    $("#school-tabs").tabs();

    $("#faq-accordion").accordion({

    collapsible: true,
    active: false,
    heightStyle: "content",
    icons: false,
    // animate: 300

    });

    let selectedCategory = "all";

    // Category buttons

    $(".filter-btn").click(function () {

        $(".filter-btn").removeClass("active");

        $(this).addClass("active");

        selectedCategory = $(this).data("filter");

        filterCourses();

    });


// Search bar

    $("#course-search").on("input", function () {

        filterCourses();

    });

    function filterCourses() {

        let searchText = $("#course-search").val().toLowerCase();

        let count = 0;

        $(".course-card").each(function () {

            let category = $(this).data("category");

            let title = $(this).find("h3").text().toLowerCase();

            let categoryMatch =
                selectedCategory === "all" ||
                selectedCategory === category;

            let searchMatch = title.includes(searchText);

            if (categoryMatch && searchMatch) {

                $(this).show();
                count++;

            } else {

                $(this).hide();

            }

        });

        $("#course-count").text(count + " courses");

        if (count === 0) {
            $("#no-courses").show();
        } else {
            $("#no-courses").hide();
        }

    }



// Set the initial course count

    filterCourses();


// Form
$("#schoolForm").on("submit", function (e) {
    e.preventDefault(); 

    var ok = true;

    // Har required field check karo
    $("#schoolForm [required]").each(function () {
      if ($.trim($(this).val()) === "") {
        $(this).addClass("error");
        $(this).siblings(".msg").show();
        ok = false;
      } else {
        $(this).removeClass("error");
        $(this).siblings(".msg").hide();
      }
      
 var phone = $.trim($("input[name='phone']").val());
 var phoneRegex = /^03[0-9]{9}$/;

 if (phone !== "" && !phoneRegex.test(phone)) {
   $("input[name='phone']").addClass("error");
  $("input[name='phone']").siblings(".msg").text("please write a valid phone number (03XXXXXXXXX)").show();  ok = false;
}
    });

    if (ok == false) {
      return; 
    }

    
      $("#schoolForm")[0].reset();
      $("#success").show();
    });

});