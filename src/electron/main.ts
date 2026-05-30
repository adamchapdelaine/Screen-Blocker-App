import { app, BrowserWindow } from 'electron/main';
import path from 'path';
import { isDev } from './util.js';
import { pollResources } from './resourceManager.js';
import { getPreloadPath } from './pathResolver.js';

app.on("ready", () => {
  console.log("App is ready");
  console.log("Dev mode:", isDev());
  console.log("Preload path:", getPreloadPath());

  const mainWindow = new BrowserWindow({
    webPreferences: {
      preload: getPreloadPath(),
      // Add these two for better compatibility during debugging
      contextIsolation: true,
      nodeIntegration: false,
    },
    // remove the default titlebar
    // titleBarStyle: 'hidden',
    // frame: false,
    // expose window controls in Windows/Linux
    ...(process.platform !== 'darwin' ? { titleBarOverlay: true } : {})
  });

  if (isDev()) {
    const url = 'http://localhost:5123';
    console.log("Loading URL:", url);
    mainWindow.loadURL(url);
  } else {
    const filePath = path.join(app.getAppPath(), '/dist-react/index.html');
    console.log("Loading File:", filePath);
    mainWindow.loadFile(filePath);
  }

    pollResources();
   
});