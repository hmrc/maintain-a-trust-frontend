document.addEventListener("DOMContentLoaded", function () {
    const form = document.querySelector("#download-pdf");

    if (!form) return;

    form.addEventListener("submit", async function (event) {
        const identifier = form.dataset.identifier;
        const response = form.querySelector('input[name="value"]:checked')?.value;

        if (identifier && response === "true" &&
            (identifier.length === 15 || identifier.length === 10)) {

            event.preventDefault();

            const pdfUrl = jsRoutes.controllers.ObligedEntityPdfController.getPdf(identifier).url;
            const pdfError = jsRoutes.controllers.ObligedEntityPdfController.pdfDownloadError().url;
            const logoutUrl = jsRoutes.controllers.LogoutController.logout().url;

            const pdfWindow = window.open("", "_blank");

            try {
                const result = await fetch(pdfUrl);

                if (result.ok && pdfWindow) {
                    pdfWindow.location.href = pdfUrl;
                    window.location.href = logoutUrl;
                } else {
                    pdfWindow?.close();
                    window.location.href = pdfError;
                }
            } catch (error) {
                pdfWindow?.close();
                window.location.href = pdfError;
            }
        }
    });
});