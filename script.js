document.addEventListener('DOMContentLoaded', function() {
    
    // 1. Scroll-triggered animations (Fade-in effect)
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target); // Only animate once
            }
        });
    }, observerOptions);

    const sections = document.querySelectorAll('.fade-in-section');
    sections.forEach(section => {
        observer.observe(section);
    });


    // 2. Geolocation "Locate Me" Mock
    const locationTrigger = document.querySelector('.location-trigger');
    const locationText = locationTrigger ? locationTrigger.querySelector('a') : null;

    if (locationTrigger) {
        locationTrigger.addEventListener('click', function(e) {
            e.preventDefault();
            if (navigator.geolocation) {
                // Change text to indicate loading
                const originalText = locationText.textContent;
                locationText.textContent = "Locating...";
                
                navigator.geolocation.getCurrentPosition(
                    (position) => {
                        // Success
                        console.log("Location found:", position.coords);
                        locationText.textContent = "Nearby Restaurant Found";
                        setTimeout(() => {
                            alert(`Found McDonald's near you!\nLat: ${position.coords.latitude.toFixed(2)}, Long: ${position.coords.longitude.toFixed(2)}`);
                        }, 500);
                    },
                    (error) => {
                        // Error
                        alert("Unable to retrieve your location. Please check your browser settings.");
                        locationText.textContent = originalText;
                    }
                );
            } else {
                alert("Geolocation is not supported by this browser.");
            }
        });
    }

    // 3. Search Bar Expand Interaction (Visual Only Mock)
    const searchTrigger = document.querySelector('.search-trigger');
    if (searchTrigger) {
        searchTrigger.addEventListener('click', () => {
             const input = prompt("What are you looking for?");
             if(input) {
                 alert(`You searched for: ${input}`);
             }
        });
    }

});
