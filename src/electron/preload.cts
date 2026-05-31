import electron from 'electron';

electron.contextBridge.exposeInMainWorld('ipcRenderer', {
    subscribeStatistics: (callback: (data: Record<string, unknown>) => void): void => {
        callback({});
    },
    getStaticData: (): void => {
        console.log('static');
    },
    
    
    send: (channel: string, data?: unknown): void => {
        const validChannels = ['start-focus', 'stop-focus'];
        if (validChannels.includes(channel)) {
            electron.ipcRenderer.send(channel, data);
        }
    }
});

