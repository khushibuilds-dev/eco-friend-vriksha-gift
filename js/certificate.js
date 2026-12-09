// 1. Page khulte hi check karein ki user login hai aur kaun sa plant select kiya hai
let selectedPlant = JSON.parse(localStorage.getItem("selectedGiftPlant")) || ALL_PLANTS[0];

document.addEventListener("DOMContentLoaded", () => {
  const user = getCurrentUser();
  if (!user) {
    alert("Certificate banane ke liye pehle Login karein! 🌱");
    window.location.href = "login.html";
    return;
  }

  // Form mein plant aur gifter ka naam pre-fill karna
  document.getElementById("certPlantName").value = selectedPlant.name;
  document.getElementById("gifterName").value = user.name;

  // Pehli baar default certificate draw karna
  drawCertificate();
});

// 2. HTML5 Canvas par Certificate Draw karne ka function
function drawCertificate() {
  const canvas = document.getElementById("certCanvas");
  const ctx = canvas.getContext("2d");

  const recipient = document.getElementById("recipientName").value.trim() || "[Recipient Name]";
  const gifter = document.getElementById("gifterName").value.trim() || "VrikshaGift Friend";
  const theme = document.getElementById("certTheme").value;
  const today = new Date().toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });

  // Theme ke hisaab se colors aur title set karna
  let bgGradient = "#f4fbf7";
  let borderColor = "#1b4332";
  let accentColor = "#2d6a4f";
  let occasionHeading = "CERTIFICATE OF GREEN TRIBUTE";

  if (theme === "birthday") {
    bgGradient = "#fffbeb";
    borderColor = "#b45309";
    accentColor = "#d97706";
    occasionHeading = "HAPPY BIRTHDAY TREE CERTIFICATE";
  } else if (theme === "anniversary") {
    bgGradient = "#fdf2f8";
    borderColor = "#9d174d";
    accentColor = "#db2777";
    occasionHeading = "HAPPY ANNIVERSARY TREE CERTIFICATE";
  }

  // Background Fill
  ctx.fillStyle = bgGradient;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Outer & Inner Decorative Borders
  ctx.strokeStyle = borderColor;
  ctx.lineWidth = 14;
  ctx.strokeRect(20, 20, canvas.width - 40, canvas.height - 40);

  ctx.strokeStyle = accentColor;
  ctx.lineWidth = 3;
  ctx.strokeRect(36, 36, canvas.width - 72, canvas.height - 72);

  // Brand Header
  ctx.fillStyle = "#1b4332";
  ctx.font = "bold 26px Georgia, serif";
  ctx.textAlign = "center";
  ctx.fillText("🌱 VrikshaGift Eco-Foundation", canvas.width / 2, 95);

  // Occasion Title
  ctx.fillStyle = accentColor;
  ctx.font = "bold 22px 'Segoe UI', sans-serif";
  ctx.fillText(occasionHeading, canvas.width / 2, 140);

  // Subtitle
  ctx.fillStyle = "#374151";
  ctx.font = "italic 18px Georgia, serif";
  ctx.fillText("This certifies that a living tree has been dedicated in honor of", canvas.width / 2, 195);

  // Recipient Name (Big & Highlighted)
  ctx.fillStyle = borderColor;
  ctx.font = "bold 42px Georgia, serif";
  ctx.fillText(recipient, canvas.width / 2, 255);

  // Underline below name
  ctx.beginPath();
  ctx.moveTo(200, 270);
  ctx.lineTo(600, 270);
  ctx.strokeStyle = accentColor;
  ctx.lineWidth = 2;
  ctx.stroke();

  // Plant Details
  ctx.fillStyle = "#1f2937";
  ctx.font = "18px 'Segoe UI', sans-serif";
  ctx.fillText(`Plant Species: ${selectedPlant.name}`, canvas.width / 2, 320);

  ctx.fillStyle = "#4b5563";
  ctx.font = "16px 'Segoe UI', sans-serif";
  ctx.fillText(`Gifted with love by: ${gifter}  |  Date: ${today}`, canvas.width / 2, 360);

  // Bottom Left: Eco Seal
  ctx.beginPath();
  ctx.arc(140, 460, 42, 0, Math.PI * 2);
  ctx.fillStyle = "#d8f3dc";
  ctx.fill();
  ctx.strokeStyle = "#1b4332";
  ctx.lineWidth = 3;
  ctx.stroke();

  ctx.fillStyle = "#1b4332";
  ctx.font = "bold 12px sans-serif";
  ctx.fillText("100% VERIFIED", 140, 456);
  ctx.fillText("GREEN IMPACT", 140, 472);

  // Bottom Right: Demo QR / Tracking ID Box
  ctx.strokeStyle = "#1b4332";
  ctx.lineWidth = 2;
  ctx.strokeRect(610, 420, 80, 80);
  ctx.fillStyle = "#1b4332";
  ctx.font = "bold 11px monospace";
  ctx.fillText("GEO-TAG", 650, 455);
  ctx.fillText(`#VG-${selectedPlant.id}`, 650, 472);

  // Founder Cursive Signature (Center Bottom)
  ctx.fillStyle = "#1b4332";
  ctx.font = "italic bold 30px 'Brush Script MT', 'Lucida Handwriting', cursive";
  ctx.fillText("Khushi Singh", canvas.width / 2, 455);

  // Signature Underline
  ctx.beginPath();
  ctx.moveTo(315, 463);
  ctx.lineTo(485, 463);
  ctx.strokeStyle = "#1b4332";
  ctx.lineWidth = 1.5;
  ctx.stroke();

  // Founder Title Below Signature
  ctx.fillStyle = "#374151";
  ctx.font = "bold 13px 'Segoe UI', sans-serif";
  ctx.fillText("Khushi Singh • Founder, VrikshaGift", canvas.width / 2, 482);
}

// 3. Download PNG & Credit Minus Logic
function generateAndDownload() {
  const user = getCurrentUser();
  if (!user) return;

  const recipient = document.getElementById("recipientName").value.trim();
  if (!recipient) {
    alert("Kripya pehle Recipient ka naam bharein (jiske naam par ped lagana hai)!");
    return;
  }

  // Check if user has free credits left!
  if (user.credits <= 0) {
    document.getElementById("limitModal").style.display = "flex";
    return;
  }

  // Draw final certificate
  drawCertificate();

  // Convert Canvas to PNG and trigger download
  const canvas = document.getElementById("certCanvas");
  const imageURL = canvas.toDataURL("image/png");

  const downloadLink = document.createElement("a");
  downloadLink.href = imageURL;
  downloadLink.download = `VrikshaGift_${recipient.replace(/\s+/g, "_")}_Certificate.png`;
  downloadLink.click();

  // Deduct 1 Credit & Save Certificate in User's "My Forest" History
  user.credits -= 1;
  if (!user.certificates) user.certificates = [];
  user.certificates.push({
    certId: "CERT-" + Math.floor(10000 + Math.random() * 90000),
    recipient: recipient,
    plantName: selectedPlant.name,
    theme: document.getElementById("certTheme").value,
    date: new Date().toLocaleDateString("en-IN"),
    imageData: imageURL
  });

  saveCurrentUser(user);
  updateNavbar();

  alert(`🎉 Badhai ho! "${recipient}" ke naam ka Tree Certificate download ho gaya hai!\nBache hue Free Credits: ${user.credits}/3`);
}
