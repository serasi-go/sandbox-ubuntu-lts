const cors_proxy = require('cors-anywhere');

// Menggunakan host 0.0.0.0 agar proxy mendengarkan koneksi dari luar (Tailscale IP)
const host = '0.0.0.0';
const port = 51200;

cors_proxy.createServer({
    originWhitelist: [], // Mengosongkan array berarti mengizinkan semua domain akses ke proxy ini
    requireHeader: [],    // Tidak mewajibkan header khusus agar pemutar media mudah mengaksesnya
    removeHeaders: ['cookie', 'cookie2']
}).listen(port, host, function() {
    console.log('=== PROXY JALAN ===');
    console.log('Proxy CORS Anywhere aktif.');
    console.log('Mendengarkan pada alamat: ' + host + ':' + port);
});


/*

npm init -y
npm install cors-anywhere
node node_proxy.js


*/
