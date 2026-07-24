document.addEventListener('DOMContentLoaded', () => {
    // 1. Mobile Menu Toggle
    const navToggle = document.querySelector('.mobile-menu-btn');
    const navMenu = document.querySelector('.nav');

    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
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
    
    // 4. Auto scroll services grid
    const servicesGrid = document.querySelector('.services__grid');
    if (servicesGrid) {
        setInterval(() => {
            // Scroll to the right
            servicesGrid.scrollBy({ left: 1, behavior: 'auto' });
            
            // If reached the end, snap back to start
            if (servicesGrid.scrollLeft >= (servicesGrid.scrollWidth - servicesGrid.clientWidth)) {
                servicesGrid.scrollLeft = 0;
            }
        }, 30); // smooth continuous sliding
    }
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
