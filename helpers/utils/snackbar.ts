interface SnackBarProps {
  message: string;
  type?: "success" | "error";
  duration?: number;
}

const closeSnack = (id: string) => {
  const currentSnack = document.getElementById(id);
  if (currentSnack) {
    currentSnack.remove();
  }
};

export const createSnackBar = ({ message, type = "error", duration = 2000 }: SnackBarProps) => {
  if (document.querySelector(".snackbar")) {
    return;
  }
  const snackId = `snack-${+Date.now()}`;
  const snack = document.createElement("div");
  snack.className = `snackbar ${"snackbar__" + type}`;
  snack.id = snackId;
  snack.style.width = "300px";
  snack.innerHTML = `
        <p class="snackbar-text">${message}</p>`;
  document.body.appendChild(snack);
  setTimeout(() => {
    closeSnack(snackId);
  }, duration);
};