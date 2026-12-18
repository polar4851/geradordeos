const { app, BrowserWindow, ipcMain, dialog } = require('electron');
const path = require('node:path');
const fs = require('node:fs/promises');
let selectedDataFile = null;
const settingsPath = () => path.join(app.getPath('userData'), 'settings.json');
async function readSettings() { try { return JSON.parse(await fs.readFile(settingsPath(), 'utf8')); } catch { return {}; } }
async function persistSettings() { await fs.mkdir(path.dirname(settingsPath()), { recursive: true }); await fs.writeFile(settingsPath(), JSON.stringify({ dataFile: selectedDataFile }, null, 2), 'utf8'); }
async function readOrders(filePath) {
  try {
    const raw = await fs.readFile(filePath, 'utf8'); if (!raw.trim()) return [];
    const parsed = JSON.parse(raw); const orders = Array.isArray(parsed) ? parsed : parsed.orders || parsed.data?.orders || parsed.data;
    if (!Array.isArray(orders)) throw new Error('O arquivo não contém uma lista de ordens.'); return orders;
  } catch (error) { if (error.code === 'ENOENT') return []; throw error; }
}
ipcMain.handle('data:get-path', async () => {
  const settings = await readSettings(); selectedDataFile = settings.dataFile || null;
  if (selectedDataFile) { try { await fs.access(selectedDataFile); return selectedDataFile; } catch { selectedDataFile = null; } }
  return null;
});
ipcMain.handle('data:select-file', async () => {
  const result = await dialog.showSaveDialog({ title: 'Escolher arquivo central de ordens', defaultPath: 'ordens-producao.json', buttonLabel: 'Usar este arquivo', filters: [{ name: 'Arquivo de dados JSON', extensions: ['json'] }] });
  if (result.canceled || !result.filePath) return null;
  const previous = selectedDataFile; selectedDataFile = result.filePath;
  try {
    const orders = await readOrders(selectedDataFile);
    if (!orders.length) await fs.writeFile(selectedDataFile, JSON.stringify({ app: 'Traço OS', version: 2, updatedAt: new Date().toISOString(), orders: [] }, null, 2), 'utf8');
    await persistSettings(); return { path: selectedDataFile, orders };
  } catch (error) { selectedDataFile = previous; throw error; }
});
ipcMain.handle('data:read', async (_event, filePath) => {
  if (!selectedDataFile || path.resolve(filePath) !== path.resolve(selectedDataFile)) throw new Error('Arquivo de dados não autorizado.');
  return readOrders(selectedDataFile);
});
ipcMain.handle('data:write', async (_event, filePath, payload) => {
  if (!selectedDataFile || path.resolve(filePath) !== path.resolve(selectedDataFile)) throw new Error('Arquivo de dados não autorizado.');
  if (!payload || !Array.isArray(payload.orders)) throw new Error('Dados inválidos.');
  const temp = selectedDataFile + '.' + process.pid + '.' + Date.now() + '.tmp';
  await fs.writeFile(temp, JSON.stringify(payload, null, 2), 'utf8'); await fs.rename(temp, selectedDataFile); return true;
});
function createWindow() {
  const win = new BrowserWindow({ width: 1440, height: 920, minWidth: 1000, minHeight: 700, show: false, autoHideMenuBar: true,
    webPreferences: { preload: path.join(__dirname, 'preload.cjs'), contextIsolation: true, nodeIntegration: false, sandbox: true } });
  win.once('ready-to-show', () => win.show());
  if (!app.isPackaged) win.loadURL('http://127.0.0.1:5173'); else win.loadFile(path.join(__dirname, '..', 'dist', 'index.html'));
}
app.whenReady().then(() => { createWindow(); app.on('activate', () => { if (BrowserWindow.getAllWindows().length === 0) createWindow(); }); });
app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit(); });
