const { app, BrowserWindow } = require('electron');
const { Client, LocalAuth } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');

// إعداد عميل الواتساب
const client = new Client({
    authStrategy: new LocalAuth(),
    puppeteer: { headless: true } // يشتغل بالخلفية
});

function createWindow() {
    const win = new BrowserWindow({
        width: 1200,
        height: 800,
        webPreferences: { nodeIntegration: true }
    });
    win.loadFile('index.html'); // تشغيل واجهتك اللي صممناها
}

client.on('qr', (qr) => {
    // راح يطلعلك كود QR بالسودة (Terminal) تمسحه بموبايلك
    qrcode.generate(qr, { small: true });
    console.log('امسح الكود الفوق من واتساب موبايلك');
});

client.on('ready', () => {
    console.log('البوت جاهز للعمل يا أستاذ!');
});

client.on('message', msg => {
    // هنا نطبق القواعد اللي كتبتها إنت بالـ HTML
    // مثال بسيط: إذا الزبون كتب "سعر"، البوت يرد تلقائياً
    if (msg.body.includes('سعر')) {
        msg.reply('أهلاً بيك بمتجر الأستاذ، الأسعار تبدأ من 15 ألف دينار.');
    }
});

client.initialize();
app.whenReady().then(createWindow);
