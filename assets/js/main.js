'use strict'; {

$(function() {
    //menu        
        $('.menu__btn').on('click', function(){
            $('.menu').addClass('open');

            setTimeout(function(){
                $('.menu__header__bar').addClass('open');
            },100);

            setTimeout(function(){
                $('.menu__item--top').addClass('open');
            },0);
            setTimeout(function(){
                $('.menu__item--aboutUs').addClass('open');
            },80);
            setTimeout(function(){
                $('.menu__item--products').addClass('open');
            },160);
            setTimeout(function(){
                $('.menu__item--shoppingGuide').addClass('open');
            },240);
            setTimeout(function(){
                $('.menu__item--salon').addClass('open');
            },300);
            setTimeout(function(){
                $('.menu__item--contact').addClass('open');
            },360);
            setTimeout(function(){
                $('.menu__item--law').addClass('open');
            },420);
        });
        
        $('.menu__btn--close, .menu__item').on('click', function(){
            $('.menu, .menu__header__bar, .menu--item, .menu__item--top, .menu__item--aboutUs, .menu__item--products, .menu__item--shoppingGuide, .menu__item--salon, .menu__item--contact, .menu__item--law').removeClass('open');
        });

    // Loading animation
        const loadingTime = 3000;
        
        // loading screen
            setTimeout(function(){
                $('.loadingScreen__content').addClass('off');
            },1500);
            
            setTimeout(function(){
                $('.loadingScreen').addClass('off');
            },2000);

            setTimeout(function(){
                $('.container').addClass('on');
            },2000);

        // page animation
            setTimeout(function(){
                $('.main').addClass('on');
            },0);

        // msg
            setTimeout(function(){
                $('.mainVisual__frame').addClass('on');
            }, loadingTime+1500);

        // lead
            setTimeout(function(){
                $('.lead--01').addClass('on');
            }, loadingTime);
            setTimeout(function(){
                $('.lead--02').addClass('on');
            }, loadingTime+400);
            setTimeout(function(){
                $('.lead--03').addClass('on');
            }, loadingTime+800);
            
        // star
            setTimeout(function(){
                $('.star--01, .star--02, .star--03, .star--04').addClass('on');
            }, loadingTime+1500);
            
        // scroll down
            setTimeout(function(){
                $('.scrollDown__frame').addClass('on');
            }, loadingTime+2000);

        // section
            // setTimeout(function(){
            //     $('.section--ranking').addClass('on');
            // }, loadingTime+2000);

    // page title
        setTimeout(function(){
            $('.pageTitle').addClass('on');
        }, 0);

    //  Top animation
        // scrollDown
        $(window).on('load scroll', function(){
            const fadeIn = $('.scrollDown__frame');

            fadeIn.each(function(){
                const boxOffset = $(this).offset().top;
                const scrollPos = $(window).scrollTop();
                const wh = $(window).height();

                if(scrollPos > boxOffset - wh*1.2){
                    $(this).removeClass('on');
                    $(this).addClass('out');
                }
            });         
        });

        // fadeIn
        $(window).on('load scroll', function(){
            const fadeIn = $('.section--ranking');

            fadeIn.each(function(){
                const boxOffset = $(this).offset().top;
                const scrollPos = $(window).scrollTop();
                const wh = $(window).height();

                if(scrollPos > boxOffset - wh*1.2){
                    $(this).addClass('fadeIn');
                }
            });         
        });
        
        $(window).on('load scroll', function(){
            const fadeIn = $('.section--newArrivals');

            fadeIn.each(function(){
                const boxOffset = $(this).offset().top;
                const scrollPos = $(window).scrollTop();
                const wh = $(window).height();

                if(scrollPos > boxOffset - wh + 100){
                    $(this).addClass('fadeIn');
                }
            });
        });
        
        $(window).on('load scroll', function(){
            const fadeIn = $('.newArrivals__more__border');

            fadeIn.each(function(){
                const boxOffset = $(this).offset().top;
                const scrollPos = $(window).scrollTop();
                const wh = $(window).height();

                if(scrollPos > boxOffset - wh + 10){
                    $(this).addClass('fadeIn');
                }
            });
        });

        $(window).on('load scroll', function(){
            const fadeIn = $('.section--instagram');

            fadeIn.each(function(){
                const boxOffset = $(this).offset().top;
                const scrollPos = $(window).scrollTop();
                const wh = $(window).height();

                if(scrollPos > boxOffset - wh + 100){
                    $(this).addClass('fadeIn');
                }
            });
        });
    
    // About Us animation
        // main visual
        setTimeout(function(){
            $('.about__mainVisual').addClass('on');
        }, 600);
        
        // lead
        setTimeout(function(){
            $('.about__lead--01').addClass('on');
        }, 1200);

        setTimeout(function(){
            $('.about__lead--02').addClass('on');
        }, 1400);
        
        setTimeout(function(){
            $('.about__lead--03').addClass('on');
        }, 1600);
        
        // image01
        setTimeout(function(){
            $('.about__images__item--01').addClass('on');
        }, 2000);
        
        // image01 txt
        $(window).on('load scroll', function(){
            const fadeIn = $('.about__images__item--01__txt');
            
            fadeIn.each(function(){
                const boxOffset = $(this).offset().top;
                const scrollPos = $(window).scrollTop();
                const wh = $(window).height();
                
                if(scrollPos > boxOffset - wh*2){
                    $(this).addClass('on');
                }
            });
        });

        // image02
            $(window).on('load scroll', function(){
            const fadeIn = $('.about__images__item--02');
            
            fadeIn.each(function(){
                const boxOffset = $(this).offset().top;
                const scrollPos = $(window).scrollTop();
                const wh = $(window).height();
                
                if(scrollPos > boxOffset - wh + 100){
                    $(this).addClass('on');
                }
            });
        });
        
        // image03
            $(window).on('load scroll', function(){
            const fadeIn = $('.about__images__item--03');
            
            fadeIn.each(function(){
                const boxOffset = $(this).offset().top;
                const scrollPos = $(window).scrollTop();
                const wh = $(window).height();
                
                if(scrollPos > boxOffset - wh + 130){
                    $(this).addClass('on');
                }
            });
        });

        // image03 txt
            $(window).on('load scroll', function(){
            const fadeIn = $('.about__images__item--03__txt');
            
            fadeIn.each(function(){
                const boxOffset = $(this).offset().top;
                const scrollPos = $(window).scrollTop();
                const wh = $(window).height();
                
                if(scrollPos > boxOffset - wh + 160){
                    $(this).addClass('on');
                }
            });
        });
    });

    // Products animation
        setTimeout(function(){
            $('.products__img--01').addClass('on');
        },200);
        setTimeout(function(){
            $('.products__img--02').addClass('on');
        },300);
        setTimeout(function(){
            $('.products__img--03').addClass('on');
        },400);
        setTimeout(function(){
            $('.products__img--04').addClass('on');
        },500);
        setTimeout(function(){
            $('.products__img--05').addClass('on');
        },600);
        setTimeout(function(){
            $('.products__img--06').addClass('on');
        },700);
        setTimeout(function(){
            $('.products__img--07').addClass('on');
        },800);
        setTimeout(function(){
            $('.products__img--08').addClass('on');
        },900);
        setTimeout(function(){
            $('.products__img--09').addClass('on');
        },1000);
        setTimeout(function(){
            $('.products__img--10').addClass('on');
        },1100);

    // Detail
        $('.detail__purchase__btn').hover(
            function(){
                $('.detail__purchase__btn__deco').addClass('on');
            },
            function(){
                $('.detail__purchase__btn__deco').removeClass('on');
            }
        );

    // Salon
    if ($('.salon__slider').length) {
            $('.salon__slider').slick({
                infinite: true,
                speed: 1500,
                slidesToShow: 1,
                autoplay: true,
                autoplaySpeed: 2000,
                arrows: true,
                dots: true,
                dotsClass: 'dots__custom', // dotsデフォルトのクラス名からdots__customに変更
                appendArrows: $('.arrow__frame'),
                prevArrow: '<div class="arrow--prev"></div>',
                nextArrow: '<div class="arrow--next"></div>',
            });
    };

}