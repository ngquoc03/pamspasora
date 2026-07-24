document.addEventListener('DOMContentLoaded', () => {
    // 1. Mobile Menu Toggle
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');

    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => {
            navMenu.classList.toggle('show-menu');
        });
    }

    // 2. Journey Cards Interaction
    const journeyCards = document.querySelectorAll('.journey-card');
    journeyCards.forEach(card => {
        card.addEventListener('click', () => {
            // Remove active from all
            journeyCards.forEach(c => c.classList.remove('active'));
            // Add active to clicked
            card.classList.add('active');
        });
    });

    // 3. FAQ Accordion
    const faqItems = document.querySelectorAll('.faq__item');
    
    faqItems.forEach(item => {
        const header = item.querySelector('.faq__header');
        
        header.addEventListener('click', () => {
            // Close other open items
            faqItems.forEach(otherItem => {
                if (otherItem !== item && otherItem.classList.contains('active')) {
                    otherItem.classList.remove('active');
                    otherItem.querySelector('.faq__content').style.maxHeight = null;
                }
            });

            // Toggle current item
            item.classList.toggle('active');
            const content = item.querySelector('.faq__content');
            
            if (item.classList.contains('active')) {
                content.style.maxHeight = content.scrollHeight + "px";
            } else {
                content.style.maxHeight = null;
            }
        });
    });

    // Init first FAQ item height
    const firstActiveFaq = document.querySelector('.faq__item.active .faq__content');
    if(firstActiveFaq) {
        firstActiveFaq.style.maxHeight = firstActiveFaq.scrollHeight + "px";
    }
});
