$(document).on('ready', function() {
    $(".tool_s").slick({
        dots: true,
        arrows: false,
        autoplay: true,
        infinite: true,
        slidesToShow: 5,
        slidesToScroll: 1,
        autoplaySpeed: 2000,
        responsive: [{
                breakpoint: 767,
                settings: {
                    slidesToShow: 3,
                    slidesToScroll: 1,
                    infinite: true,
                    dots: true
                }
            },

            {
                breakpoint: 1023,
                settings: {
                    slidesToShow: 2,
                    slidesToScroll: 2,
                }
            }, {
                breakpoint: 1200,
                settings: {
                    slidesToShow: 3,
                    slidesToScroll: 2,
                }
            }
        ]
    });
    $(".tool_s1").slick({
        dots: true,
        arrows: false,
        autoplay: true,
        infinite: true,
        slidesToShow: 1,
        slidesToScroll: 1,
        responsive: [{
                breakpoint: 767,
                settings: {
                    slidesToShow: 1,
                    slidesToScroll: 1,
                    infinite: true,
                    dots: true
                }
            },

            {
                breakpoint: 1023,
                settings: {
                    slidesToShow: 1,
                    slidesToScroll: 2,
                }
            }, {
                breakpoint: 1200,
                settings: {
                    slidesToShow: 1,
                    slidesToScroll: 2,
                }
            }
        ]
    });
    $(".why_choose").slick({
        dots: true,
        arrows: true,
        autoplay: false,
        infinite: true,
        slidesToShow: 3,
        slidesToScroll: 1,
        responsive: [{
                breakpoint: 767,
                settings: {
                    slidesToShow: 1,
                    slidesToScroll: 1,
                    infinite: true,
                    dots: true
                }
            },

            {
                breakpoint: 1023,
                settings: {
                    slidesToShow: 2,
                    slidesToScroll: 2,
                }
            }, {
                breakpoint: 1200,
                settings: {
                    slidesToShow: 2,
                    slidesToScroll: 2,
                }
            }
        ]
    });
    $(".why_choose1").slick({
        dots: true,
        arrows: true,
        autoplay: false,
        infinite: true,
        slidesToShow: 3,
        slidesToScroll: 1,
        responsive: [{
                breakpoint: 767,
                settings: {
                    slidesToShow: 1,
                    slidesToScroll: 1,
                    infinite: true,
                    dots: true
                }
            },

            {
                breakpoint: 1023,
                settings: {
                    slidesToShow: 2,
                    slidesToScroll: 2,
                }
            }, {
                breakpoint: 1200,
                settings: {
                    slidesToShow: 2,
                    slidesToScroll: 2,
                }
            }
        ]
    });
    $('.regular').slick({
        autoplay: true,
        infinite: true,
        arrows: false,
        dots: false,
        autoplaySpeed: 2000,
        speed: 3000,
        slidesToShow: 1,
        slidesToScroll: 1,
        fade: true,
        pauseOnHover: false
    }).slickAnimation();

    $(".tool_s").slick({
        dots: true,
        arrows: false,
        autoplay: true,
        infinite: true,
        slidesToShow: 4,
        slidesToScroll: 1,
        responsive: [{
                breakpoint: 767,
                settings: {
                    slidesToShow: 1,
                    slidesToScroll: 1,
                    infinite: true,
                    dots: true
                }
            },

            {
                breakpoint: 1023,
                settings: {
                    slidesToShow: 2,
                    slidesToScroll: 2,
                }
            }, {
                breakpoint: 1200,
                settings: {
                    slidesToShow: 3,
                    slidesToScroll: 2,
                }
            }
        ]
    });
    $(".testi_list").slick({
        dots: true,
        arrows: false,
        autoplay: true,
        infinite: true,
        slidesToShow: 2,
        slidesToScroll: 1,
        responsive: [{
                breakpoint: 767,
                settings: {
                    slidesToShow: 1,
                    slidesToScroll: 1,
                    infinite: true,
                    dots: true
                }
            },

            {
                breakpoint: 1023,
                settings: {
                    slidesToShow: 2,
                    slidesToScroll: 1,
                }
            }, {
                breakpoint: 1200,
                settings: {
                    slidesToShow: 2,
                    slidesToScroll: 1,
                }
            }
        ]
    });
});

function check(elem) {
    // use one of possible conditions
    // if (elem.value == 'Other')
    if (elem.selectedIndex == 7) {
        document.getElementById("other-div").style.display = 'block';
    } else {
        document.getElementById("other-div").style.display = 'none';
    }
}
$(document).ready(function() {
    $("#c_lose").click(function() {
        $(".collapse").removeClass("show");
    });
});

$(window).on("scroll touchmove", function() {
    if ($(window).width() < 767) {
        $('#header_nav').toggleClass('top_header', $(document).scrollTop() > $(window).height() * 0.2);
    }
});


document.addEventListener('DOMContentLoaded', function() {
  const dropdown = document.querySelector('.dropdown');
  const dropdownToggle = dropdown.querySelector('.dropdown-toggle');

  dropdownToggle.addEventListener('click', function(e) {
    e.preventDefault();
    dropdown.classList.toggle('open');
  });

  // Optional: Close dropdown when clicking outside
  document.addEventListener('click', function(e) {
    if (!dropdown.contains(e.target)) {
      dropdown.classList.remove('open');
    }
  });
});

//Sticky Nav and Scrollspy

document.addEventListener('DOMContentLoaded', function() {
  const stickyNav = document.querySelector('.sticky-nav');
  const navLinks = document.querySelectorAll('.sticky-nav .nav-link');
  const sections = document.querySelectorAll('section[id]'); // All main sections with IDs
  const firstSection = document.querySelector('#steps-section'); // Use your first section's ID here!

  function onScroll() {
    // 1. Show/hide sticky nav based on first section
    const firstSectionTop = firstSection.offsetTop;
    if (window.scrollY + 10 >= firstSectionTop) {
      stickyNav.classList.add('show');
    } else {
      stickyNav.classList.remove('show');
    }

    // 2. Scrollspy active link highlight
    let scrollPos = window.scrollY || window.pageYOffset;
    let offset = 100; // Adjust if your nav is taller
    sections.forEach(section => {
      const top = section.offsetTop - offset;
      const bottom = top + section.offsetHeight;
      if (scrollPos >= top && scrollPos < bottom) {
        navLinks.forEach(link => link.classList.remove('active'));
        const link = document.querySelector('.sticky-nav .nav-link[href="#' + section.id + '"]');
        if (link) link.classList.add('active');
      }
    });
  }

  window.addEventListener('scroll', onScroll);
  window.addEventListener('resize', onScroll);
  onScroll();

  // Optional: highlight link on click (for keyboard nav)
  navLinks.forEach(link => {
    link.addEventListener('click', function() {
      navLinks.forEach(l => l.classList.remove('active'));
      this.classList.add('active');
    });
  });
});




var header = $("#wrap");
$(window).scroll(function() {
    var scroll = $(window).scrollTop();
    if (scroll >= window.innerHeight) {
        header.addClass("fixed_nav");
    } else {
        header.removeClass("fixed_nav");
    }
});

$('[data-spy="scroll"]').each(function() {
    var $spy = $(this).scrollspy('refresh')
})



    document.getElementById('vid').play();


// testimonials.js

// ================= Testimonials Scroller =================
document.addEventListener("DOMContentLoaded", () => {
  console.log("✅ testimonials.js loaded");

  // Loop through all testimonial scrollers (supports multiple sections)
  document.querySelectorAll(".home-testimonials .ht-scroller").forEach(scroller => {
    const track = scroller.querySelector(".ht-track");
    const prev  = scroller.querySelector(".ht-prev");
    const next  = scroller.querySelector(".ht-next");

    if (!track) return;

    // One step = card width + gap
    const getStep = () => {
      const card = track.querySelector(".ht-card");
      if (!card) return 300;
      const styles = getComputedStyle(track);
      const gap = parseInt(styles.columnGap || styles.gap || "16", 10);
      return card.getBoundingClientRect().width + gap;
    };

    // Button clicks
    prev && prev.addEventListener("click", () => {
      console.log("⬅️ Prev clicked");
      track.scrollBy({ left: -getStep(), behavior: "smooth" });
    });

    next && next.addEventListener("click", () => {
      console.log("➡️ Next clicked");
      track.scrollBy({ left: getStep(), behavior: "smooth" });
    });

    // Drag-to-scroll support
    let isDown = false, startX = 0, startScroll = 0;
    track.addEventListener("pointerdown", e => {
      isDown = true;
      startX = e.clientX;
      startScroll = track.scrollLeft;
      track.setPointerCapture(e.pointerId);
    });
    track.addEventListener("pointermove", e => {
      if (!isDown) return;
      track.scrollLeft = startScroll - (e.clientX - startX);
    });
    track.addEventListener("pointerup", e => {
      isDown = false;
      track.releasePointerCapture(e.pointerId);
    });

    // Keyboard arrow navigation
    track.addEventListener("keydown", e => {
      if (e.key === "ArrowLeft")  track.scrollBy({ left: -getStep(), behavior: "smooth" });
      if (e.key === "ArrowRight") track.scrollBy({ left:  getStep(), behavior: "smooth" });
    });
  });
});


// ================= cyber security section =================
