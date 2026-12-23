document.addEventListener('DOMContentLoaded', function () {
    const filters = document.getElementById('galleryFilters');
    const items = document.querySelectorAll('.gallery-item');

    if (filters && items.length) {
        filters.addEventListener('click', function (e) {
            const btn = e.target.closest('button[data-filter]');
            if (!btn) return;

            const filter = btn.dataset.filter;

            filters.querySelectorAll('button').forEach(b => {
                b.classList.remove('active', 'btn-success');
                b.classList.add('btn-outline-success');
            });

            btn.classList.remove('btn-outline-success');
            btn.classList.add('active', 'btn-success');

            items.forEach(item => {
                if (filter === 'all' || item.dataset.category === filter) {
                    item.style.display = '';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    }

    const form = document.getElementById('registrationForm');
    const formMessage = document.getElementById('formMessage');

    if (form) {
        const nameInput = document.getElementById('name');
        const emailInput = document.getElementById('email');
        const dateInput = document.getElementById('date');
        const agreeInput = document.getElementById('agree');

        form.addEventListener('submit', function (event) {
            event.preventDefault();
            event.stopPropagation();

            let isValid = true;

            if (nameInput.value.trim().length < 2) {
                nameInput.classList.add('is-invalid');
                isValid = false;
            } else {
                nameInput.classList.remove('is-invalid');
            }

            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailPattern.test(emailInput.value.trim())) {
                emailInput.classList.add('is-invalid');
                isValid = false;
            } else {
                emailInput.classList.remove('is-invalid');
            }

            if (!dateInput.value) {
                dateInput.classList.add('is-invalid');
                isValid = false;
            } else {
                dateInput.classList.remove('is-invalid');
            }

            if (!agreeInput.checked) {
                agreeInput.classList.add('is-invalid');
                isValid = false;
            } else {
                agreeInput.classList.remove('is-invalid');
            }

            if (!isValid) {
                return;
            }

            form.reset();
            formMessage.textContent = 'Спасибо! Вы успешно зарегистрированы на экскурсию. Мы свяжемся с вами по email.';
            formMessage.classList.remove('d-none');

            setTimeout(() => {
                formMessage.classList.add('d-none');
            }, 5000);
        });
    }
});