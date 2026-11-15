// kullanıcı kontrolünü başlatır ve fonskiyon başlatıyorum
// window.onload ile sayfa açılışında çalışacak kodu belirliyorum
window.onload = function() {

    kullaniciKontrol();    // kullaniciKontrol fonksiyonunu çağırarak giriş veya kayıt başlatır
}

// async: İçinde await kullanılan ve işlemlerin tamamlanmasını bekleyebilen fonksiyon tanımı
// SweetAlert (Swal) pencereleri ekranda beklerken kodun durması için başına 'async' ekliyorum
// kullanıcının daha önce kayıtlı olup olmadığını kontrol eden ana fonksiyon
async function kullaniciKontrol() {
    // localStorage.getItem, tarayıcı hafızasındaki "kullanicilar" kaydını okumak için
    // localStorage'dan tarayıcı hafızasından kayıtlı kullanıcıları alıyoruz
    // Kayıtlı kullanıcıları tutmak için başlangıçta boş bir dizi oluşturur
    let kayitlar = localStorage.getItem("kullanicilar");
    let kullaniciListesi = []; // Kullanıcıları tutacağımız boş liste burada

   
    if (kayitlar != null) { // Daha önce kullanıcı kaydı varsa bu koşulun içine giriyor
        // JSON.parse: tarayıcıdan metin olarak alınan veriyi javaScript dizisine dönüştürür
        kullaniciListesi = JSON.parse(kayitlar);
    }

    // kullanıcı adını alıyoruz
    // Swal.fire: Açılır pencereyi gösterir; await kullanıcının yanıtını bekler
    const { value: girilenAd, isDismissed: adIptal } = await Swal.fire({
        title: 'Giriş Yapın',// açılan pencerenin başlığını belirlemek için
        
        input: 'text',// kullanıcı adı alınması için metin giriş alanı oluşur
        
        inputLabel: 'Lütfen kullanıcı adınızı girin',// giriş alanının altında gösterilecek açıklamayı belirler
        showCancelButton: true, // pencereye İptal düğmesi ekler
       
        confirmButtonText: 'Devam', // onay düğmesinde görünecek yazıyı belirler
        
        cancelButtonText: 'İptal',// iptal düğmesinde görünecek yazıyı belirler
        allowOutsideClick: false // Dışarı tıklayıp kapatmayı engeller
    });

    // eğer iptale basılırsa veya boş bırakılırsa ana sayfaya dönecek
    // İptal edilme veya boş kullanıcı adı durumunu kontrol etmek içimn
    if (adIptal || !girilenAd) {
        // window.location.href: Tarayıcıyı ana sayfaya yönlendirir
        window.location.href = "index.html";
        return; // İşlemi bitir
    }

    // girilen kullanıcının kayıtlı olup olmadığını takip eden mantıksal değişkendir.
    let kullaniciBulundu = false;
    // Bulunan kullanıcının şifresini geçici olarak tutnması için
    let kayitliSifre = "";

    // Kayıtlı kullanıcıların tamamını sırayla kontrol etmek için for döngüsü kullanıyorum girilen isim var mı diye kontrol etmek için
    for (let i = 0; i < kullaniciListesi.length; i++) {
        // Listedeki kullanıcının adı, girilen ad ile karşılaştırmak için
        if (kullaniciListesi[i].ad == girilenAd) {
            // Eşleşme varsa kullanıcının bulunduğunu belirtir.
            kullaniciBulundu = true;
            // Eşleşen kullanıcının kayıtlı şifresini değişkene atar
            kayitliSifre = kullaniciListesi[i].sifre;
            break; // Kullanıcı bulunduğu için döngüyü sonlandırıyor
        }
    }

    // Kullanıcı listede bulunduysa giriş işlemi bölümüne geçili
    if (kullaniciBulundu == true) {
        // Bu bölüm kayıtlı kullanıcıların giriş yapması için kullanıcıdan şifresini isteyen pencere açıyor
        const { value: girilenSifre, isDismissed: sifreIptal } = await Swal.fire({
            // başlıkta kullanıcının adını gösterir.
            title: `Hoş Geldin, ${girilenAd}`,
            // şifre giriş alanı oluşturur yazılan karakterleri gizler.
            input: 'password', // Şifreyi yıldız şeklinde gösteriyor
            // Şifre alanının açıklamasını gösterir.
            inputLabel: 'Lütfen şifrenizi girin',
            // İptal düğmesini ekler
            showCancelButton: true,
            // giriş düğmesinin üzerinde görünecek yazıyı belirler
            confirmButtonText: 'Giriş Yap',
            // iptal düğmesinin üzerinde görünecek yazıyı belirler.
            cancelButtonText: 'İptal',
            // pencerenin dışına tıklayarak kapatılmasını engeller
            allowOutsideClick: false
        });

        // Kullanıcı şifre girişini iptal ettiyse veya boş bıraktıysa yine ana sayfaya döndürüyoruz
        if (sifreIptal || !girilenSifre) {

            window.location.href = "index.html";
            return;
        }

        // girilen şifrenin kayıtlı şifreyle aynı olup olmadığını kontrol eder
        // şifreler eşleşiyorsa başarılı giriş koşulu çalışır.
        if (girilenSifre == kayitliSifre) {

            // başarılı giriş mesajını gösterir ve kapanmasını bekler
            await Swal.fire({
                // Başarı simgesini belirler.
                icon: 'success',
                // Pencerenin başlığını belirler.
                title: 'Giriş Başarılı!',
                // Kullanıcıya yardım formunu doldurabileceğini bildirir.
                text: 'Yardım formunu doldurabilirsiniz.',
                timer: 1500, // zamanlama belirliyorum
                // otomatik kapanacağı için onay düğmesini gizler.
                showConfirmButton: false
            });
        // Şifre doğru değilse burası çalışacak
        } else {
            // Yanlış şifre durumunda hata mesajı gösterilir ve ana sayfaya atar
            await Swal.fire({
                // Hata simgesini belirler.
                icon: 'error',
                // Hata penceresinin başlığını belirler.
                title: 'Hata!',
                // Kullanıcıya şifrenin yanlış olduğunu bildirir.
                text: 'Hatalı şifre girdiniz. Ana sayfaya yönlendiriliyorsunuz.',
                // Pencereye Tamam düğmesi ekler.
                confirmButtonText: 'Tamam'
            });
            // Yanlış şifre girildiğinde ana sayfaya yönlendirir.
            window.location.href = "index.html";
        }
    // Kullanıcı adı kayıtlı değilse yeni kayıt bölümüne geçilir.
    } else {
        // Yeni Kullancı Bölümü
        // yeni kullanıcı hesabı oluşturmak isteyip istemediğini sorar.
        // Kayıt oluşturma onay penceresini açar.
        const { isConfirmed: yeniKayitOnay } = await Swal.fire({
            // Pencerenin başlığını belirler.
            title: 'Kullanıcı Bulunamadı',
            // Bulunamayan kullanıcı adını mesajın içinde gösterir.
            text: `'${girilenAd}' adında bir kullanıcı yok. Yeni kayıt oluşturalım mı?`,
            // soru simgesini kullanır
            icon: 'question',
            // iptal düğmesini ekler
            showCancelButton: true,
            // yeni kayıt oluşturma düğmesinin yazısını belirler
            confirmButtonText: 'Evet, Oluştur',
            // iptal düğmesinin yazısını belirler
            cancelButtonText: 'Hayır, İptal Et',
            // pencerenin dışına tıklanarak kapatılmasını engeller
            allowOutsideClick: false
        });

        // Kullanıcı yeni kayıt oluşturmayı onayladıysa şifre belirleme ekranı açılıyor
        // eğer evet derse şifre belirleme ekranı açılır sonra onay sorar
        if (yeniKayitOnay == true) {
            // Kullanıcıdan yeni şifre isteyen pencereyi açar
            const { value: yeniSifre, isDismissed: yeniSifreIptal } = await Swal.fire({
            
                title: 'Şifre Belirle',
                input: 'text',
                inputLabel: 'Lütfen kendinize sayısal bir şifre belirleyin',// Kullanıcıya sayısal şifre belirlemesini söyler.
                showCancelButton: true,
                confirmButtonText: 'Kaydet',// Kaydet düğmesinin yazısını belirler
                cancelButtonText: 'İptal',
                allowOutsideClick: false,
                // girilen değeri kontrol etmek için doğrulama fonksiyonu tanımla
                inputValidator: (value) => {
                    // girilen şifrenin boş veya sayı olmayan bir değer olup olmadığını kontrol ediyor ve sayı girilmesini zorunlu kılıyorum
                    // değer boşsa ya da sayı değilse hata koşuluna girer
                    if (!value || isNaN(value)) {
                        // ullanıcıya yalnızca rakam girmesi gerektiğini bildiren hata mesajı
                        return 'Geçersiz! Lütfen sadece rakam girin.';
                    }
                }
            });

            // Şifre belirleme penceresi iptal edildiyse veya boş bırakıldıysa ana sayfaya döner.
            if (yeniSifreIptal || !yeniSifre) {
                // kullanıcıyı ana sayfaya yönlendirir
                window.location.href = "index.html";
                // fonksiyonun çalışmasını sonlandırır
                return;
            }

            // Yeni kullanıcıyı listeye ekleyip kaydediyoruz.
            // ad ve sifre özelliklerine sahip yeni kullanıcı nesnesini diziye ekler
            kullaniciListesi.push({ ad: girilenAd, sifre: yeniSifre });
            // JSON.stringify: Kullanıcı dizisini localStorage'a kaydedilebilecek metne dönüştürür.
            localStorage.setItem("kullanicilar", JSON.stringify(kullaniciListesi));
            // localStorage.setItem: Güncellenmiş kullanıcı listesini tarayıcı hafızasına kaydeder.

            // Kayıt başarılı mesajını gösterir ve kapanmasını bekler.
            await Swal.fire({
                
                icon: 'success',// Başarı simgesini belirler
                
                title: 'Kayıt Başarılı!',// Pencerenin başlığını belirler
               
                text: `Hoş geldin, ${girilenAd}. Artık yardım isteyebilirsin.`, // Kullanıcıya kayıt işleminin tamamlandığını bildirir.
                
                timer: 2000,// Başarı mesajına kapanma sürsi belirliyorum
                
                showConfirmButton: false//  onay düğmesini gizliyorum
            });
        // Kullanıcı yeni kayıt oluşturmayı reddederse bu bölüm çalışır
        } else {
         
            window.location.href = "index.html";//kullanıcıyı ana sayfaya yönlendirmek için
        }
    }
}
