$(document).ready(function() {
    // Эффект подсветки статьи при наведении
    $('.one-post').hover(
        function(event) {
            console.log("event.target:", event.target);
            console.log("event.currentTarget:", event.currentTarget);

            $(event.currentTarget).find('.one-post-shadow')
                .animate({ opacity: 0.15 }, 300);
        },
        function(event) {
            $(event.currentTarget).find('.one-post-shadow')
                .animate({ opacity: 0 }, 300);
        }
    );

    // Увеличение логотипа при наведении
    var originalWidth = $('.header img').width();
    $('.header img').hover(
        function() {
            $(this).animate({ width: originalWidth + 20 }, 300);
        },
        function() {
            $(this).animate({ width: originalWidth }, 300);
        }
    );
});