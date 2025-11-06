
$(window).scroll(function () {
  curr = $(this).scrollTop();
  h = $('#header').height();
  if (curr >= h) {
    $('#header').addClass('is-hidden');
  } else {
    $('#header').removeClass('is-hidden');
  }
});



gsap.to("#header", {
  scrollTrigger: {
    trigger: ".sc-work",
    start: "top 10%",
    endTrigger: ".sc-vision",
    end: "top 10%",
    toggleActions: "play none none reverse",
    toggleClass: { targets: "#header", className: "is-color" },
  }
});



gsap.registerPlugin(ScrollTrigger);

// ✅ 초기 세팅
const navLinks = gsap.utils.toArray('#header .link-nav');
const snsLinks = gsap.utils.toArray('#header .link-sns');
const navBg = document.querySelector('#header .nav-wrap');
const navVideo = document.querySelector('#header .thumb-wrap video'); // ✅ 비디오 선택자 추가

gsap.set(navBg, { xPercent: 20, opacity: 0 });
gsap.set([...navLinks, ...snsLinks], { yPercent: 50, opacity: 0 });
gsap.set(navVideo, { yPercent: 10 }); // ✅ 처음엔 아래로 숨김

// ✅ 타임라인
const navOpen = gsap.timeline({
  paused: true,
});

navOpen
  // 배경 진입
  .to(navBg, {
    xPercent: 0,
    opacity: 1,
    duration: 0.35,
    ease: "power2.out"
  }, "s")

  // ✅ 비디오 등장 (배경 다음)
  .to(navVideo, {
    yPercent: 0,
    duration: 1,
    ease: "power3.out"
  }, "s+=0.1")

  // 메뉴 링크 등장
  .to(navLinks, {
    yPercent: 0,
    opacity: 1,
    duration: 0.35,
    stagger: 0.06,
    ease: "power2.out"
  }, "s+=0.2")

  // sns 링크 등장
  .to(snsLinks, {
    yPercent: 0,
    opacity: 1,
    duration: 0.35,
    stagger: 0.06,
    ease: "power2.out"
  }, "s+=0.3");

// ✅ 클릭 이벤트
$('#header .menu-area').on('click', function (e) {
  e.preventDefault();

  const opening = !$('body').hasClass('is-fixed');
  $('body').toggleClass('is-fixed', opening);

  if (opening) {
    navOpen.restart();
  } else {
    navOpen.reverse();
  }
});



// ✅ #header .nav-item.contact 클릭시에 #footer로 이동
$('#header .nav-item.contact a').on('click', function (e) {
  e.preventDefault();

  $('body').removeClass('is-fixed');

  const target = $(this).attr('href');

  $('html, body').animate({
    scrollTop: $(target).offset().top
  }, 600);
});


// ✅ #header .nav-item.work 클릭시에 #main .sc-work로 이동
$('#header .nav-item.work a').on('click', function (e) {
  e.preventDefault();

  $('body').removeClass('is-fixed');

  const target = $(this).attr('href');

  $('html, body').animate({
    scrollTop: $(target).offset().top
  }, 600);
});



// ✅ GSAP + ScrollTrigger + Lenis 초기화
history.scrollRestoration = "manual";
gsap.registerPlugin(ScrollTrigger);

const lenis = new Lenis();
lenis.on("scroll", ScrollTrigger.update);
gsap.ticker.add((time) => lenis.raf(time * 800));
gsap.ticker.lagSmoothing(0);



window.addEventListener("resize", () => {
  setTimeout(() => {
    ScrollTrigger.refresh();
    lenis.raf(0);
  }, 200);
});



// ✅ 인트로 한 번만 실행
const play = sessionStorage.getItem("play");

window.addEventListener("load", () => {
  if (play) {
    gsap.set(".intro", { opacity: 0, pointerEvents: "none" });
    gsap.set(".visual", { opacity: 1, visibility: "visible" });
    visualStart();
    lenis.start();
    return;
  }

  sessionStorage.setItem("play", "true");
  lenis.stop();

  const introTl = gsap.timeline({
    defaults: { ease: "power3.out" },
    onComplete: () => {
      lenis.start();
    },
  });

  introTl
    .to(".desc-01", { opacity: 1, filter: "blur(0px)", duration: 1 })
    .to(".desc-01", { opacity: 0, filter: "blur(12px)", duration: 0.5})
    .to(".desc-02", { opacity: 1, filter: "blur(0px)", duration: 0.9 })
    .to(".desc-02", { opacity: 0, filter: "blur(12px)", duration: 0.5})
    .to(".intro", { opacity: 0, pointerEvents: "none", duration: 0.6 })

    .add(() => {
      visualStart();
    });
});


gsap.set(".visual", { filter: "blur(12px)" });

// ✅ 인트로 후 비주얼 애니메이션
function visualStart() {
  const visualTl = gsap.timeline({
    defaults: { ease: "power3.out", duration: 1 },
    invalidateOnRefresh: true,
  });

  visualTl
    .from("#header .logo-desc", { yPercent: 100, opacity: 0},"a")
    .from("#header .btn-menu", { yPercent: 100, opacity: 0},"a")
    .to(".visual", { filter: "blur(0px)", duration: 0.8, ease: "power2.out" }, 0)

    .from(".visual .txt-01 .desc", { yPercent: 100, opacity: 0, stagger: 0.1 }, "<")
    .from(".visual .txt-02 .desc", { yPercent: 100, opacity: 0, stagger: 0.1 }, "<")
    .from(".visual .video", {
      scale: 0.5,
      opacity: 0,
      duration: 0.8,
      stagger: 0.2,
      ease: "back.out(1.7)",
    }, "<")
    .from(".visual .desc-wrap .desc", { opacity: 0, y: 40, duration: 1 }, "<");
}



// ✅ 각 work-item이 스크롤될 때 자연스럽게 등장
gsap.utils.toArray(".work-item").forEach((item, i) => {
  gsap.from(item, {
    scrollTrigger: {
      trigger: item,
      start: "top 90%",
      toggleActions: "play none none reverse",
    },
    yPercent: 50,
    opacity: 0,
    duration: 1,
    ease: "power3.out",
  });
});

// vision 섹션 등장 애니메이션
const vision = gsap.timeline({
  scrollTrigger: {
    trigger: ".sc-vision",
    start: "top 90%",
    end: "bottom 60%",
    toggleActions: "play none none reverse",

  }
});

vision
  .from(".title-wrap", {
    yPercent: 20,
    opacity: 0,
    duration: 0.9,
    ease: "power3.out"
  })
  .from(".vision-wrap", {
    yPercent: 20,
    opacity: 0,
    duration: 1,
    ease: "power3.out"
  }, "-=0.35");














