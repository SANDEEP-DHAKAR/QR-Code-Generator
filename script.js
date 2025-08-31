const qrText = document.getElementById('qr-text');
const sizes = document.getElementById('sizes');
const generateBtn = document.getElementById('GenerateBtn');
const downloadBtn = document.getElementById('DownloadBtn');

const qrContainer = document.querySelector('.qr-body');

let size = sizes.value;
let qr;  //global reference rakhenge


//Generate Button
generateBtn.addEventListener('click', (e) => {
    e.preventDefault();
    isEmptyInput();       //alert message ko show hoga is function se

});

sizes.addEventListener('change', (e) => {
    size = e.target.value;
    isEmptyInput();       //alert message ko show hoga is function se
});

function isEmptyInput() {
    // if (qrText.value.length > 0) {
    //     generateQRCode();
    // }
    // else {
    //     alert("Bhaiya/Didi pahle koi text ya URL to dal")
    // }

    qrText.value.length > 0 ? generateQRCode() : alert("Bhaiya/Didi pahle koi text ya URL to dal")
}
function generateQRCode() {
    qrContainer.innerHTML = "";     //old qr ko clear karne ke liye
    new QRCode(qrContainer, {
        text: qrText.value,
        height: size,
        width: size,
        colorLight: "#fff",
        colorDark: "#000"
    });
}

//Download Button
downloadBtn.addEventListener('click', (e) => {
    e.preventDefault();

    let img = qrContainer.querySelector('img');
    let canvas = qrContainer.querySelector('canvas');

    let url = "";
    if (img && img.src) {
        url = img.src;
    }
    else if (canvas) {
        url = canvas.toDataURL();
    }

    if (url) {
        let a = document.createElement('a');
        a.href = url;
        a.download = "qrcode.png";
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
    }
})