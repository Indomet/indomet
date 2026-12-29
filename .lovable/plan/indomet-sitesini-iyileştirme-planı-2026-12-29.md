# Indomet sitesini iyileştirme planı

Amaç: Sade ve premium görünümü koruyarak siteyi daha ikna edici, daha hızlı ve iki dilde tutarlı hale getirmek. İsveççe ana dil, FormSubmit iletişim formu ve gizli TV/broşür bağlantıları değişmeyecek.

## 1. Görünüm ve içerik

- **Örnekleri büyüterek inceleme:** TV menüsü, broşür ve web sitesi görsellerine tıklanınca sayfa içinde büyük hali açılsın (dışarıya bağlantı yok, gizli adresler görünmez).
- **Üstteki küçük görseller tıklanabilir olsun:** TV menüsü ve broşür kutucukları "Arbeten" bölümüne götürsün.
- **Rakamlarla güven şeridi:** Üst bölümün altına kısa bir satır: 199,8K TikTok takipçisi, 14,5K YouTube abonesi, 8 990 Instagram takipçisi, 2,8M beğeni.
- **Mac's Gatukök ekran görüntüsü:** Görselde çerez kutusu görünüyorsa, kutu kapatılmış temiz bir görüntüyle değiştirilsin (ilk adım: görseli kontrol etmek).
- **Eksik hizmet anmaları:** Alt bilgi cümlesi ve "Så går det till" 1. adımı, broşür ve dijital teknik çözümleri de içersin.

## 2. İki dil ve arama motorları

- **İngilizce sekme başlığı ve açıklaması:** `?lang=en` açıldığında sayfa başlığı ve açıklaması da İngilizce olsun (şu an ikisi de yalnızca İsveççe).
- **Hata ve "sayfa bulunamadı" ekranları:** Şu an yalnızca İngilizce; İsveççe varsayılan, İngilizce seçiliyse İngilizce olsun.
- **Arama sonuçları için işletme bilgisi:** Hizmetleri ve sosyal hesapları tanımlayan yapılandırılmış bilgi ile site haritası eklensin.

## 3. İletişim formu ve erişilebilirlik

- Hata mesajları ilgili alana bağlansın, gönderimde ilk hatalı alana odaklanılsın.
- Mobil menü `Esc` tuşuyla kapansın.
- Hizmet seçim kutusunun ok hizası düzeltilsin.

## 4. Temizlik (GitHub öncesi)

- Kullanılmayan yaklaşık 4,3 MB görsel silinsin: `chroma-rush.png`, `indomet-hero.png`, `macs-gatukok.png`, `tv-menu-showcase.png` ve eski iki görsel işaretçisi (`macs-tv-menu-hd.png`, `macs-tv-menu.jpg`).
- Kullanılmayan stil ve metin artıkları kaldırılsın (`ink-card`, `ink-card-hover`, `hero.imgAlt`, artık yüklenmeyen Bricolage yazı tipi).
- Yapılacaklar listesi güncellensin (teknik hizmet adı zaten uygulanmış).

## Teknik ayrıntılar

- Büyütme: mevcut `Dialog` bileşeni, `PORTFOLIO_IMAGES` içindeki 1600w varyantı ile; `src/components/WorkAndSocials.tsx` içinde.
- Başlık/açıklama: `src/routes/index.tsx` içinde `loaderDeps` + `loader` ile dil okunup `head({ loaderData })` üzerinden; metinler `src/lib/i18n.ts` içinde.
- Hata ekranları: `__root.tsx` içinde adres çubuğundaki `lang` parametresine göre.
- Site haritası ve JSON-LD: `seo-head` ve `seo-crawling` yönergelerine göre.
- Testler: gizli bağlantıların büyütme penceresinde de bulunmadığını ve İngilizce başlığın doğru geldiğini doğrulayan testler; ardından masaüstü ve telefon görünümünde tarayıcı kontrolü.

## İsteğe bağlı fikirler

- Müşteri yorumu bölümü (gerçek bir Mac's Gatukök yorumu verirsen).
- Fiyat aralığı veya "başlangıç fiyatı" bilgisi.
- WhatsApp ile hızlı iletişim düğmesi.
