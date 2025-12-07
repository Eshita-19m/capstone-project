// FAQs Accordion Functionality

function toggleAccordion(id) {
    const content = document.getElementById(content-${id});
    const header = content.previousElementSibling; // This is the header element

    // Check if the content is currently visible
    if (content.classList.contains('show')) {
        content.classList.remove('show');
        header.classList.remove('active'); // Optional: Add active state to header
    } else {
        // Optional: Close all other open accordions
        document.querySelectorAll('.accordion-content').forEach(item => {
            if (item.classList.contains('show')) {
                 item.classList.remove('show');
                 item.previousElementSibling.classList.remove('active');
            }
        });
        
        // Open the clicked accordion
        content.classList.add('show');
        header.classList.add('active');
    }
}