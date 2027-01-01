// Dark Mode

const themeToggle = document.getElementById("themeToggle");

function updateThemeButton() {
    if (themeToggle) {
        themeToggle.textContent =
            document.body.classList.contains("dark-mode")
            ? "☀️ الوضع النهاري"
            : "🌙 الوضع الليلي";
    }
}

try {
    if (localStorage.getItem("theme") === "dark") {
        document.body.classList.add("dark-mode");
    }
} catch (error) {
    console.log("Theme storage unavailable");
}

updateThemeButton();

if (themeToggle) {
    themeToggle.addEventListener("click", function () {

        document.body.classList.toggle("dark-mode");

        try {
            localStorage.setItem(
                "theme",
                document.body.classList.contains("dark-mode")
                ? "dark"
                : "light"
            );
        } catch (error) {
            console.log("Theme storage unavailable");
        }

        updateThemeButton();
    });
}


// Active Navigation Link

const currentPage =
    window.location.pathname.split("/").pop() || "index.html";

document.querySelectorAll("nav a").forEach(function (link) {

    if (link.getAttribute("href") === currentPage) {
        link.classList.add("active");
    }

});


// Gallery Image Preview

const modal = document.getElementById("imageModal");
const modalImage = document.getElementById("modalImage");
const closeModal = document.getElementById("closeModal");

if (modal && modalImage && closeModal) {

    let selectedImage;

    function openImage(image) {
        selectedImage = image;
        modalImage.src = image.src;
        modalImage.alt = image.alt;
        modal.classList.add("show");
        closeModal.focus();
    }

    function hideModal() {
        modal.classList.remove("show");

        if (selectedImage) {
            selectedImage.focus();
        }
    }

    document.querySelectorAll(".gallery-img").forEach(function (image) {

        image.addEventListener("click", function () {
            openImage(image);
        });

        image.addEventListener("keydown", function (event) {
            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                openImage(image);
            }
        });

    });

    closeModal.addEventListener("click", hideModal);

    modal.addEventListener("click", function (event) {
        if (event.target === modal) {
            hideModal();
        }
    });

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape" && modal.classList.contains("show")) {
            hideModal();
        }
    });
}


// Contact Form

const form = document.getElementById("contactForm");
const message = document.getElementById("message");
const charCount = document.getElementById("charCount");
const formMessage = document.getElementById("formMessage");

if (message && charCount) {

    message.addEventListener("input", function () {
        charCount.textContent = message.value.length + " / 500";
    });

}

if (form) {

    form.addEventListener("submit", function (event) {

        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const subject = document.getElementById("subject").value.trim();
        const text = message.value.trim();

        if (!name || !email || !subject || !text) {

            formMessage.textContent = "يرجى تعبئة جميع الحقول.";
            return;

        }

        form.reset();

        charCount.textContent = "0 / 500";

        formMessage.textContent =
            "شكراً " + name +
            "، تم إكمال الإرسال التجريبي بنجاح | Thank you!";

    });

    form.addEventListener("reset", function () {

        charCount.textContent = "0 / 500";
        formMessage.textContent = "";

    });

}
