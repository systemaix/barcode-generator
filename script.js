function generateBarcode() {
    const text = document.getElementById('barcodeInput').value;
  
    if (!text) {
          alert('Please enter text or number');
          return;
    }
  
    JsBarcode("#barcode", text, {
          format: "CODE128",
          lineColor: "#000",
          width: 1.5,
          height: 60,
          displayValue: true
    });
}

function resetBarcode() {
    document.getElementById('barcodeInput').value = '';
    document.getElementById('barcode').innerHTML = '';
}
