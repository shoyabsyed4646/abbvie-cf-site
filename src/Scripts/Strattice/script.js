

$(window).on('scroll', function (event) {

    var scrollValue = $(window).scrollTop();

    if (scrollValue > 100) {

        $('.navbar').addClass('fixed-top');
        //$(".navbar .navbar-collapse").css("top", "70px");


    } else {

        $('.navbar').removeClass('fixed-top');
        //$(".navbar .navbar-collapse").css("top", "85px");
        //if ($('#navbarSupportedContent').hasClass('show')) {
        //    $('.navbar-toggler').trigger('click');
        //}

    }

});

$(document).ready(function () {

    $('#regForm .form-group .form-check-label input[type=checkbox]').val('unselected');

    $('#regForm .form-group .form-check-label').each(function () {
        var t = $(this).find('input[type=checkbox]').attr("name");
        var v = $(this).text();

        var input = document.createElement("input");
        input.setAttribute("name", t);
        input.setAttribute("type", "hidden");
        input.setAttribute("value", "Hidden_" + $.trim(v));
        $(this).append(input);

    });




    $('nav div.navbar-collapse ul li a').on('click', function () {
        $('nav div.navbar-collapse ul li').removeClass('activeMenuheader');
        $(this).parent().addClass('activeMenuheader');
    });

    //menu-hamburger
    var pathname = window.location.pathname;



    $('.navbar-toggler').on('click', function () {
        //$('nav div.navbar-collapse ul li').removeClass('activeMenuheader');
        if ($(this).attr('aria-expanded') == 'false') {

            $(this).parents('nav').addClass('menuexpanded');

        }
    });

    $(document).on('hidden.bs.collapse', '.navbar-collapse', function () {
        $(this).parents('nav').removeClass('menuexpanded');
    });

    //Start: Inner page scroll script
    $('.navbar .navbar-nav li a').on('click', function () {
        if ($('.navbar .navbar-nav li a').attr('href').slice('#')[1] == '#') {
            var anchor_target = $(this).attr('href').split('#');
            if (document.querySelectorAll('.fixed-top').length == 0) {
                var navheight = 150;
            } else {
                navheight = $('nav.fixed-top').height() + 50;
            }
            $('html, body').animate({
                scrollTop: $('#' + anchor_target[1]).offset().top - navheight
            }, 500);
        }
    });
    //End: Inner page scroll script


    //riskfactors
    $('#regForm .form-group .form-check-label input[type=checkbox]').on('click', function () {
        if ($(this).prop('checked') == true) {
            var str = $(this).parent('.form-check-label').text();
            $(this).val($.trim(str) + "_checked");
        } else {
            $(this).val("unselected");
        }
    });

    if($(window).width() < 767) {
        $('.isi-area__expand').on('click', function (e) {
e.preventDefault();
var attr = $(this).attr('href').split('#')[1];
$("body, html").animate({
    scrollTop: $('#' + attr).offset().top - $('header').innerHeight()
}, 1000);
return false;
});
}


    // ISI show/hide
    setTimeout(function () {
        window.checkStickyWarning();
    }, 100);
    $(window).on("scroll resize", function () {
        $(".isi-area.fixed .container-fluid .row").css('height', '30px');
        window.checkStickyWarning();
    });
    var originalWarning = $(".isi-area.on-page"),
        stickyWarning = $(".isi-area.fixed");

    window.checkStickyWarning = function () {
        if (stickyWarning.offset().top + 80 >= originalWarning.offset().top) {
            stickyWarning.css({ "visibility": "hidden" });
            $('.cookie-section').css('bottom', 0);
            //$('.isi-area.fixed .isi-header').css('display', 'none');
            localStorage.setItem('hide-isiheader', true);
        } else {
            $('.cookie-section').css('bottom', $('.isi-area.fixed').innerHeight());
            stickyWarning.css({ "visibility": "visible" });
            if ($(window).scrollTop() == 0) {
                //$(".isi-area.fixed .container-fluid .row").css('height', '190px');
                $(".isi-area.fixed .container-fluid .row").css('height', '155px');
            }

        }
        if ($(window).scrollTop() + $(window).height() >= $('.footer-section').offset().top) {
            $('.cookie-section').css('position', 'relative');
        } else {
            $('.cookie-section').css('position', 'fixed');
        }
    }

    resetBannerBgHeight();
    //High Contrast Mode
    $('.hc-mode-select').on('click', function () {
        if ($(this).attr('data-contrast-mode') == "off") {
            $(this).attr({
                'data-contrast-mode': "on",
                'aria-pressed': "true"
            });
            //var link = $('head').find('link[href="/Styles/Strattice/Styles/hc-style.css"][rel="stylesheet"]');
            //if (link.length == 0) {
            //    $('head').append('<link rel="stylesheet" href="/Styles/Strattice/Styles/hc-style.css"/>');
            //}
        }
        else {
            $(this).attr({
                'data-contrast-mode': "off",
                'aria-pressed': "false"
            });
            // $('head').remove('<link rel="stylesheet" href="/Styles/hc-style-min.css"/>');
        }
        highContrastCheck();
        highContrast();
    });

    function highContrastCheck() {
        if ($('.hc-mode-select').attr('data-contrast-mode') == "on") {
            sessionStorage.setItem('highContrast', 'true');
        }
        else {
            sessionStorage.removeItem('highContrast');
        }
    }

    function highContrast() {
        if (sessionStorage.getItem('highContrast')) {
            $('.hc-mode-select').attr({ 'data-contrast-mode': "on", 'aria-pressed': 'true' });
            $('body').addClass('hc-mode');
            //var link = $('head').find('link[href="/Styles/Strattice/Styles/hc-style.css"][rel="stylesheet"]');
            //if (link.length == 0) {
            //    $('head').append('<link rel="stylesheet" href="/Styles/Strattice/Styles/hc-style.css"/>');
            //}
        }
        else {
            $('.hc-mode-select').attr({ 'data-contrast-mode': "off", 'aria-pressed': 'false' });
            $('body').removeClass('hc-mode');
        }
    }

    highContrast();

});



var cachedWidth = $(window).width();

$(window).resize(function () {

    var newWidth = $(window).width();

    if (newWidth !== cachedWidth) {

        resetBannerBgHeight();

        cachedWidth = newWidth;

    }

});



function resetBannerBgHeight() {

    $('.talk_to_surgeon .item-img img').each(function () {           // Note: {.post-thumb img} is css selector of the image tag

        if ($(this).hasClass('d-lg-inline-block') && $(window).width() > 767) {

            $('.talk_to_surgeon .item-img  .bnrstrtch').remove();



        } else {

            if ($(this).hasClass('d-sm-inline-block') && $(window).width() < 767) {

                $('.talk_to_surgeon .item-img .bnrstrtch').remove();



                $(this).parent().siblings(".item-content").css('position', 'relative');

                var height = $(this).parent().siblings(".item-content").outerHeight();

                $(this).parent().siblings(".item-content").css('position', 'absolute');



                var t = $(this),

                    s = 'url(' + t.attr('src') + ')',

                    p = t.parent(),

                    d = $('<div class="bnrstrtch"></div>');

                t.css({

                    'cssText': 'display: none !important'

                });

                p.append(d);

                d.css({

                    'height': height,          // Note: You can change it for your needs

                    'background-size': '100% 100%',

                    'background-repeat': 'no-repeat',

                    'background-position': 'center',

                    'background-image': s

                });

            }

        }

    });

}

//social share
var y = window.location.href;
function fbShare() {
    var shareUrl = 'https://www.facebook.com/sharer/sharer.php?u=' + y;
    var win = window.open(shareUrl, 'Share On Facebook', getWindowOptions());
    win.opener = null; // 2
}

function twitterShare() {
    var shareUrl = 'https://twitter.com/intent/tweet?url=' + y;
    var win = window.open(shareUrl, 'Share On Twitter', getWindowOptions());
    win.opener = null; // 2
}
var getWindowOptions = function () {
    var width = 700;
    var height = 350;
    var left = (window.innerWidth / 2) - (width / 2);
    var top = (window.innerHeight / 2) - (height / 2);

    return [
        'resizable,scrollbars,status',
        'height=' + height,
        'width=' + width,
        'left=' + left,
        'top=' + top
    ].join();
};
    //social share ends
