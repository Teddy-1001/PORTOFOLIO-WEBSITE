
const contactForm = document.getElementById("contact-form")

if (contactForm) {
    const submitButton = document.getElementById("contact-submit");
    const buttonText = document.getElementById("contact-button-text");
    const buttonIcon = document.getElementById("contact-button-icon");
    const statusMessage = document.getElementById("contact-status");

    contactForm.addEventListener("submit", async (event) => {
        event.preventDefault();

        if (submitButton.disabled) return;
        const endpoint = contactForm.action;
        //show loading
        submitButton.disabled = true;
        buttonText.textContent = "Sending message...";
        buttonIcon.className = "fa-solid fa-spinner animate-spin";

        statusMessage.classList.add("hidden");

        try {
            const formData = new FormData(contactForm)
            const response = await fetch(endpoint, {
                method: "POST",
                body: formData,
                headers: {
                    Accept: "application/json"
                }
            })
            const result = await response.json()

            if (response.ok) {
                // Success
                statusMessage.textContent = "Your message has been sent successfully! I'll get back to you soon.";
                statusMessage.className = "mb-6 rounded-xl border border-green-500/30 bg-green-500/10 px-4 py-3 text-sm text-green-400";

                contactForm.reset();

                buttonText.textContent = "Message Sent";
                buttonIcon.className = "fa-solid fa-check";

                setTimeout(() => {
                    buttonText.textContent = "Send Message";
                    buttonIcon.className = "fa-solid fa-arrow-right transition duration-300 group-hover:translate-x-1";
                    submitButton.disabled = false;
                }, 3000);
            } else {
                throw new Error(
                    result.errors?.map((error) => error.message).join(", ") ||
                    "Something went wrong. Please try again."
                );
            }
        } catch (error) {
            console.error("Contact form error:", error);

            statusMessage.textContent =
                error.message || "Unable to send your message. Please try again.";

            statusMessage.className =
                "mb-6 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-400";

            buttonText.textContent = "Try Again";
            buttonIcon.className = "fa-solid fa-rotate-right";

            submitButton.disabled = false;
        }
        statusMessage.classList.remove("hidden")
    })
}