// تأثيرات الظهور عند التمرير
const scrollReveal = () => {
    const elements = document.querySelectorAll('.course-card, .group');
    elements.forEach(el => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight - 100) {
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
        }
    });
};

document.querySelectorAll('.course-card, .group').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'all 0.6s ease-out';
});

window.addEventListener('scroll', scrollReveal);
window.addEventListener('load', scrollReveal);