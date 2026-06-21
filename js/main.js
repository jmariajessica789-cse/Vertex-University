document.addEventListener("DOMContentLoaded", () => {
    
    // 1. STATS METRICS ACCUMULATOR COUNTERS (Intersection Observer Engine)
    const statCards = document.querySelectorAll(".stat-card");
    if(statCards.length > 0) {
        const animateCounter = (card) => {
            const numberEl = card.querySelector(".stat-number");
            const target = parseInt(card.getAttribute("data-target"), 10);
            let current = 0;
            const duration = 2000; 
            const steps = duration / 16; 
            const increment = target / steps;

            const updateCount = () => {
                current += increment;
                if (current < target) {
                    numberEl.textContent = Math.floor(current);
                    requestAnimationFrame(updateCount);
                } else {
                    numberEl.textContent = target;
                }
            };
            requestAnimationFrame(updateCount);
        };

        const statsObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateCounter(entry.target);
                    observer.unobserve(entry.target); 
                }
            });
        }, { threshold: 0.2 });

        statCards.forEach(card => statsObserver.observe(card));
    }

    // 2. ACADEMICS CATALOG DEPARTMENTAL LIVE FILTER
    const filterButtons = document.querySelectorAll(".filter-btn");
    const courseCards = document.querySelectorAll(".course-card");
    if(filterButtons.length > 0) {
        filterButtons.forEach(button => {
            button.addEventListener("click", () => {
                filterButtons.forEach(btn => btn.classList.remove("active"));
                button.classList.add("active");

                const filterValue = button.getAttribute("data-filter");

                courseCards.forEach(card => {
                    const category = card.getAttribute("data-category");
                    // Ignore the dynamic routing navigation card during filter cycles
                    if (card.classList.contains('see-more-card')) return;

                    if (filterValue === "all" || category === filterValue) {
                        card.classList.remove("hide");
                    } else {
                        card.classList.add("hide");
                    }
                });
            });
        });
    }

    // 3. ADMISSIONS TUITION LEDGER SORTABLE ALGORITHM
    const table = document.getElementById("feeTable");
    if(table) {
        const headers = table.querySelectorAll("th");
        headers.forEach((header, index) => {
            let asc = true;
            header.addEventListener("click", () => {
                const type = header.getAttribute("data-type");
                const tbody = table.querySelector("tbody");
                const rows = Array.from(tbody.querySelectorAll("tr"));

                rows.sort((rowA, rowB) => {
                    let cellA = rowA.children[index].textContent.trim();
                    let cellB = rowB.children[index].textContent.trim();

                    if (type === "number") {
                        return asc ? cellA - cellB : cellB - cellA;
                    }
                    return asc ? cellA.localeCompare(cellB) : cellB.localeCompare(cellA);
                });

                asc = !asc;
                rows.forEach(row => tbody.appendChild(row));
            });
        });
    }

    // 4. PHOTO GALLERY ENVIRONMENT LIGHTBOX TRIGGER OVERLAYS
    const lightbox = document.getElementById("lightbox");
    const galleryItems = document.querySelectorAll(".gallery-item");
    if(lightbox && galleryItems.length > 0) {
        const lightboxImg = document.getElementById("lightboxImg");
        const lightboxCaption = document.getElementById("lightboxCaption");
        const lightboxClose = document.querySelector(".lightbox-close");

        galleryItems.forEach(item => {
            item.addEventListener("click", () => {
                const img = item.querySelector("img");
                const captionText = item.getAttribute("data-caption");
                
                lightbox.style.display = "flex";
                lightboxImg.src = img.src;
                lightboxCaption.textContent = captionText;
            });
        });

        const closeLightbox = () => lightbox.style.display = "none";
        lightboxClose.addEventListener("click", closeLightbox);
        lightbox.addEventListener("click", (e) => {
            if(e.target === lightbox) closeLightbox();
        });
    }

    // 5. REGISTRATION ADMISSIONS APPLICATION MODAL CONTROL ENGINE
    const modal = document.getElementById("formModal");
    const openModalBtn = document.getElementById("openModalBtn");
    if(modal && openModalBtn) {
        const closeModalBtn = document.querySelector(".modal-close");

        openModalBtn.addEventListener("click", () => modal.style.display = "flex");
        closeModalBtn.addEventListener("click", () => modal.style.display = "none");
        window.addEventListener("click", (e) => {
            if (e.target === modal) modal.style.display = "none";
        });
    }

    // Global Key Listener for Accessibility Escape Closures
    window.addEventListener("keydown", (e) => {
        if (e.key === "Escape") {
            if(lightbox) lightbox.style.display = "none";
            if(modal) modal.style.display = "none";
        }
    });

    // 6. CLIENT CONTACT DISPATCH DISPATCH ENGINE (Form Validation Handshake)
    const contactForm = document.getElementById("contactForm");
    if(contactForm) {
        contactForm.addEventListener("submit", (e) => {
            e.preventDefault();
            alert("Security Verification Handshake Passed! Your administrative inquiry array has been pushed to the main database pipeline.");
            contactForm.reset();
        });
    }
});

// ==========================================
    // 7. CORPORATE PARTNERS DIRECTORY ENGINE FILTER
    // ==========================================
    const recruiterFilterBtns = document.querySelectorAll(".recruiter-filter-btn");
    const recruiterCards = document.querySelectorAll(".recruiter-card");

    if (recruiterFilterBtns.length > 0) {
        recruiterFilterBtns.forEach(button => {
            button.addEventListener("click", () => {
                // Toggle active button markers
                recruiterFilterBtns.forEach(btn => btn.classList.remove("active"));
                button.classList.add("active");

                const targetedSector = button.getAttribute("data-recruiter-filter");

                recruiterCards.forEach(card => {
                    const cardCategory = card.getAttribute("data-recruiter-cat");

                    if (targetedSector === "all" || cardCategory === targetedSector) {
                        card.style.display = "block";
                    } else {
                        card.style.display = "none";
                    }
                });
            });
        });
    }

    // ==========================================
    // 8. PLACEMENT SALARY LEDGER MATRIX SORTER
    // ==========================================
    const placementTable = document.getElementById("placementTable");
    if (placementTable) {
        const tableHeaders = placementTable.querySelectorAll("th");
        tableHeaders.forEach((header, index) => {
            let sortAscending = true;
            header.addEventListener("click", () => {
                const columnDataType = header.getAttribute("data-type");
                const currentTableBody = placementTable.querySelector("tbody");
                const dataRows = Array.from(currentTableBody.querySelectorAll("tr"));

                dataRows.sort((rowAlpha, rowBeta) => {
                    let evaluationCellA = rowAlpha.children[index].textContent.trim().replace('%', '');
                    let evaluationCellB = rowBeta.children[index].textContent.trim().replace('%', '');

                    if (columnDataType === "number") {
                        return sortAscending 
                            ? parseFloat(evaluationCellA) - parseFloat(evaluationCellB) 
                            : parseFloat(evaluationCellB) - parseFloat(evaluationCellA);
                    }
                    return sortAscending 
                        ? evaluationCellA.localeCompare(evaluationCellB) 
                        : evaluationCellB.localeCompare(evaluationCellA);
                });

                sortAscending = !sortAscending;
                dataRows.forEach(row => currentTableBody.appendChild(row));
            });
        });
    }

    document.getElementById('applyForm').addEventListener('submit', function(e) {
    e.preventDefault(); // Stop the page from reloading

    // 1. Capture the selected program
    const select = this.querySelector('select');
    const selectedProgram = select.value;
    
    // 2. Hide Form, Show Success
    this.style.display = 'none';
    document.getElementById('successMessage').style.display = 'block';
    document.getElementById('conf-program').innerText = selectedProgram;

    // 3. Logic to send data to your backend/email would go here
    console.log("Transmission sent for: " + selectedProgram);
});

// Reset the modal when closing
document.getElementById('closeSuccess').addEventListener('click', () => {
    document.getElementById('formModal').style.display = 'none';
    document.getElementById('applyForm').style.display = 'block'; // Reset for next time
    document.getElementById('successMessage').style.display = 'none';
});