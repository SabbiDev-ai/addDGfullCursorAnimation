
// ata just cursor namer akti js file link kore copy pase marlei hobe//

// loading startTransition/////////////////////
window.addEventListener("load", () => {
  const loader = document.getElementById("loader");
  const content = document.getElementById("content");

  // Fade-out animation
  loader.style.transition = "opacity 0.5s ease";
  loader.style.opacity = "0";

  // Hide loader after fade
  setTimeout(() => {
    loader.style.display = "none";
    content.style.display = "block";
  }, 500);
});
// loading end///////////////////////////
