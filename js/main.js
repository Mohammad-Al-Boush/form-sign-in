

const sign_up = document.getElementById("sign_up");
const sign_in = document.getElementById("sign_in");
const logo = document.querySelector(".logo h1");
const user = document.querySelector(".user");
const log_out = document.getElementById("log_out");
const delet = document.getElementById("delete");

// أنيمشن زر أنشأ حساب
let move = 0;
function onMove() {
  move = setInterval(() => {
    sign_up.classList.toggle("move");
    setTimeout(() => {
      sign_up.classList.toggle("move");
    }, 3000);
  }, 5000);
}
function offMove() {
  clearInterval(move);
}
onMove();
sign_up.addEventListener("mouseover", offMove);
sign_up.addEventListener("mouseout", () => {
  onMove();
  if (location.pathname == "register.html") {
    sign_up.classList.remove("move");
    offMove();
  }
});




if (location.pathname == "/login.html") {
  sign_in.style.background = "white";
  sign_in.style.color = "black";
  sign_up.style.background = "#675f5490";
  sign_up.style.color = "white";
}



console.log(location.host)

// إنشاء زر إظهار و إخفاء كلمة المرور
const view = document.querySelectorAll(".view");
const password = document.getElementById("password");
let checkPass = false;
view.forEach((v) => {
  v.addEventListener("click", () => {
    if (checkPass == false) {
      password.setAttribute("type", "text");
      checkPass = true;
      view[0].removeAttribute("hidden");
      view[1].setAttribute("hidden", "true");
    } else {
      password.setAttribute("type", "password");
      checkPass = false;
      view[1].removeAttribute("hidden");
      view[0].setAttribute("hidden", "true");
    }
  });
});

// إخفاء الأزرار في حال تم تسجيل الدخول
if (localStorage.getItem("user_info") !== null) {
  sign_up.setAttribute("hidden", "true");
} else {
  sign_up.removeAttribute("hidden");
}

if (localStorage.getItem("check") === "true") {
  sign_in.setAttribute("hidden", "true");
  user.firstElementChild.innerHTML = JSON.parse(localStorage.getItem("user_info")).name;
  user.style.display = "flex";
  delet.style.opacity = "1";
} else {
  sign_in.removeAttribute("hidden");
}

// إعادة ضبط الذاكرة في حال تم تسجيل الخروج مع الإحتفاظ بالحساب القديم
log_out.addEventListener("click", () => {
  let user_save = {
    name: JSON.parse(localStorage.getItem("user_info")).name,
    emil: JSON.parse(localStorage.getItem("user_info")).emil,
    pass: JSON.parse(localStorage.getItem("user_info")).pass,
  };

  localStorage.setItem("user_save", JSON.stringify(user_save));
  localStorage.user_info = "";
  localStorage.check = false;
  window.location.href = "login.html";
});

// إعادة ضبط كلي للذاكرة وحذف الحساب نهائياً
delet.addEventListener("click",()=>{

localStorage.clear();

setTimeout(()=>{
    location.reload();
},1000)

});

