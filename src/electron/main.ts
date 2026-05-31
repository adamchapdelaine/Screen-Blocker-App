import { app, BrowserWindow, ipcMain } from 'electron/main';
import path from 'path';
import { isDev } from './util.js';
import { pollResources } from './resourceManager.js';
import { getPreloadPath } from './pathResolver.js';
import { exec } from 'child_process';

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
   
  let tracking: NodeJS.Timeout | null = null;

  ipcMain.on('start-focus', (event, dataPayload) => {
    console.log("!!! BACKEND RECEIVED START-FOCUS SIGNAL !!!", dataPayload);
    tracking = setInterval(() => {
      exec('tasklist /fo csv /nh', (error, stdout, stderr) => {
        if (error || stderr) {
          console.log('Error detected.')
          return;
        }

        for (let i = 0; i < dataPayload.length; i++) {
          const app = dataPayload[i];
          if (stdout.toLowerCase().includes(app.toLowerCase())) {
            console.log('Found blocked app running!');
          }
        }

      });
    }, 3000);
  });

  ipcMain.on('stop-focus', () => {
    console.log("!!! BACKEND RECEIVED STOP-FOCUS SIGNAL !!!");
    if (tracking !== null) {
      clearInterval(tracking);
      tracking = null;
    }
    
    console.log("Stopped timer");
  });
  
});

