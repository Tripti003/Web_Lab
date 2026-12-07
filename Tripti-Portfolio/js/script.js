// Shared interactions for all pages. Requires jQuery to be loaded first.
$(function () {
  // Mobile navigation
  $(".nav-toggle").on("click", function () {
    const isOpen = $(this).attr("aria-expanded") === "true";
    $(this).attr("aria-expanded", String(!isOpen));
    $(".nav-links").toggleClass("open");
  });

  // Close mobile menu after choosing a page
  $(".nav-links a").on("click", function () {
    $(".nav-links").removeClass("open");
    $(".nav-toggle").attr("aria-expanded", "false");
  });

  // Smooth-scroll for in-page links
  $('a[href^="#"]').on("click", function (event) {
    const target = $(this.getAttribute("href"));
    if (target.length) {
      event.preventDefault();
      $("html, body").animate({ scrollTop: target.offset().top - 85 }, 450);
    }
  });

  // Dynamic footer year
  $(".current-year").text(new Date().getFullYear());

  // Print controls
  $("#printResume, #printBiodata").on("click", function () {
    window.print();
  });
});
