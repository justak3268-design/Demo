// Change your passwords here
const SITE_PASSWORD = "iloveyou";
const GALLERY_PASSWORD = "uhateme";

function checkSitePassword() {
  const input = document.getElementById("sitePassword").value.trim();
  const error = document.getElementById("siteError");

  if (input === SITE_PASSWORD) {
    document.getElementById("step1").classList.add("hidden");
    document.getElementById("step2").classList.remove("hidden");
    error.textContent = "";
  } else {
    error.textContent = "❌ Wrong password!";
  }
}

function checkGalleryPassword() {
  const input = document.getElementById("galleryPassword").value.trim();
  const error = document.getElementById("galleryError");

  if (input === GALLERY_PASSWORD) {
    document.getElementById("step2").classList.add("hidden");
    const gallery = document.getElementById("gallery");
    gallery.classList.remove("hidden");
    gallery.classList.add("fadeIn");
  } else {
    error.textContent = "❌ Incorrect password!";
  }
}

function logout() {
  document.getElementById("gallery").classList.add("hidden");
  document.getElementById("step1").classList.remove("hidden");
  document.getElementById("sitePassword").value = "";
  document.getElementById("galleryPassword").value = "";
}
