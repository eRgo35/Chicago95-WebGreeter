let isMouseDown = false;
let isAlertMouseDown = false;
let loginWindowOffset = { x: 0, y: 0 };
let alertWindowOffset = { x: 0, y: 0 };

const interfaceListeners = () => {
  const loginWindow = document.getElementById("loginWindow");
  const alertWindow = document.getElementById("alertWindow");

  const windowTitleBar = document.getElementById("windowTitleBar");
  const alertTitleBar = document.getElementById("alertTitleBar");

  // Global mouse move handler for login window
  const handleLoginWindowMove = (e) => {
    if (isMouseDown) {
      // Constrain cursor to viewport bounds
      const constrainedX = Math.max(
        0,
        Math.min(e.clientX, window.innerWidth - 1)
      );
      const constrainedY = Math.max(
        0,
        Math.min(e.clientY, window.innerHeight - 1)
      );

      // Calculate new position based on constrained cursor position
      let newLeft = constrainedX - loginWindowOffset.x;
      let newTop = constrainedY - loginWindowOffset.y;

      loginWindow.style.setProperty("--left", `${newLeft}px`);
      loginWindow.style.setProperty("--top", `${newTop}px`);
    }
  };

  // Global mouse up handler for login window
  const handleLoginWindowMouseUp = () => {
    isMouseDown = false;
  };

  windowTitleBar.addEventListener("mousedown", (e) => {
    if (!alertWindow.classList.contains("hidden")) {
      return;
    }

    isMouseDown = true;
    loginWindowOffset.x = e.clientX - loginWindow.offsetLeft;
    loginWindowOffset.y = e.clientY - loginWindow.offsetTop;
  });

  // Add global event listeners once
  window.addEventListener("mousemove", handleLoginWindowMove);
  window.addEventListener("mouseup", handleLoginWindowMouseUp);

  const titleBarButtons = document.getElementsByClassName("window-bar-button");
  Array.from(titleBarButtons).forEach((btn) => {
    btn.addEventListener("mousedown", (e) => e.stopPropagation());
  });

  // Global mouse move handler for alert window
  const handleAlertWindowMove = (e) => {
    if (isAlertMouseDown) {
      // Constrain cursor to viewport bounds
      const constrainedX = Math.max(
        0,
        Math.min(e.clientX, window.innerWidth - 1)
      );
      const constrainedY = Math.max(
        0,
        Math.min(e.clientY, window.innerHeight - 1)
      );

      // Calculate new position based on constrained cursor position
      let newLeft = constrainedX - alertWindowOffset.x;
      let newTop = constrainedY - alertWindowOffset.y;

      alertWindow.style.setProperty("--left", `${newLeft}px`);
      alertWindow.style.setProperty("--top", `${newTop}px`);
    }
  };

  // Global mouse up handler for alert window
  const handleAlertWindowMouseUp = () => {
    isAlertMouseDown = false;
  };

  const helpCursor = () => {
    loginWindow.classList.toggle("help-cursor");
  };

  alertTitleBar.addEventListener("mousedown", (e) => {
    isAlertMouseDown = true;
    alertWindowOffset.x = e.clientX - alertWindow.offsetLeft;
    alertWindowOffset.y = e.clientY - alertWindow.offsetTop;
  });

  // Add global event listeners for alert window
  window.addEventListener("mousemove", handleAlertWindowMove);
  window.addEventListener("mouseup", handleAlertWindowMouseUp);

  const shutdown = () => {
    lightdm.shutdown();
  };

  document.getElementById("windowCloseBtn").addEventListener("click", () => {
    const messages = document.getElementById("messages");
    messages.innerHTML = "Do you want to shut down the computer?";

    const alertOk = document.getElementById("alertOkButton");
    alertOk.addEventListener("click", shutdown);

    alertTitleBar.classList.add("active");
    windowTitleBar.classList.remove("active");
    document.getElementById("username").setAttribute("disabled", "");
    document.getElementById("password").setAttribute("disabled", "");
    document.getElementById("okButton").setAttribute("disabled", "");
    document.getElementById("cancelButton").setAttribute("disabled", "");

    alertWindow.classList.remove("hidden");
  });

  document
    .getElementById("windowHelpBtn")
    .addEventListener("click", helpCursor);

  document.getElementById("alertCloseBtn").addEventListener("click", () => {
    const alertOk = document.getElementById("alertOkButton");
    alertOk.removeEventListener("click", shutdown);

    alertTitleBar.classList.remove("active");
    windowTitleBar.classList.add("active");

    document.getElementById("username").removeAttribute("disabled");
    document.getElementById("password").removeAttribute("disabled");
    document.getElementById("okButton").removeAttribute("disabled");
    document.getElementById("cancelButton").removeAttribute("disabled");

    alertWindow.classList.add("hidden");
  });
};

export { interfaceListeners };
