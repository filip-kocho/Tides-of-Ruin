const fs = require("fs");
const path = require("path");
const { app, BrowserWindow } = require("electron");

async function exportRulebook() {
  const outputDir = path.join(__dirname, "..", "docs");
  const outputPath = path.join(outputDir, "Tides-of-Ruin-Rulebook.pdf");
  fs.mkdirSync(outputDir, { recursive: true });

  const window = new BrowserWindow({
    show: false,
    width: 1240,
    height: 1754,
    backgroundColor: "#f5edda",
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true
    }
  });

  await window.loadFile(path.join(outputDir, "Tides-of-Ruin-Rulebook.html"));
  await window.webContents.executeJavaScript("document.fonts.ready");
  const pdf = await window.webContents.printToPDF({
    printBackground: true,
    preferCSSPageSize: true,
    displayHeaderFooter: true,
    headerTemplate: '<div style="width:100%;font:8px Arial;color:#786852;text-align:right;padding:0 14mm;">TIDES OF RUIN · RULEBOOK</div>',
    footerTemplate: '<div style="width:100%;font:8px Arial;color:#786852;text-align:center;"><span class="pageNumber"></span> / <span class="totalPages"></span></div>',
    margins: { top: 0.45, bottom: 0.45, left: 0, right: 0 }
  });
  fs.writeFileSync(outputPath, pdf);
  console.log(`Rulebook written to ${outputPath}`);
  window.destroy();
}

app.whenReady()
  .then(exportRulebook)
  .then(() => app.quit())
  .catch(error => {
    console.error(error);
    app.exit(1);
  });
