import {app, BrowserWindow} from "electron"
import path from 'path';

type test = string; // example typescript

app.on("ready", ()=>{
    const mainWindow = new BrowserWindow({});
    mainWindow.loadFile(path.join(app.getAppPath() + '/dist-react/index.html'));
});