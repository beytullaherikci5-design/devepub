# 🚀 Deployment Rehberi

## 1️⃣ MongoDB Atlas Kurulumu

### Adım 1: Hesap Oluştur
1. https://www.mongodb.com/cloud/atlas adresine git
2. "Try Free" ile ücretsiz hesap oluştur
3. Google hesabınla giriş yapabilirsin

### Adım 2: Cluster Oluştur
1. "Create" butonuna tıkla
2. **M0 FREE** seçeneğini seç
3. Region: **AWS / Frankfurt (eu-central-1)** (Türkiye'ye en yakın)
4. Cluster Name: `deve-restaurant`
5. "Create Cluster" tıkla (2-3 dakika sürer)

### Adım 3: Database User Oluştur
1. Sol menüden **Database Access** tıkla
2. "Add New Database User" tıkla
3. Username: `deveadmin`
4. Password: Güçlü bir şifre oluştur (kaydet!)
5. Database User Privileges: **Read and write to any database**
6. "Add User" tıkla

### Adım 4: Network Access
1. Sol menüden **Network Access** tıkla
2. "Add IP Address" tıkla
3. "Allow Access from Anywhere" tıkla (0.0.0.0/0)
4. "Confirm" tıkla

### Adım 5: Connection String Al
1. Sol menüden **Database** tıkla
2. Cluster'ın yanındaki "Connect" butonuna tıkla
3. "Drivers" seç
4. Connection string'i kopyala:
   ```
   mongodb+srv://deveadmin:<password>@deve-restaurant.xxxxx.mongodb.net/
   ```
5. `<password>` yerine şifreni yaz
6. Bu string'i kaydet! ⚠️

---

## 2️⃣ GitHub'a Yükleme

### Adım 1: GitHub Repository Oluştur
1. https://github.com/new adresine git
2. Repository name: `deve-restaurant`
3. **Public** seç
4. "Create repository" tıkla

### Adım 2: Kodu Yükle
Aşağıdaki komutları sırayla çalıştır:

```bash
cd "C:\Users\Beytullah\Desktop\Restoran Yeni Tasarim"
git remote add origin https://github.com/KULLANICI_ADIN/deve-restaurant.git
git branch -M main
git push -u origin main
```

**Not**: `KULLANICI_ADIN` yerine kendi GitHub kullanıcı adını yaz!

---

## 3️⃣ Vercel Deployment

### Adım 1: Vercel Hesabı
1. https://vercel.com/signup adresine git
2. "Continue with GitHub" tıkla
3. GitHub hesabınla giriş yap

### Adım 2: Projeyi Import Et
1. Vercel dashboard'da "Add New" → "Project" tıkla
2. GitHub'dan `deve-restaurant` repository'sini seç
3. "Import" tıkla

### Adım 3: Environment Variables Ekle
1. "Environment Variables" bölümüne git
2. Şunu ekle:
   - **Name**: `MONGODB_URI`
   - **Value**: MongoDB connection string'ini yapıştır
   ```
   mongodb+srv://deveadmin:SIFREN@deve-restaurant.xxxxx.mongodb.net/deve-restaurant
   ```
3. "Deploy" butonuna tıkla

### Adım 4: Deployment Bekle
- 1-2 dakika içinde deployment tamamlanır
- URL'ini kopyala: `https://deve-restaurant-xxx.vercel.app`

---

## 4️⃣ Test Et

### Müşteri Paneli
```
https://deve-restaurant-xxx.vercel.app/?masa=1
```

### Admin Paneli
```
https://deve-restaurant-xxx.vercel.app/admin.html
```
- Kullanıcı: `admin`
- Şifre: `vedat.ayabil2222`

---

## 5️⃣ QR Kod Oluştur

1. https://www.qr-code-generator.com/ adresine git
2. Her masa için link oluştur:
   - Masa 1: `https://SITE_URL/?masa=1`
   - Masa 2: `https://SITE_URL/?masa=2`
   - ...
3. QR kodları indir ve yazdır

---

## ✅ Tamamlandı!

Artık restoran sisteminiz canlıda! 🎉

### Güncelleme Yapmak İçin:
```bash
git add .
git commit -m "Güncelleme mesajı"
git push
```
Vercel otomatik olarak yeniden deploy eder!
