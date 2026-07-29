const sign_up_send = document.getElementById("sign_up_send");
const user_up = document.querySelector("#sign_up_send input[type = 'text']");
const emil_up = document.querySelector("#sign_up_send input[type = 'email']");
const pass_up = document.querySelector("#sign_up_send input[type = 'password']");

sign_up_send.addEventListener("submit", (e) => {
  if (
    user_up.value.trim() !== "" &&
    emil_up.value.trim() !== "" &&
    pass_up.value.trim() !== ""
  ) {
    let user = {
      name: user_up.value,
      emil: emil_up.value,
      pass: pass_up.value,
    };
    window.localStorage.setItem("user_info", JSON.stringify(user));
    e.preventDefault();
    setTimeout(() => {
      window.location.href = "login.html";
    }, 2000);
  } else {
    e.preventDefault();
     alert("Fill in all the fields");
  }
});