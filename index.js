const galleryItem= document.querySelectorAll(".gallery-item");
const lightbox = document.querySelector(".lightbox");
const lightboxImage = document.getElementById("lightbox-image");
const closebtn= document.getElementById("close-btn");

galleryItem.forEach((item) => {
  item.addEventListener("click", ()=> {
  lightbox.style.display="flex";
 
  const fullSizeSrc = item.src.replace("-thumbnail", "");
    lightboxImage.src = fullSizeSrc;
  
  });
});

closebtn.addEventListener("click", () => {
  lightbox.style.display="none";
});

lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) {
        lightbox.style.display = "none";
      }
    });