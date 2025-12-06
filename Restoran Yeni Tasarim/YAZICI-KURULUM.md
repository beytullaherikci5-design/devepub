# XPRINTER XP-Q805K Adisyon Yazıcısı Kurulumu

## 🖨️ Yazıcı Bilgileri
- **Marka/Model**: XPRINTER XP-Q805K
- **Bağlantı**: USB veya Seri Port (Serial)
- **Protokol**: ESC/POS

## 🔧 Kurulum Adımları

### 1. Yazıcı Sürücüsü Kurulumu
1. XPRINTER'ın resmi sitesinden sürücüyü indir
2. Yazıcıyı bilgisayara USB ile bağla
3. Sürücüyü kur ve yazıcıyı tanımla

### 2. Web Serial API Kullanımı
Sistem **Web Serial API** kullanıyor. Bu özellik sadece şu tarayıcılarda çalışır:
- ✅ Google Chrome (v89+)
- ✅ Microsoft Edge (v89+)
- ❌ Firefox (desteklemiyor)
- ❌ Safari (desteklemiyor)

### 3. HTTPS Gereksinimi
Web Serial API sadece **HTTPS** bağlantılarda çalışır:
- ✅ `https://` ile başlayan siteler
- ✅ `localhost` (test için)
- ❌ `http://` siteler (çalışmaz)

## 🚀 Kullanım

### İlk Kullanım
1. Admin panelinde "Yazdır" butonuna tıkla
2. Tarayıcı yazıcı seçimi isteyecek
3. **XPRINTER XP-Q805K** seçip "Bağlan" tıkla
4. Adisyon yazdırılacak

### Sonraki Kullanımlar
- Yazıcı bağlantısı kaydedilir
- Her yazdırmada otomatik bağlanır

## ⚠️ Sorun Giderme

### Yazıcı Görünmüyor
- USB kablosunu kontrol et
- Yazıcı açık mı kontrol et
- Sürücü kurulu mu kontrol et
- Chrome/Edge kullanıyor musun kontrol et

### Web Serial API Çalışmıyor
- HTTPS kullanıyor musun? (Vercel otomatik HTTPS)
- Chrome/Edge kullanıyor musun?
- Tarayıcı güncel mi?

### Fallback (Yedek) Sistem
Eğer Web Serial API çalışmazsa:
- Otomatik olarak PDF yazdırma açılır
- Normal yazıcıdan yazdırabilirsin
- Adisyon formatında küçük fiş çıkar

## 🔐 Güvenlik
- Web Serial API kullanıcı izni gerektirir
- Her seferinde yazıcı seçimi yapılabilir
- Güvenli ve şifreli bağlantı (HTTPS)

## 📝 Notlar
- Yazıcı ayarları: 9600 baud rate
- Kağıt genişliği: 58mm veya 80mm
- Otomatik kağıt kesme destekli
- Türkçe karakter desteği
