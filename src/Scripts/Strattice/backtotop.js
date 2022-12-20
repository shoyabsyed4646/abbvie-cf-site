$(document).ready(function () {

    $(window).scroll(function () {
        if ($(window).scrollTop() > ($(window).height() / 3)) {
            $('.backToTop').show();
        } else {
            $('.backToTop').hide();
        }
    });

    $('.backToTop').click(function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
});