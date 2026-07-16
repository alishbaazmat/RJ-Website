// Function: Redirects student to the contact form and auto-selects their interest
function enrollNow(programValue) {
    const courseSelect = document.getElementById('courseSelect');
    const contactSection = document.getElementById('contact');
    const studentName = document.getElementById('studentName');

    if (courseSelect && contactSection) {
        courseSelect.value = programValue;
        contactSection.scrollIntoView({ behavior: 'smooth' });
        setTimeout(() => {
            studentName.focus();
        }, 800);
    }
}

document.addEventListener('DOMContentLoaded', () => {

    // --- ACCORDION FAQ LOGIC ---
    const faqQuestions = document.querySelectorAll('.faq-question');

    faqQuestions.forEach(question => {
        question.addEventListener('click', () => {
            const faqItem = question.parentElement;
            const faqAnswer = faqItem.querySelector('.faq-answer');

            // Close the accordion item if it is already open
            if (faqItem.classList.contains('active')) {
                faqAnswer.style.maxHeight = null;
                faqItem.classList.remove('active');
                question.setAttribute('aria-expanded', 'false');
            } else {
                // Close any other open accordion items first
                document.querySelectorAll('.faq-item').forEach(item => {
                    item.classList.remove('active');
                    item.querySelector('.faq-answer').style.maxHeight = null;
                    item.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
                });

                // Open the targeted accordion item
                faqItem.classList.add('active');
                faqAnswer.style.maxHeight = faqAnswer.scrollHeight + "px";
                question.setAttribute('aria-expanded', 'true');
            }
        });
    });

    // --- SCROLL REVEAL ANIMATION ---
    const revealEls = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window && revealEls.length) {
        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('in-view');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.15 });

        revealEls.forEach(el => revealObserver.observe(el));
    } else {
        revealEls.forEach(el => el.classList.add('in-view'));
    }

    // --- BACK TO TOP BUTTON ---
    const backToTop = document.getElementById('backToTop');
    if (backToTop) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 500) {
                backToTop.classList.add('show');
            } else {
                backToTop.classList.remove('show');
            }
        });
        backToTop.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // --- FORM VALIDATION + SUBMISSION LOGIC ---
    const contactForm = document.querySelector('.contact-form');

    function validateField(field) {
        const wrapper = field.closest('div');
        const isValid = field.checkValidity();
        if (wrapper) {
            wrapper.classList.toggle('field-invalid', !isValid);
        }
        return isValid;
    }

    if (contactForm) {
        const fields = contactForm.querySelectorAll('input, select, textarea');

        fields.forEach(field => {
            field.addEventListener('blur', () => validateField(field));
        });

        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            let allValid = true;
            fields.forEach(field => {
                if (!validateField(field)) {
                    allValid = false;
                }
            });

            if (!allValid) {
                const firstInvalid = contactForm.querySelector('.field-invalid input, .field-invalid select, .field-invalid textarea');
                if (firstInvalid) firstInvalid.focus();
                return;
            }

            const name = document.getElementById('studentName').value;
            const email = document.getElementById('studentEmail').value;
            const programSelect = document.getElementById('courseSelect');
            const programText = programSelect.options[programSelect.selectedIndex].text;
            const message = document.getElementById('studentMessage').value;

            // Academy Official Email Address
            const academyEmail = "rjknowledgeacademy@gmail.com";

            const emailSubject = encodeURIComponent(`New Admission Inquiry from ${name} - RJ Knowledge Academy`);
            const emailBody = encodeURIComponent(
                `Hello RJ Knowledge Academy Support,\n\n` +
                `I would like to submit an enrollment inquiry with the following details:\n\n` +
                `---------------------------------------------\n` +
                `Student Name: ${name}\n` +
                `Student Email: ${email}\n` +
                `Selected Course: ${programText}\n` +
                `Message / Details:\n${message}\n` +
                `---------------------------------------------\n\n` +
                `Please get back to me as soon as possible. Thank you!`
            );

            window.location.href = `mailto:${academyEmail}?subject=${emailSubject}&body=${emailBody}`;

            showToast(name, programText);
            contactForm.reset();
            fields.forEach(field => field.closest('div') && field.closest('div').classList.remove('field-invalid'));
        });
    }

    // --- SUCCESS TOAST (lightweight, non-blocking confirmation) ---
    function showToast(userName, userProgram) {
        const existing = document.querySelector('.toast');
        if (existing) existing.remove();

        const toast = document.createElement('div');
        toast.className = 'toast';
        toast.setAttribute('role', 'status');
        toast.innerHTML = `
            <i class="fa-solid fa-circle-check"></i>
            <div>
                <h4>Inquiry ready to send</h4>
                <p>Thanks, <strong>${userName}</strong>! Your mail app is opening with a prepared inquiry for <strong>${userProgram}</strong>.</p>
            </div>
            <button class="toast-close" aria-label="Dismiss">&times;</button>
        `;

        document.body.appendChild(toast);
        requestAnimationFrame(() => toast.classList.add('show'));

        const removeToast = () => {
            toast.classList.remove('show');
            setTimeout(() => toast.remove(), 350);
        };

        toast.querySelector('.toast-close').addEventListener('click', removeToast);
        setTimeout(removeToast, 6000);
    }
});