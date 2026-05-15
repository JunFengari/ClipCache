const { app, BrowserWindow, globalShortcut, ipcMain } = require('electron');
const path = require('path');

let win;

function createWindow() {
    win = new BrowserWindow({
        width: 400,
        height: 350,
        resizable: false,
        maximizable: false,
        fullscreenable: false,
        frame: false,
        transparent: false,
        show: false, // 👈 important: start hidden (feels like palette)

        icon: path.join(__dirname, 'images/voidclip-logo.png'),

        webPreferences: {
            // contextIsolation: true,
            contextIsolation: false,
            nodeIntegration: true,
        },
    });

    win.loadFile('index.html');
}

app.whenReady().then(() => {
    createWindow();

    // start on login
    // app.setLoginItemSettings({
    //     openAtLogin: true,
    //     openAsHidden: true,
    //     path: app.getPath('exe'),
    // });

    // global shortcut to open palette
    globalShortcut.register('Control+Shift+Space', () => {
        if (!win) return;

        if (win.isVisible()) {
            win.hide();
        } else {
            win.show();
            win.focus();
        }
    });

    // hide the window when renderer requests it
    ipcMain.on('hide-window', () => {
        if (win && !win.isDestroyed()) {
            win.hide();
        }
    });
});

app.on('will-quit', () => {
    globalShortcut.unregisterAll();
});

app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') app.quit();
});
