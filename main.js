const shareBtn = document.getElementById("shareBtn");
const shareTooltip = document.getElementById("shareTooltip");
const socialIcons = document.querySelectorAll(".social-icon");

shareBtn.addEventListener("mouseenter", function () {
  shareTooltip.classList.add("show");
});
shareBtn.addEventListener("mouseleave", function () {
  shareTooltip.classList.remove("show");
});
shareTooltip.addEventListener("mouseenter", function () {
  shareTooltip.classList.add("show");
});
shareTooltip.addEventListener("mouseleave", function () {
  shareTooltip.classList.remove("show");
});
