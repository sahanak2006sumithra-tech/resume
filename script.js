$(function () {
  // Show or hide a skills list when its heading is clicked
  $(".toggle").on("click", function () {
    var open = $(this).attr("aria-expanded") === "true";
    $(this).attr("aria-expanded", !open);
    $(this).parent().next("ul").slideToggle();
  });
});
