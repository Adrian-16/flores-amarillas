let step = 1;
let userData = {
  year: null,
  month: null,
  day: null
};

// 🔽 Fecha correcta
const correctDate = {
  year: 2003,
  month: 2,
  day: 1
};

function nextStep() {
  const input = document.getElementById("login-input").value.trim();
  const stepText = document.getElementById("step-text");
  const errorMsg = document.getElementById("error-msg");
  const container = document.querySelector(".login-container");

  errorMsg.textContent = "";

  if (!input) {
    showError("Por favor ingresa un valor ✨");
    return;
  }

  if (step === 1) {
    if (parseInt(input) === correctDate.year) {
      userData.year = input;
      step++;
      stepText.innerHTML = "Ingresa tu <strong>mes</strong> de nacimiento:";
      resetInput("Ej: 5");
    } else {
      showError("Año incorrecto. Intenta otra vez.");
    }
  } else if (step === 2) {
    if (parseInt(input) === correctDate.month) {
      userData.month = input;
      step++;
      stepText.innerHTML = "Ingresa tu <strong>día</strong> de nacimiento:";
      resetInput("Ej: 15");
    } else {
      showError("Mes incorrecto. Intenta otra vez.");
    }
  } else if (step === 3) {
    if (parseInt(input) === correctDate.day) {
      userData.day = input;

      // ✅ Guardar sesión en localStorage
      localStorage.setItem("logueado", "true");
      localStorage.setItem("userData", JSON.stringify(userData));

      // ✅ Redirigir
      window.location.href = "final.html";
    } else {
      showError("Día incorrecto. Intenta otra vez.");
    }
  }

  // 🔹 Funciones auxiliares
  function resetInput(placeholder) {
    const inputEl = document.getElementById("login-input");
    inputEl.value = "";
    inputEl.placeholder = placeholder;
  }

  function showError(msg) {
    errorMsg.textContent = msg;
    container.classList.remove("shake");
    void container.offsetWidth; // reinicia animación
    container.classList.add("shake");
  }
}
