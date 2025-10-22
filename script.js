document.addEventListener("DOMContentLoaded", () => {
    const darkModeBtn = document.getElementById("dark-mode-btn");
    const body = document.body;

    // Verifica se o dark mode estava ativado anteriormente
    if (localStorage.getItem("darkMode") === "on") {
        body.classList.add("dark-mode");
        darkModeBtn.textContent = "☀️ Modo Claro";
    }

    // Alterna Dark Mode
    darkModeBtn.addEventListener("click", () => {
        body.classList.toggle("dark-mode");

        if (body.classList.contains("dark-mode")) {
            localStorage.setItem("darkMode", "on");
            darkModeBtn.textContent = "☀️ Modo Claro";
        } else {
            localStorage.setItem("darkMode", "off");
            darkModeBtn.textContent = "🌙 Modo Escuro";
        }
    });

    // FORMULÁRIO DE FEEDBACK
    const form = document.getElementById("form-feedback");
    const msgContainer = document.getElementById("msg-container");

    form.addEventListener("submit", (e) => {
        e.preventDefault();
        const nome = form.nome.value.trim();
        const email = form.email.value.trim();
        const feedback = form.feedback.value.trim();

        msgContainer.classList.remove("sucesso", "erro", "show");

        if (!nome || !email || !feedback) {
            exibirMensagem("⚠️ Preencha todos os campos antes de enviar.", "erro");
            return;
        }

        if (!validarEmail(email)) {
            exibirMensagem("📧 E-mail inválido. Tente novamente.", "erro");
            return;
        }

        exibirMensagem(`✅ Obrigado pelo seu feedback, ${nome}!`, "sucesso");
        form.reset();
    });

    function exibirMensagem(texto, tipo) {
        msgContainer.textContent = texto;
        msgContainer.classList.add(tipo, "show");

        setTimeout(() => {
            msgContainer.classList.remove("show");
        }, 4000);
    }

    function validarEmail(email) {
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return regex.test(email);
    }
});
