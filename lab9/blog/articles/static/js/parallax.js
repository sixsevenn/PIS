$(document).ready(function() {
    var scrolled = 0;
    var $parallaxElements = $('.icons-for-parallax img');
    var $logo = $('.logo');

    $(window).scroll(function() {
        scrolled = $(window).scrollTop();

        // Иконки
        for (var i = 0; i < $parallaxElements.length; i++) {
            var yPosition = scrolled * 0.15 * (i + 1);
            $parallaxElements.eq(i).css({
                transform: 'translateY(' + yPosition + 'px)'
            });
        }

        // Логотип
        var logoPosition = scrolled * 0.85;

        $logo.css({
            transform: 'translateY(' + logoPosition + 'px)'
        });
    });
});