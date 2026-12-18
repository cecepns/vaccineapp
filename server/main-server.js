const express = require('express');
const cors = require('cors');
const http = require('http');
require('dotenv').config();

const app = express()
const PORT = process.env.PORT || 5000


// Middleware
app.use(cors())
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));

// LAZY ROUTE LOADER
// File route baru di-require saat request pertama masuk, lalu di-cache.
function lazyRoute(modulePath) {
    let router = null;
    return (req, res, next) => {
        if (!router) {
            try {
                router = require(modulePath);
                console.log(`[lazy-load] ${modulePath} loaded`);
            } catch (err) {
                console.error(`[lazy-load] Gagal load ${modulePath}:`, err);
                return res.status(500).json({ error: 'Route module failed to load' });
            }
        }
        return router(req, res, next);
    };
}

// ROUTES
app.use('/admin-kingpos', lazyRoute('./api/admin-kingpos'))

app.use('/api/game-point-list', lazyRoute('./api/gamepointlist'))
app.use('/api/patients', lazyRoute('./api/patient'))
app.use('/adls', lazyRoute('./api/adls'))
app.use('/aussie-cms', lazyRoute('./api/aussie-cms'))
app.use('/awy-kids-corner', lazyRoute('./api/awy-kids-korner'))
app.use('/aisybina', lazyRoute('./api/aisybina'))
app.use('/al-hakim', lazyRoute('./api/alhakim-catering'))
app.use('/al-syfa', lazyRoute('./api/al-syfa'))
app.use('/bimbel-ahe', lazyRoute('./api/bimbel-ahe'))
app.use('/bhc-course', lazyRoute('./api/bhc-course'))
app.use('/biologi-proflic', lazyRoute('./api/biologi-proflic'))
app.use('/be-rise-salon', lazyRoute('./api/be-rise-salon'))
app.use('/berkahexpress', lazyRoute('./api/berkahexpress'))
app.use('/berkah-pos', lazyRoute('./api/berkah-pos'))
app.use('/birojasanpwp', lazyRoute('./api/birojasanpwp'))
app.use('/believe-sport', lazyRoute('./api/believe-sport'))
app.use('/brispot', lazyRoute('./api/brispot'))
app.use('/cv-maharani', lazyRoute('./api/cv-maharani'))
app.use('/cv-nyonyasusanti', lazyRoute('./api/cv-nyonyasusanti'))
app.use('/cakau-id', lazyRoute('./api/cakau-id'))
app.use('/cssd-smart', lazyRoute('./api/cssd-smart'))
app.use('/chekusphoto', lazyRoute('./api/chekusphoto'))
app.use('/celebes-hotel', lazyRoute('./api/celebes-hotel'))
app.use('/cvwijaya', lazyRoute('./api/cvwijayaerp'))
app.use('/dzaqilah-store', lazyRoute('./api/dzaqilah-store'))

app.use('/denko', lazyRoute('./api/denko'))
app.use('/desa-darit', lazyRoute('./api/desa-darit'))
app.use('/desa-tengon', lazyRoute('./api/desa-tengon'))
app.use('/dapur-mbg', lazyRoute('./api/dapur-mbg'))
app.use('/dd-salon', lazyRoute('./api/dd-salon'))
app.use('/e-midcare', lazyRoute('./api/e-midcare'))
app.use('/elkon', lazyRoute('./api/elkon'))
app.use('/eye-of-sumatra', lazyRoute('./api/eye-of-sumatra'))
app.use('/form-dukcapil', lazyRoute('./api/form-dukcapil'))
app.use('/garment-track', lazyRoute('./api/garment-track'))
app.use('/garasi-pickup-ciamis', lazyRoute('./api/garasi-pickup-ciamis'))
app.use('/gemstone', lazyRoute('./api/gemstoneapp'))
app.use('/gjm-link', lazyRoute('./api/gjm-link'))
app.use('/glowbabyspa', lazyRoute('./api/glowbabyspa'))
app.use('/hopolsinarjaya', lazyRoute('./api/hopolsinarjaya'))
app.use('/happy-shopping', lazyRoute('./api/happy-shopping'))
app.use('/inventory-fosly', lazyRoute('./api/inventory-fosly'))
app.use('/imtc', lazyRoute('./api/imtc'))
app.use('/kasir-sawit', lazyRoute('./api/kasir-sawit'))
app.use('/kamara-wellnes', lazyRoute('./api/kamara-wellnes'))

app.use('/kasta', lazyRoute('./api/kasta'))
app.use('/konveksi99lombok', lazyRoute('./api/konveksi99lombok'))
app.use('/kinderfun', lazyRoute('./api/kinderfun'))
app.use('/kreditpay', lazyRoute('./api/kreditpay'))
app.use('/kingpos', lazyRoute('./api/kingpos'))
app.use('/kingbuzzer', lazyRoute('./api/kingbuzzer'))

app.use('/kingpos-jetha', lazyRoute('./api/kingpos-jetha'))

//ORIGINAL KINGPOS
app.use('/kingpos-demo', lazyRoute('./api/kingpos-demo'))
app.use('/kingpos-aura-mulia', lazyRoute('./api/kingpos-aura-mulia'))
app.use('/kingpos-cahaya-terang', lazyRoute('./api/kingpos-cahaya-terang'))
app.use('/kingpos-listrik-astaman', lazyRoute('./api/kingpos-listrik-astaman'))
app.use('/kingpos-huda-jaya', lazyRoute('./api/kingpos-huda-jaya'))

app.use('/kspps-bmt-hira', lazyRoute('./api/kspps-bmt-hira.js'))

app.use('/laundry-yane', lazyRoute('./api/laundry-yane'))
app.use('/luckystay', lazyRoute('./api/luckystay'))
app.use('/luar-jendela', lazyRoute('./api/luar-jendela'))

app.use('/mamun-socks', lazyRoute('./api/mamun-socks'))
app.use('/mamayaya-id', lazyRoute('./api/mamayaya-id'))
app.use('/menggeris', lazyRoute('./api/menggeris'))
app.use('/mfa-puskesmas', lazyRoute('./api/mfa-puskesmas'))
app.use('/manajemen-penjualan', lazyRoute('./api/manajemen-penjualan'))
app.use('/manajemen-penjualan-lsource', lazyRoute('./api/manajemen-penjualan-lsource'))
app.use('/manajemen-produksi-batik', lazyRoute('./api/manajemen-produk-batik'))
app.use('/management-parcel-ramadan', lazyRoute('./api/management-parcel-ramadan'))
app.use('/manajemen-paket-ramadan', lazyRoute('./api/manajemen-paket-ramadan'))
app.use('/my-sicepat', lazyRoute('./api/my-sicepat'))
app.use('/monitoring-ga', lazyRoute('./api/monitoring-ga'))
app.use('/nawwara', lazyRoute('./api/nawwara'))
app.use('/nonadeflorist', lazyRoute('./api/nonadeflorist'))

app.use('/optik-raja', lazyRoute('./api/optik-raja'))

app.use('/parkir88', lazyRoute('./api/parkir88'))
app.use('/pacu-tumbuh', lazyRoute('./api/pacu-tumbuh'))
app.use('/pmai', lazyRoute('./api/pmai'))
app.use('/pos-multicabang', lazyRoute('./api/pos-keuangan')) //MAGFIRAHCELL.MY.ID EXP 14 MEI 2027
app.use('/pos-zero', lazyRoute('./api/pos-zero'))
app.use('/pos-kopi', lazyRoute('./api/pos-kopi'))
app.use('/pos-sekargumilang', lazyRoute('./api/pos-sekargumilang'))

app.use('/posbakum', lazyRoute('./api/posbakum'))
app.use('/ppsi', lazyRoute('./api/ppsi'))
app.use('/peronlite', lazyRoute('./api/peronlite'))
app.use('/pepata-travel', lazyRoute('./api/pepata-travel'))
app.use('/pengumuman-kelulusan-siswa', lazyRoute('./api/pengumuman-kelulusan-siswa'))
app.use('/pmb-rumah-maryam', lazyRoute('./api/pmb-rumah-maryam'))
app.use('/ramahlistrik', lazyRoute('./api/ramahlistrik'))
app.use('/raca-cell', lazyRoute('./api/raca-cell'))
app.use('/ruangbangun', lazyRoute('./api/ruangbangun'))
app.use('/smart-waste-management', lazyRoute('./api/smart-waste-management'))
app.use('/shortlink-videy', lazyRoute('./api/shortlink-videy'))
app.use('/shortlink-videy2', lazyRoute('./api/shortlink-videy2'))
app.use('/simlaun', lazyRoute('./api/simlaun'))

app.use('/toko-sukses', lazyRoute('./api/toko-sukses'))
app.use('/toko-umkm', lazyRoute('./api/toko-umkm'))
app.use('/tahfidz-nur', lazyRoute('./api/tahfidz-nur'))
app.use('/tyasacademy', lazyRoute('./api/tyasacademy'))
app.use('/taekwondo-tms', lazyRoute('./api/taekwondo-tms'))
app.use('/user-wedding', lazyRoute('./api/userwedding'))
app.use('/user-studio', lazyRoute('./api/user-studio'))
app.use('/user-photo', lazyRoute('./api/user-photo'))

app.use('/rekap-pertanian', lazyRoute('./api/rekap-pertanian'))
app.use('/rab-po-nota', lazyRoute('./api/rab-po-nota'))

app.use('/redor-obaba', lazyRoute('./api/redor-obaba'))
app.use('/ram-berkah-sawit', lazyRoute('./api/ram-berkah-sawit'))
app.use('/ram-berkah-sawit-two', lazyRoute('./api/ram-berkah-sawit-two'))
app.use('/rental-gaun', lazyRoute('./api/rental-gaun'))
app.use('/rumbala', lazyRoute('./api/rumbala'))
app.use('/rspelita', lazyRoute('./api/rspelita'))
app.use('/salimpah', lazyRoute('./api/salimpah'))
app.use('/sentrakorek', lazyRoute('./api/sentrakorek'))
app.use('/sipakat', lazyRoute('./api/sipakat'))
app.use('/sipasti-lapas', lazyRoute('./api/sipasti-lapas'))
app.use('/sppl-dharmajala', lazyRoute('./api/sppl-dharmajala'))
app.use('/ssgm', lazyRoute('./api/ssgm'))
app.use('/soendari', lazyRoute('./api/soendari'))
app.use('/the-little-hijabi', lazyRoute('./api/the-little-hijabi'))
app.use('/taxora', lazyRoute('./api/taxora'))

app.use('/ud-mahatani', lazyRoute('./api/ud-mahatani'))

app.use('/velaskara', lazyRoute('./api/velaskara'))
app.use('/zakat-app', lazyRoute('./api/zakat-app'))
app.use('/yayasan-pgri-jatim', lazyRoute('./api/yayasan-pgri-jatim'))
app.use('/yayasan-tahfidz-nur', lazyRoute('./api/yayasan-tahfidz-nur'))

app.use('/70-studio', lazyRoute('./api/70-studio'))
// app.use('/ziyata-konveksi', lazyRoute('./api/ziyata-konveksi'))

// SKRIPSI
app.use('/ath-library', lazyRoute('./api/ath-library'))
app.use('/fraction-adventure', lazyRoute('./api/fraction-adventure'))
app.use('/media-literasi-digital', lazyRoute('./api/media-literasi-digital'))
app.use('/penjualan-parfum', lazyRoute('./api/penjualan-parfum'))
app.use('/simokardi', lazyRoute('./api/simokardi'))
app.use('/ilmu-lulut', lazyRoute('./api/ilmu-lulut'))
app.use('/pkk-sungai-ulin', lazyRoute('./api/pkk-sungai-ulin'))
app.use('/previa', lazyRoute('./api/previa'))
app.use('/deteksi-tumbuhkembang', lazyRoute('./api/deteksi-tumbuhkembang'))
app.use('/pemulihan-umkm', lazyRoute('./api/pemulihan-umkm'))



// Health check endpoint
app.get('/api/health', (req, res) => {
    console.log('Headers:', req.headers);
    console.log('Query Params:', req.query);
    console.log('Body:', req.body); // meskipun GET biasanya tidak punya body
    console.log('Raw URL:', req.originalUrl);
    console.log('IP Address:', req.ip);

    res.json({ status: 'OK', message: 'Server is running' })
})

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`)
})