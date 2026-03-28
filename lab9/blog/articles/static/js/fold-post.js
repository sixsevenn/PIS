document.addEventListener('DOMContentLoaded', function() {
    var foldBtns = document.getElementsByClassName("fold-button");
    for (var i = 0; i < foldBtns.length; i++) {
        foldBtns[i].addEventListener("click", function(e) {
            console.log("clicked");
            var post = e.target.closest('.one-post');
            var isFolded = post.classList.contains('folded');

            if (isFolded) {
                post.classList.remove('folded');
                e.target.textContent = "свернуть";
            } else {
                post.classList.add('folded');
                e.target.textContent = "развернуть";
            }
        });
    }
});