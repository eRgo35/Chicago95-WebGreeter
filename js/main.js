import { interfaceListeners } from "./interface.js";

window.show_prompt = function (text, type) {
  let password = document.getElementById("password");
  window.lightdm.respond(password.value);
};

window.show_message = function (text, type) {
  if (0 === text.length) {
    return;
  }

  const messages = document.getElementById("messages");
  messages.innerHTML = text;

  const alertOk = document.getElementById("alertOkButton");
  alertOk.addEventListener("click", () => {
    alertTitleBar.classList.remove("active");
    windowTitleBar.classList.add("active");

    document.getElementById("username").removeAttribute("disabled");
    document.getElementById("password").removeAttribute("disabled");
    document.getElementById("okButton").removeAttribute("disabled");
    document.getElementById("cancelButton").removeAttribute("disabled");

    alertWindow.classList.add("hidden");
  });

  alertTitleBar.classList.add("active");
  windowTitleBar.classList.remove("active");
  document.getElementById("username").setAttribute("disabled", "");
  document.getElementById("password").setAttribute("disabled", "");
  document.getElementById("okButton").setAttribute("disabled", "");
  document.getElementById("cancelButton").setAttribute("disabled", "");

  alertWindow.classList.remove("hidden");
};

window.authentication_complete = function () {
  if (window.lightdm.is_authenticated) {
    const session = window.lightdm.default_session;
    window.lightdm.start_session(session);
  } else {
    show_message("Authentication Failed", "error");
    setTimeout(start_authentication, 2000);
  }
};

function autologin_timer_expired(username) {}

function clear_messages() {
  let messages = document.getElementById("messages");
  messages.innerHTML = "";
  messages.style.visibility = "hidden";
}

window.start_authentication = function () {
  clear_messages();
};

window.handle_input = function () {
  let username = document.getElementById("username");
  window.lightdm.authenticate(username.value);
};

window.addEventListener("GreeterReady", () => {
  window.lightdm.show_message.connect(show_message);
  window.lightdm.show_prompt.connect(show_prompt);
  window.lightdm.authentication_complete.connect(authentication_complete);
  window.lightdm.autologin_timer_expired.connect(autologin_timer_expired);

  start_authentication();
});

interfaceListeners();
