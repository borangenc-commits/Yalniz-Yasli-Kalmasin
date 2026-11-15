// Yardım formundaki Talebi Gönder düğmesine basıldığında çalışacak fonksiyondur
function talepKaydet(event) {// talepKaydet fonksiyonu form gönderme olayını (event) parametre olarak alır

    // preventDefault form gönderildiğinde sayfanın kendiliğinden yenilenmesini engeller
    event.preventDefault(); // Sayfanın yenilenmesini  engeller

    // orm alanlarındaki bilgileri okumaya başlar.
    let tur = document.getElementById("yardimTuru").value;    // getElementById: id değeri yardimTuru olan html elemanını bulur ve value seçilen türü alır
    let mahalle = document.getElementById("mahalle").value;// mahalle alanına yazılan bilgiyi alır
    let zaman = document.getElementById("zaman").value;// kullanıcının uygun zaman alanına yazdığı bilgiyi alır
    
    let aciklama = document.getElementById("aciklama").value;// kısa açıklama alanındaki metni alır

    // alınan bu değerlerle yeni bir talep nesnesi oluşturuyorum
    let yeniTalep = {    // yeniTalep adlı javaScript nesnesini oluşturur.

        // Math.random: talebi diğer kayıtlardan ayırmak için rastgele bir kimlik üretir
        id: Math.random(), // talebi silerken tanıyabilmek için rastgele bir sayı atıyorum
        tur: tur,
        mahalle: mahalle,
        zaman: zaman,
        aciklama: aciklama,
        durum: "Bekliyor" // İlk kayıt olduğu için durumu otomatik olarak "Bekliyor" yapıyoruz
    };

    // tarayıcı hafızasında daha önce kaydedilmiş talepleri okumaya başlar.
    // tarayıcı hafızasındaki (localStorage) eski talepleri alıyorum
    let kayitlar = localStorage.getItem("talepler");    // localStorage.getItem: talepler anahtarıyla saklanan veriyi alır.

    let liste = []; // Talepleri tutacağımız boş bir dizi (array)

    // Daha önce kayıt yapılmışsa kontrol eder,eğer önceden kayıtlı talep varsa onu listeye çeviriyorum
    if (kayitlar != null) {    // kayıt bulunması durumunda koşul çalışır

        liste = JSON.parse(kayitlar); // JSON.parse kayıtlı metni tekrar javascript dizisine dönüştürür

    }

    // yeni oluşturulan talebi mevcut talepler dizisinin sonuna ekler
    liste.push(yeniTalep);    // yeni oluşturduğumuz talebi listeye ekliyorum


    // Güncel listeyi tekrar tarayıcı hafızasına kaydediyorum
    // JSON.stringify veriyi metne dönüştürür setItem localstoragea yazar.
    localStorage.setItem("talepler", JSON.stringify(liste));

    alert("Talebiniz başarıyla kaydedildi!");
        // Kullanıcıya kaydın başarılı olduğunu bildiren uyarıyı gösterir

    // Form alanlarını temizleyerek yeni girişe hazırlar
    document.getElementById("yardimFormu").reset(); // Formun içini temizler

}

// Yardım talepleri sayfası açıldığında kayıtları ekranda gösterecek fonksiyon
function talepleriGoster() {// talepleriGoster fonksiyonunu tanımlar.

    let listeAlani = document.getElementById("talepListesi");    // id değeri talepListesi olan html alanını bulur.


    // talep listesinin bulunup bulunmadığını kontrol eder. Eğer sayfada talepListesi adında bir yer yoksa fonksiyonu durdur 
    
    if (listeAlani == null) {    // html alanı bulunamazsa koşul çalışır

        
        return;// fonksiyonu sonlandırır
    }

    let kayitlar = localStorage.getItem("talepler");    // tarayıcı hafızasındaki kayıtlı talepleri alır.

    let liste = [];    // Talepleri tutmak için boş bir dizi oluşturur


    if (kayitlar != null) {    // Kayıtlı veri olup olmadığını kontrol eder

        liste = JSON.parse(kayitlar);        // Kayıt varsa koşul çalışır

    // kayıtlı metni javascript dizisine dönüştürür
    }

    // liste boşsa ekrana bilgi mesajı yazdırıyorum
    if (liste.length == 0) {    // length dizinin eleman sayısını verir; sıfır olması listenin boş olduğunu gösterir.
        listeAlani.innerHTML = "<p>Henüz kayıtlı bir yardım talebi bulunmuyor.</p>"; // html alanının içine bilgi paragrafı yerleştirir.
        return;
    }

    // Ekranda gösterilecek html kodlarını biriktirmek için boş metin oluşturur
    let htmlMetni = ""; // Ekrana yazdıracağımız html kodlarını toplayacağımız değişken
    // Kaç talebin gösterildiğini takip eden sayaç değişkenidir
    let gosterilenTalepSayisi = 0; // Ekranda görünen talep sayısını saymak için

    // tüm talepleri sırayla kontrol etmek için for döngüsü kullanıyoruz
    for (let i = 0; i < liste.length; i++) {    // Döngü her çalıştığında listedeki sıradaki talep seçilir.

        let talep = liste[i];        // seçilen talep bilgilerini talep değişkeninde tutar


        // sadece durumu "Tamamlandı" değilse ekrana yazdırıyoruz 
        if (talep.durum != "Tamamlandı") {        // durumu Tamamlandı olmayan talepler için koşul çalışır.

            gosterilenTalepSayisi++;            // gösterilecek talep sayısını bir artırır

            
            // document.writeln() mantığıyla html metinlerini birleştiriyoruz (+)
            htmlMetni = htmlMetni + "<table border='1' width='100%' cellpadding='10' bgcolor='white'><tr><td>";
             // Talep kartı için tablo, satır ve hücre HTML etiketlerini metne ekler.

            htmlMetni = htmlMetni + "<h2>Durum: " + talep.durum + "</h2>";
             // talebin mevcut durumunu başlık olarak ekler

            htmlMetni = htmlMetni + "<h3>Yardım Türü: " + talep.tur + "</h3>";
             // yardım türünü alt başlık olarak ekler

            htmlMetni = htmlMetni + "<p><b>Mahalle:</b> " + talep.mahalle + " | <b>Zaman:</b> " + talep.zaman + "</p>";
            // mahalle ve uygun zaman bilgilerini ekrana yazılacak metne ekler

            htmlMetni = htmlMetni + "<p><b>Açıklama:</b> " + talep.aciklama + "</p>";
            // talebin kısa açıklamasını ekler




            // talebin durumuna göre farklı butonlar ekliyorum
            if (talep.durum == "Bekliyor") {   // talep henüz bekliyorsa bu koşul çalışır

                htmlMetni = htmlMetni + "<button onclick='durumuDegistir(" + talep.id + ", \"Yardımınızı Bekliyor\")'>Destek Ol</button>";
            }                // Destek Ol düğmesini oluşturur ve tıklanınca talebin durumunu değiştirir

            else if (talep.durum == "Yardımınızı Bekliyor") {            // Talep için gönüllü destek verilmişse bu koşul çalışır

                htmlMetni = htmlMetni + "<button onclick='durumuDegistir(" + talep.id + ", \"Tamamlandı\")'>Tamamlandı Olarak İşaretle</button>";
            }                // Tamamlandı Olarak İşaretle düğmesini oluşturur ve tıklanınca talebi tamamlar


            htmlMetni = htmlMetni + "</td></tr></table><br>";// talep kartının html etiketlerini kapatır ve altına boşluk ekler
        }
    }
    if (gosterilenTalepSayisi == 0) {    //eğer gösterilecek talep kalmadıysa bu bölüm çalışacak

        listeAlani.innerHTML = "<p>Henüz kayıtlı bir yardım talebi bulunmuyor.</p>";        // kullanıcıya gösterilecek açık talep olmadığını bildirir

    
    } else {   // en az bir talep varsa alternatif bölüme geçer
        // oluşturulan html metnini talepListesi alanına yerleştirir
        listeAlani.innerHTML = htmlMetni; // topladığımız html kodlarını ekrana basıyoruz
    }
}

// Talep kartındaki düğmelere tıklandığında talep durumunu değiştiren fonksiyondur
function durumuDegistir(talepId, yeniDurum) {// talepId hangi talebin, yeniDurum ise hangi yeni durumun uygulanacağını belirtir

    let kayitlar = localStorage.getItem("talepler");    // Tarayıcı hafızasında saklanan talep listesini alır.
    let liste = JSON.parse(kayitlar);    // Kayıtlı metni JavaScript dizisine dönüştürür.


    // Hangi talebe tıklandığını bulmak için for döngüsü ile listeyi geziyoruz
    for (let i = 0; i < liste.length; i++) {    // dizi elemanlarını sırayla dolaşır

        // listedeki talebin kimliğini, düğmeden gelen kimlikle karşılaştırır
        if (liste[i].id == talepId) {  // tıklanan butonun id'si ile listedeki id eşleşirse kimlikler eşleşirse doğru talep bulunmuş demektir


            if (yeniDurum == "Tamamlandı") {            // yeni durum Tamamlandı ise talebi listeden kaldırma işlemi yapılır

                // eğer buton Tamamlandı butonuysa, splice komutu ile o talebi diziden siliyorum
                liste.splice(i, 1);                // i konumundaki talep kaydını diziden siler
                 // splice diziden eleman siler; burada tamamlanan talep kaldırılır


            } else {            // Talep tamamlanmadıysa alternatif işlem uygulanır

                // talebin durum bilgisini yeniDurum değeriyle günceller
                liste[i].durum = yeniDurum;                // değilse sadece durumunu "Yardımınızı Bekliyor" olarak güncelliyoruz

            }
            // doğru talep üzerinde işlem yapıldıktan sonra döngüyü durdurur
            break; // işlem bitince döngüyü boşuna yormamak için durduruyoruz
        }
    }

    // güncellenen veya silinen talepleri tekrar tarayıcı hafızasına kaydeder
    localStorage.setItem("talepler", JSON.stringify(liste));    // localStorage.setItem güncel diziyi kalıcı tarayıcı kaydına yazar


    // Talep tamamlandıysa kullanıcıya bilgi mesajı gösterilecek bölümdür.
    if (yeniDurum == "Tamamlandı") {    // yeni durumun Tamamlandı olup olmadığını kontrol eder.

        alert("Talep başarıyla tamamlandı ve listeden silindi.");
    }        // Talebin tamamlandığını ve listeden silindiğini bildiren uyarıyı gösterir

    window.location.reload();     // Sayfayı yenileyerek güncel talep listesinin ekranda görünmesini sağlar

}
