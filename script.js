document.addEventListener("DOMContentLoaded", () => {
  let boxes = document.querySelectorAll(".box");

  boxes.forEach((box) => {
    let img = box.querySelector("img");
    let txt = box.querySelector(".overlay-text");     

    img.addEventListener("mouseenter", () => {
      img.style.transform = "scale(1.05)";
      txt.style.display = "block";   
    });

    img.addEventListener("mouseleave", () => {
      img.style.transform = "scale(1)";
      txt.style.display = "none";    
    });
  });
});
