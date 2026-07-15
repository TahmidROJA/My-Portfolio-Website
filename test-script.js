document.addEventListener("DOMContentLoaded", () => {
    // Elements Setup
    const modal = document.getElementById("projectModal");
    const modalTitle = document.getElementById("modalTitle");
    const modalDesc = document.getElementById("modalDesc");
    const modalTags = document.getElementById("modalTags");
    const closeBtn = document.querySelector(".close-btn");
    const fadeElements = document.querySelectorAll(".fade-in");

    // 1. Reveal page elements smoothly on scroll / entry
    const revealElements = () => {
        fadeElements.forEach((el, index) => {
            const rect = el.getBoundingClientRect();
            const isVisible = rect.top <= (window.innerHeight || document.documentElement.clientHeight) * 0.9;
            
            if (isVisible && !el.classList.contains("visible")) {
                // Add minor staggered sequence delays for smoother rendering visual layout appearance
                setTimeout(() => {
                    el.classList.add("visible");
                    
                    // If it is a skill card, trigger the internal progress bar filled state logic
                    const progress = el.querySelector(".progress");
                    if (progress) {
                        const targetWidth = progress.getAttribute("data-progress");
                        progress.style.width = targetWidth;
                    }
                }, index * 80); 
            }
        });
    };

    // Run layout entry assessment checks
    window.addEventListener("scroll", revealElements);
    revealElements(); // Run immediately on init initialization

    // 2. Open project structure action & custom sequenced tags generation logic execution loops
const projectCards = document.querySelectorAll(".project-card");

projectCards.forEach(card => {
    const viewBtn = card.querySelector(".view-btn");
    
    viewBtn.addEventListener("click", () => {
        // 1. Remove the orange active border from ALL project cards first
        projectCards.forEach(c => c.classList.remove("active-project"));

        // 2. Instantly add the active orange border to the clicked card
        card.classList.add("active-project");

        // 3. Your existing modal logic runs right below...
        const title = card.querySelector("h3").innerText;
        const description = card.querySelector("p").innerText;
        const tags = card.getAttribute("data-tags").split(",");

        modalTitle.innerText = title;
        modalDesc.innerText = description;
        modalTags.innerHTML = "";
        
        tags.forEach((tag, index) => {
            const tagSpan = document.createElement("span");
            tagSpan.classList.add("tag");
            tagSpan.innerText = tag.trim();
            tagSpan.style.animationDelay = `${index * 0.08}s`;
            modalTags.appendChild(tagSpan);
        });

        modal.classList.add("active");
    });
});

    // 3. Close actions execution
    closeBtn.addEventListener("click", () => modal.classList.remove("active"));
    window.addEventListener("click", (e) => {
        if (e.target === modal) modal.classList.remove("active");
    });
});

document.addEventListener("DOMContentLoaded", () => {
    const preloader = document.getElementById("preloader");
    const fadeElements = document.querySelectorAll(".fade-in");

    // Existing Elements Setup for reference...
    const modal = document.getElementById("projectModal");
    const modalTitle = document.getElementById("modalTitle");
    const modalDesc = document.getElementById("modalDesc");
    const modalTags = document.getElementById("modalTags");
    const closeBtn = document.querySelector(".close-btn");

    // 1. Reveal page elements function
    const revealElements = () => {
        fadeElements.forEach((el, index) => {
            const rect = el.getBoundingClientRect();
            const isVisible = rect.top <= (window.innerHeight || document.documentElement.clientHeight) * 0.9;
            
            if (isVisible && !el.classList.contains("visible")) {
                setTimeout(() => {
                    el.classList.add("visible");
                    const progress = el.querySelector(".progress");
                    if (progress) {
                        const targetWidth = progress.getAttribute("data-progress");
                        progress.style.width = targetWidth;
                    }
                }, index * 80); 
            }
        });
    };

    // 2. TIMED PRELOADER: Force screen presence for exactly 3 seconds (3000 milliseconds)
    setTimeout(() => {
        preloader.classList.add("fade-out");
        
        // Listen for scroll shifts after preloader fades out completely
        window.addEventListener("scroll", revealElements);
        // Fire initialization sequence on layout reveals immediately
        revealElements(); 
    }, 3000);

    // --- Keep the rest of your Project Click and Modal handlers below precisely as they are ---
    const projectCards = document.querySelectorAll(".project-card");
    projectCards.forEach(card => {
        const viewBtn = card.querySelector(".view-btn");
        viewBtn.addEventListener("click", () => {
            projectCards.forEach(c => c.classList.remove("active-project"));
            card.classList.add("active-project");

            const title = card.querySelector("h3").innerText;
            const description = card.querySelector("p").innerText;
            const tags = card.getAttribute("data-tags").split(",");

            modalTitle.innerText = title;
            modalDesc.innerText = description;
            modalTags.innerHTML = "";
            
            tags.forEach((tag, index) => {
                const tagSpan = document.createElement("span");
                tagSpan.classList.add("tag");
                tagSpan.innerText = tag.trim();
                tagSpan.style.animationDelay = `${index * 0.08}s`;
                modalTags.appendChild(tagSpan);
            });
            modal.classList.add("active");
        });
    });

    closeBtn.addEventListener("click", () => modal.classList.remove("active"));
    window.addEventListener("click", (e) => {
        if (e.target === modal) modal.classList.remove("active");
    });
});

// Add this logic inside your DOMContentLoaded block in script.js:

const backBtn = document.querySelector(".back-home-btn");

if (backBtn) {
    backBtn.addEventListener("click", () => {
        const targetUrl = backBtn.getAttribute("data-target");
        const preloader = document.getElementById("preloader");
        const loadingText = document.querySelector(".loading-text");

        if (preloader) {
            // 1. Update text inside preloader to match exit intent
            if (loadingText) {
                loadingText.innerHTML = 'Going Back<span>.</span><span>.</span><span>.</span>';
            }

            // 2. Bring back the preloader overlay screen smoothly
            preloader.classList.remove("fade-out");

            // 3. Initiate page content fade right before leaving
            setTimeout(() => {
                document.body.classList.add("page-leaving");
            }, 1600); // Fades out body just before the 2-second mark

            // 4. Redirect precisely after 2 seconds (2000ms)
            setTimeout(() => {
                window.location.href = targetUrl;
            }, 2000);
        } else {
            // Fallback in case preloader elements aren't present on the specific page
            window.location.href = targetUrl;
        }
    });
}