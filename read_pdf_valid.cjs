const fs = require('fs');
const pdf = require('pdf-parse');

try {
    const dataBuffer = fs.readFileSync('c:/Users/akhil/Downloads/Jana_Akhil_Resume (5).pdf');
    const parser = new pdf.PDFParse({
        data: new Uint8Array(dataBuffer)
    });
    parser.load().then(async () => {
        console.log("==================== TEXT START =====================");
        const text = await parser.getText();
        console.log(text);
        console.log("==================== TEXT END =====================");
    }).catch(err => {
        console.error("Promise load error:", err);
    });
} catch(e) {
    console.error("Catch error:", e);
}
