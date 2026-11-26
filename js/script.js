
const caixa = document.querySelector(".caixa");
const qrInput = caixa.querySelector(".form input");
const generateBtn = caixa.querySelector(".form button");
const qrCodeContainer = caixa.querySelector(".qr-code");
const downloadBtn = caixa.querySelector(".download-btn");

let preValue = "";

// Configura a geração do QR Code
const qrCode = new QRCode(qrCodeContainer, {
    width: 200,
    height: 200,
    correctLevel: QRCode.CorrectLevel.H
});

// Gera o QR Code com o conteúdo digitado
generateBtn.addEventListener("click", () => {
    const qrValue = qrInput.value.trim();

    // Impede a geração com campo vazio ou conteúdo repetido
    if (!qrValue || qrValue === preValue) return;

    preValue = qrValue;

    // Limpa o código anterior e gera um novo
    qrCode.clear();
    qrCode.makeCode(qrValue);

    caixa.classList.add("active");
    downloadBtn.hidden = false;
});

// Faz o download do QR Code em formato PNG
downloadBtn.addEventListener("click", () => {
    const canvas = qrCodeContainer.querySelector("canvas");

    if (!canvas) return;

    const link = document.createElement("a");
    link.href = canvas.toDataURL("image/png");
    link.download = "meu-qrcode.png";
    link.click();
});

// Limpa o QR Code quando o campo fica vazio
qrInput.addEventListener("input", () => {
    if (!qrInput.value.trim()) {
        caixa.classList.remove("active");
        downloadBtn.hidden = true;
        qrCode.clear();
        preValue = "";
    }
});
