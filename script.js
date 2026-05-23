// MENU

const menuBtn = document.getElementById("menuBtn");
const menu = document.getElementById("menu");

menuBtn.addEventListener("click", () => {
  menu.classList.toggle("active");
});


// NEWS

const news = [

  {
    title:"Texnologiya",
    text:"AI rivojlanmoqda",
    image:"https://picsum.photos/500/300?10"
  },

  {
    title:"Sport",
    text:"Futbolda rekord",
    image:"https://picsum.photos/500/300?11"
  },

  {
    title:"Iqtisod",
    text:"Dollar kursi o‘zgardi",
    image:"https://picsum.photos/500/300?12"
  }

];

const newsGrid =
document.getElementById("newsGrid");

news.forEach(item => {

  newsGrid.innerHTML += `

  <div class="news-card">

    <img src="${item.image}">

    <div class="news-info">

      <h3>${item.title}</h3>

      <p>${item.text}</p>

      <br>

      <button
      onclick="openModal(
      '${item.title}',
      '${item.text}',
      '${item.image}')">

      Batafsil

      </button>

    </div>

  </div>

  `;
});


// MODAL

const modal =
document.getElementById("modal");

const modalTitle =
document.getElementById("modalTitle");

const modalText =
document.getElementById("modalText");

const modalImg =
document.getElementById("modalImg");

function openModal(
title,
text,
image
){

  modal.style.display = "flex";

  modalTitle.innerText = title;
  modalText.innerText = text;
  modalImg.src = image;
}

document
.getElementById("closeBtn")
.addEventListener("click", () => {

  modal.style.display = "none";

});

window.addEventListener(
"click",
(e)=>{

if(e.target === modal){

modal.style.display = "none";

}

});