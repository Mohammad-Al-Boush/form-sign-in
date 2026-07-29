const sign_up_send = document.getElementById("sign_up_send");
const user_up = document.querySelector("#sign_up_send input[type = 'text']");
const pass_up = document.querySelector( "#sign_up_send input[type = 'password']");


sign_up_send.addEventListener("submit", (e) => {
  if (user_up.value.trim() !== "" && pass_up.value.trim() !== "") {
    if (localStorage.getItem("user_info") != null) {
      if (localStorage.getItem("user_info")) {
        let user = JSON.parse(localStorage.getItem("user_info"));
        if (user_up.value == user.name && pass_up.value == user.pass) {
          
          localStorage.setItem("check", true);
        } else {
         alert("Incorrect username or password!");
        }
      }
      if (localStorage.getItem("user_save")) {
        let user_save = JSON.parse(localStorage.getItem("user_save"));
        if (user_up.value == user_save.name && pass_up.value == user_save.pass) {
          localStorage.user_info = localStorage.user_save;
          localStorage.user_save = "";
          localStorage.setItem("check", true);
        }
         else 
          {
            e.preventDefault();
            alert("Incorrect username or password!")
        }
      }
      let user_save = JSON.parse(localStorage.getItem("user_save"));
    } else {
      alert("not found!");
    }
  } else {
    e.preventDefault();
    alert("Fill in all the fields");
  }
});
