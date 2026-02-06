/* script.js */

document.addEventListener('DOMContentLoaded', () => {
    
    // --- FEATURE 1: Button Hover Effects ---
    const buttons = document.querySelectorAll('.btn, .cta-button');

    buttons.forEach(button => {
        button.addEventListener('mouseenter', () => {
            button.classList.add('btn-hover-js'); 
        });

        button.addEventListener('mouseleave', () => {
            button.classList.remove('btn-hover-js');
        });
    });

    // --- FEATURE 2: Reservation API Handling ---
    const reservationForm = document.getElementById('reservationForm');

    if (reservationForm) {
        reservationForm.addEventListener('submit', async (e) => {
            // 1. Prevent default HTML form submission (which reloads the page)
            e.preventDefault();

            // 2. Gather data from the form
            const formData = {
                name: document.getElementById('name').value.trim(),
                email: document.getElementById('email').value.trim(),
                phone: document.getElementById('phone').value.trim(),
                date: document.getElementById('date').value,
                guests: parseInt(document.getElementById('guests').value),
                message: document.getElementById('message').value.trim()
            };

            // 3. Client-Side Validation (Check for errors before sending)
            let errorMessage = "";
            if (!formData.name) errorMessage += "- Name is required.\n";
            if (!formData.email.includes('@')) errorMessage += "- Invalid email.\n";
            if (!formData.date) errorMessage += "- Date is required.\n";
            
            if (errorMessage) {
                alert("Please fix the following:\n" + errorMessage);
                return; // Stop here if validaton fails
            }

            // 4. API SIMULATION
            const apiEndpoint = 'https://jsonplaceholder.typicode.com/posts'; 

            // Change button text to show "loading" state
            const submitBtn = reservationForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerText;
            submitBtn.innerText = "Sending...";
            submitBtn.disabled = true;

            try {
                // sending the request
                const response = await fetch(apiEndpoint, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(formData) // Convert JS object to JSON string
                });

                // 5. Handle the response
                if (response.ok) {
                    const result = await response.json();
                    console.log("Server Response:", result); // See the fake response in console
                    
                    alert(`Success! Reservation confirmed for ${formData.name}.\n(ID: ${result.id})`);
                    reservationForm.reset(); // Clear the form
                } else {
                    throw new Error('Server responded with an error');
                }

            } catch (error) {
                console.error("API Error:", error);
                alert("Something went wrong connecting to the server. Please try again.");
            } finally {
                // Reset button state regardless of success or failure
                submitBtn.innerText = originalText;
                submitBtn.disabled = false;
            }
            // --- FEATURE 3: Gallery Lightbox ---
     const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const closeBtn = document.querySelector('.close-lightbox');
    const galleryImages = document.querySelectorAll('.gallery-item img');

        if (lightbox && galleryImages.length > 0) {
        
            // Open Lightbox on image click
            galleryImages.forEach(img => {
                img.addEventListener('click', () => {
                    lightbox.style.display = "block";
                    lightboxImg.src = img.src; // Set popup image to clicked image
            });
        });

            // Close Lightbox on 'X' click
            closeBtn.addEventListener('click', () => {
                lightbox.style.display = "none";
        });

            // Close Lightbox when clicking outside the image
            lightbox.addEventListener('click', (e) => {
                if (e.target === lightbox) {
                    lightbox.style.display = "none";
            }
        });
    }
        });
    }
});