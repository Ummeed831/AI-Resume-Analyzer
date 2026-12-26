
const resumeForm = document.getElementById("resumeForm");
const resumeFile = document.getElementById("resumeFile");
const fileName = document.getElementById("fileName");
const message = document.getElementById("message");

// PDF.js worker
if (window.pdfjsLib) {
    pdfjsLib.GlobalWorkerOptions.workerSrc =
    "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
}

// Show selected file name
resumeFile.addEventListener("change", function () {

    const file = resumeFile.files[0];

    if (file) {
        fileName.innerText = file.name;
        message.innerText = "";
    } else {
        fileName.innerText = "No file selected";
    }
});

// Extract text from PDF
async function extractPDF(file) {

    const buffer = await file.arrayBuffer();

    const pdf = await pdfjsLib.getDocument({
        data: new Uint8Array(buffer)
    }).promise;

    let extractedText = "";

    for (let pageNumber = 1;
         pageNumber <= pdf.numPages;
         pageNumber++) {

        const page = await pdf.getPage(pageNumber);

        const content = await page.getTextContent();

        const pageText = content.items
            .map(item => item.str)
            .join(" ");

        extractedText += pageText + "\n";
    }

    return extractedText;
}

// Submit resume
resumeForm.addEventListener("submit", async function (event) {

    event.preventDefault();

    const name = document.getElementById("userName").value.trim();
    const jobRole = document.getElementById("jobRole").value;
    const file = resumeFile.files[0];

    message.style.color = "#dc2626";

    if (!name || !jobRole || !file) {
        message.innerText = "Please complete all fields.";
        return;
    }

    if (file.size > 5 * 1024 * 1024) {
        message.innerText = "File must be smaller than 5 MB.";
        return;
    }

    const extension = file.name.split(".").pop().toLowerCase();

    if (!["pdf", "txt"].includes(extension)) {
        message.innerText = "Only PDF and TXT files are allowed.";
        return;
    }

    try {

        message.style.color = "#2563eb";
        message.innerText = "Analyzing your resume...";

        let resumeText = "";

        if (extension === "pdf") {

            if (!window.pdfjsLib) {
                throw new Error("PDF library not loaded. Check internet connection.");
            }

            resumeText = await extractPDF(file);

        } else {

            resumeText = await file.text();

        }

        if (!resumeText.trim()) {
            throw new Error("No readable text found in this resume.");
        }

        localStorage.setItem("userName", name);
        localStorage.setItem("jobRole", jobRole);
        localStorage.setItem("resumeText", resumeText);

        message.innerText = "Resume processed successfully!";

        window.location.href = "result.html";

    } catch (error) {

        message.style.color = "#dc2626";
        message.innerText = error.message;

    }

});
