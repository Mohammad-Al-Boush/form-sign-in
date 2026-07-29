const fav = document.querySelectorAll(".hear");
const favorates = document.querySelector(".favorates");
const favs = document.querySelector(".fav");
const shopp = document.querySelector(".shopp");
const cart = document.querySelector(".cart");
const add = document.querySelectorAll(".add");

// إنشاء نظام الإضافة إلى المفضلة❤
let colors = [];
if (localStorage.getItem("colors") !== null) {
  colors = JSON.parse(localStorage.getItem("colors"));
  colors.forEach((c) => {
    document.querySelector(`.${c}`).style.color = "red";
    document.querySelector(`.${c}`).classList.add("active");
  });
  add_fav();
}

function add_fav() {
  for (let i = 0; i < colors.length; i++) {
    let des_fav = document.createElement("span");
    des_fav.className = "des-fav";
    des_fav.innerHTML = document.querySelector(
      `.${colors[i]}`
    ).parentElement.parentElement.children[1].innerHTML;
    let img_fav = document.createElement("img");
    img_fav.className = "img-fav";
    img_fav.src = document.querySelector(
      `.${colors[i]}`
    ).parentElement.parentElement.children[0].firstElementChild.src;
    let favorate = document.createElement("div");
    favorate.className = "favorate";
    favorate.appendChild(des_fav);
    favorate.appendChild(img_fav);
    favorates.appendChild(favorate);
  }
}
fav.forEach((f, i) => {
  f.addEventListener("click", () => {
    if (!fav[i].classList.contains("active")) {
      fav[i].style.color = "red";
      colors.push(fav[i].classList[1]);
      localStorage.setItem("colors", JSON.stringify(colors));
      fav[i].classList.toggle("active");
      location.reload();
    } else {
      colors = JSON.parse(localStorage.getItem("colors"));
      let index = colors.indexOf(fav[i].classList[1]);

      if (index !== -1) {
        colors.splice(index, 1);
      }
      localStorage.setItem("colors", JSON.stringify(colors));
      fav[i].style.color = "#d99946";
      fav[i].classList.toggle("active");
      location.reload();
    }
  });
});
favs.addEventListener("click", () => {
  if (!favorates.classList.contains("active")) {
    favorates.style.opacity = "1";
    favorates.classList.toggle("active");
  } else {
    favorates.style.opacity = "0";
    favorates.classList.toggle("active");
  }
});

























