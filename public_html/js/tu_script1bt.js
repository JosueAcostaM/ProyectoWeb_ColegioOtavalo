$( document ).ready(function() {
  
  $(".slider-wrap")
    .append('<span class="prevButton"><i class="fa fa-chevron-circle-left"></i></span>')
    .prepend('<span class="nextButton"><i class="fa fa-chevron-circle-right"></i></span>');

  
  $(".nextButton").click(function() {
    $('.slide').first().appendTo('.slider-wrap');
  });
  
  $(".prevButton").click(function() {
    $('.slide').last().prependTo('.slider-wrap');
  });
  
});