document.addEventListener('DOMContentLoaded', () => {
  const player      = document.getElementById('player');
  player.volume = 0.5;
  let   currentTrack = '';

  document.querySelectorAll('.vinilo').forEach(vinilo => {
    vinilo.addEventListener('mouseenter', () => {
      const url = vinilo.dataset.track;

      if (url !== currentTrack) {
        player.src       = url;
        currentTrack     = url;
        player.currentTime = 0;
      }

      player.play();
    });

    vinilo.addEventListener('mouseleave', () => {
      player.pause();
    });
  });
});


jQuery(document).ready(function ($) {
        $(".slider-img").on("click", function () {
          $(".slider-img").removeClass("active");
          $(this).addClass("active");
        });
});


$(document).ready(function(){
  $("a").on('click', function(event) {
    if (this.hash !== "") {
      event.preventDefault();
      var hash = this.hash;

      $('html, body').animate({
        scrollTop: $(hash).offset().top
      }, 800, function(){

        window.location.hash = hash;
      });
    }
  });
});