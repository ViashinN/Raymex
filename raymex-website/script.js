const menu=document.querySelector('.menu');const nav=document.querySelector('#nav');menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false');}));document.querySelector('#contact-form').addEventListener('submit',e=>{e.preventDefault();document.querySelector('.form-note').textContent='Preview successful. No message was sent or stored.';});
/* =========================
   SCROLL REVEAL OBSERVER
   ========================= */

const revealElements = document.querySelectorAll(
    '#about > div, ' +
    '#services > .eyebrow, ' +
    '#services > h2, ' +
    '#services > p, ' +
    '.cards article, ' +
    '#projects > .eyebrow, ' +
    '#projects > h2, ' +
    '#projects > p, ' +
    '.project-grid article, ' +
    '#contact > div, ' +
    '#contact form'
);

if ('IntersectionObserver' in window) {

    const revealObserver = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add('visible');

                    observer.unobserve(entry.target);
                }

            });

        },
        {
            threshold: 0.1
        }
    );

    revealElements.forEach(element => {

        if (element.getBoundingClientRect().top >= window.innerHeight) {

            element.classList.add('scroll-reveal');

            revealObserver.observe(element);
        }

    });
}
