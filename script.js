const nextBtn = document.getElementById("nextBtn");
const beforeBtn = document.getElementById("beforBtn");
const images = document.querySelectorAll(".imgs img");
let currentIndex = 0;
function showImage(index){
    images.forEach((img) => {
        img.style.display = "none";
    });
    images[index].style.display = "block";
}
function addtitle(){
const newp = document.createElement("p");
document.body.appendChild(newp);
newp.className = "newp";
newp.innerHTML = `<p>Das Bild Nummer : ${currentIndex} </p>`
setTimeout(() => {
    newp.remove();
}, 3000);
}
nextBtn.addEventListener("click",() => {
currentIndex++;
if(currentIndex >= images.length){
    currentIndex = 0;
}
showImage(currentIndex);
addtitle();
});
beforeBtn.addEventListener("click",() => {
currentIndex--;
if(currentIndex < 0){
    currentIndex = images.length - 1;
}
showImage(currentIndex);
addtitle();
});

showImage(currentIndex);









