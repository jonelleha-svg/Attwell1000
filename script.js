const form = document.getElementById("cvForm");
const message = document.getElementById("formMessage");

const scriptURL = "https://script.google.com/macros/s/AKfycbxBa46LSbB5RMIBMg4SauSoAAh0vjHDvU3scWPPDx9MxkVPEWpBQE5XiKcyRlfPgUv99w/exec";

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const fullName = document.getElementById("fullName").value.trim();
  const email = document.getElementById("email").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const position = document.getElementById("position").value.trim();
  const file = document.getElementById("cvFile").files[0];

  if (!fullName || !email || !phone || !position || !file) {
    message.textContent = "Please complete all fields and upload your CV.";
    message.style.color = "red";
    return;
  }

  const allowedExtensions = ["pdf", "doc", "docx"];
  const fileExtension = file.name.split(".").pop().toLowerCase();

  if (!allowedExtensions.includes(fileExtension)) {
    message.textContent = "Invalid file type. Please upload a PDF, DOC, or DOCX file.";
    message.style.color = "red";
    return;
  }

  const maxFileSize = 10 * 1024 * 1024;

  if (file.size > maxFileSize) {
    message.textContent = "File is too large. Maximum allowed size is 10MB.";
    message.style.color = "red";
    return;
  }

  message.textContent = "Uploading CV...";
  message.style.color = "green";

  const reader = new FileReader();

  reader.onload = async function () {
    try {
      const base64File = reader.result.split(",")[1];

      const formData = new URLSearchParams();
      formData.append("fullName", fullName);
      formData.append("email", email);
      formData.append("phone", phone);
      formData.append("position", position);
      formData.append("file", base64File);
      formData.append("fileName", file.name);
      formData.append("mimeType", file.type || "application/octet-stream");

      const response = await fetch(scriptURL, {
        method: "POST",
        body: formData
      });

      const result = await response.text();
      console.log("Server response:", result);

      if (result.includes("Success")) {
        message.textContent = "CV submitted successfully!";
        message.style.color = "green";
        form.reset();
      } else {
        message.textContent = result;
        message.style.color = "red";
      }
    } catch (error) {
      console.error("Submission error:", error);
      message.textContent = "Error submitting CV. Check script URL and deployment settings.";
      message.style.color = "red";
    }
  };

  reader.readAsDataURL(file);
});