function butonUzerinde() {
    let fareDiv = document.getElementById("fareBilgi");
    if (fareDiv != null) {
        fareDiv.textContent = "Talebi göndermek için tıklayabilirsiniz.";
        fareDiv.style.color = "green";
    }
}

function butonAyrildi() {
    let fareDiv = document.getElementById("fareBilgi");
    if (fareDiv != null) {
        fareDiv.textContent = "";
    }
}

// Yardım formundaki Talebi Gönder düğmesine basıldığında çalışacak fonksiyondur
function talepKaydet(event) {
    // preventDefault form gönderildiğinde sayfanın kendiliğinden yenilenmesini engeller
    event.preventDefault();

    // form alanlarındaki bilgileri okumaya başlar; trim() baştaki ve sondaki boşlukları siler
    let tur = document.getElementById("yardimTuru").value;
    // getElementById ile sayfadaki form elemanına JavaScript ile ulaşıyorum.
    let mahalle = document.getElementById("mahalle").value.trim();
    // trim() kullanıcının yazdığı metnin başındaki ve sonundaki boşlukları siler.
    let zaman = document.getElementById("zaman").value.trim();
    let telefon = document.getElementById("telefonGiris").value.trim();
    let aciklama = document.getElementById("aciklama").value.trim();
    let sonucDiv = document.getElementById("sonuc");

    // 11 haneli rakam kontrolü için RegExp deseni (regex.html ve yapısıyla)
    let telefonDeseni = /^\d{11}$/;

    // .length uzunluk kontrolü
    if (mahalle.length < 3) {
    // length ile mahalle adının en az 3 karakter olup olmadığını kontrol ediyorum.
        sonucDiv.textContent = "Mahalle adı en az 3 karakter olmalıdır.";
        // Hatalı girişte kullanıcıya textContent ile açık bir hata mesajı gösteriyorum.
        sonucDiv.style.color = "red";
        return;
    }

    // Telefon numarasının 11 haneli rakam olup olmadığını test() ile kontrol eder
    if (!telefonDeseni.test(telefon)) {
        sonucDiv.textContent = "Telefon numarası 11 haneli rakamlardan oluşmalıdır.";
        sonucDiv.style.color = "red";
        return;
    }

    if (aciklama.length < 8) {
        sonucDiv.textContent = "Kısa açıklama en az 8 karakter olmalıdır.";
        sonucDiv.style.color = "red";
        return;
    }

    // alınan bu değerlerle yeni bir talep nesnesi oluşturuyorum
    let yeniTalep = {
        id: Math.random(),
        tur: tur,
        mahalle: mahalle,
        zaman: zaman,
        telefon: telefon,
        aciklama: aciklama,
        durum: "Bekliyor"
    };

    // tarayıcı hafızasındaki (localStorage) eski talepleri alıyorum
    let kayitlar = localStorage.getItem("talepler");
    let liste = [];

    if (kayitlar != null) {
        liste = JSON.parse(kayitlar);
    }

    // yeni oluşturulan talebi mevcut talepler dizisinin sonuna ekler
    liste.push(yeniTalep);

    // Güncel listeyi tekrar tarayıcı hafızasına kaydediyorum
    localStorage.setItem("talepler", JSON.stringify(liste));

    //sonucDiv içine yeşil başarı mesajı yazdırır
    sonucDiv.textContent = "Talebiniz başarıyla kaydedildi. Telefon: " + telefon;
    // Başarılı kayıtta kullanıcıya başarı mesajı gösteriyorum.
    sonucDiv.style.color = "green";

    alert("Talebiniz başarıyla kaydedildi!");

    // Form alanlarını temizleyerek yeni girişe hazırlar
    document.getElementById("yardimFormu").reset();
}

// Yardım talepleri sayfası açıldığında kayıtları ekranda gösterecek fonksiyon
function talepleriGoster() {
    let listeAlani = document.getElementById("talepListesi");

    if (listeAlani == null) {
        return;
    }

    // eski kartları temizler
    listeAlani.textContent = "";
    // textContent ile eski kartları temizleyip listeyi sıfırdan oluşturuyorum.

    let kayitlar = localStorage.getItem("talepler");
    let liste = [];

    if (kayitlar != null) {
        liste = JSON.parse(kayitlar);
    }

    let gosterilenTalepSayisi = 0;

    for (let i = 0; i < liste.length; i++) {
        let talep = liste[i];

        if (talep.durum != "Tamamlandı") {
            gosterilenTalepSayisi++;

            // kartı createElement ile JavaScript'te oluşturuyorum
            let kart = document.createElement("div");
            kart.classList.add("kart");
            // classList.add ile karta "kart" sınıfını ekliyorum.
            kart.style.border = "1px solid black";
            // style ile kartın görünümünü JavaScript'ten değiştiriyorum.
            kart.style.padding = "10px";
            kart.style.marginBottom = "15px";

            let baslik = document.createElement("h2");
            baslik.textContent = "Durum: " + talep.durum;
            // Kullanıcının yazdığı metinleri innerHTML yerine textContent ile ekrana yazıyorum.
            kart.appendChild(baslik);
            // appendChild ile oluşturduğum elemanı karta ekliyorum.

            let tur = document.createElement("h3");
            tur.textContent = "Yardım Türü: " + talep.tur;
            kart.appendChild(tur);

            let yer = document.createElement("p");
            yer.textContent = "Mahalle: " + talep.mahalle + " | Zaman: " + talep.zaman;
            kart.appendChild(yer);

            if (talep.telefon != null) {
                let tel = document.createElement("p");
                tel.textContent = "İletişim (Telefon): " + talep.telefon;
                kart.appendChild(tel);
            }

            let aciklama = document.createElement("p");
            aciklama.textContent = "Açıklama: " + talep.aciklama;
            kart.appendChild(aciklama);

            // butonun id talep numarasını, value ile  yeni durumu yazıyorum
            if (talep.durum == "Bekliyor") {
                let buton = document.createElement("button");
                buton.classList.add("durum-butonu");
                buton.id = talep.id;
                buton.value = "Yardımınızı Bekliyor";
                buton.textContent = "Destek Ol";
                kart.appendChild(buton);
            }
            else if (talep.durum == "Yardımınızı Bekliyor") {
                let buton = document.createElement("button");
                buton.classList.add("durum-butonu");
                buton.id = talep.id;
                buton.value = "Tamamlandı";
                buton.textContent = "Tamamlandı Olarak İşaretle";
                kart.appendChild(buton);
            }

            listeAlani.appendChild(kart);
            // appendChild ile hazır kartı sayfadaki talep listesine ekliyorum.
        }
    }

    if (gosterilenTalepSayisi == 0) {
        let bos = document.createElement("p");
        bos.textContent = "Henüz kayıtlı bir yardım talebi bulunmuyor.";
        listeAlani.appendChild(bos);
    }
}

// Talep kartındaki düğmelere tıklandığında talep durumunu değiştiren fonksiyondur
function durumuDegistir(talepId, yeniDurum) {
    let kayitlar = localStorage.getItem("talepler");
    let liste = JSON.parse(kayitlar);
    let sonucDiv = document.getElementById("sonuc");

    for (let i = 0; i < liste.length; i++) {
        if (liste[i].id == talepId) {
            if (yeniDurum == "Tamamlandı") {
                liste.splice(i, 1);
            } else {
                liste[i].durum = yeniDurum;
            }
            break;
        }
    }

    localStorage.setItem("talepler", JSON.stringify(liste));

    //textContent ve style.fontSize / style.color kullanımı
    if (yeniDurum == "Tamamlandı") {
        if (sonucDiv != null) {
            sonucDiv.textContent = "Talep başarıyla tamamlandı ve listeden silindi.";
            sonucDiv.style.color = "green";
            sonucDiv.style.fontSize = "18px";
        }
        alert("Talep başarıyla tamamlandı ve listeden silindi.");
    } else {
        if (sonucDiv != null) {
            sonucDiv.textContent = "Talep durumu güncellendi: Yardımınızı Bekliyor";
            sonucDiv.style.color = "green";
            sonucDiv.style.fontSize = "18px";
        }
    }

    // Sayfayı yenilemeden güncel talep listesini ekranda gösterir
    talepleriGoster();
}

// Yardım formu sayfası (yardim.html): olayları addEventListener ile bağlıyorum
let form = document.getElementById("yardimFormu");
if (form != null) {
    form.addEventListener("submit", talepKaydet);
    // addEventListener ile form gönderilince talepKaydet fonksiyonu çalışır (preventDefault orada kullanılıyor).

    let gonderButonu = document.getElementById("gonderButonu");
    gonderButonu.addEventListener("mouseover", butonUzerinde);
    // mouseover fare olayı, fare butonun üzerine gelince mesaj gösteriyor
    gonderButonu.addEventListener("mouseout", butonAyrildi);
    // mouseout fare olayı, fare butondan ayrılınca mesajı siler.
}

// Talepler sayfası (talep.html) listeyi göster ve butonları yönet
let talepListesi = document.getElementById("talepListesi");
if (talepListesi != null) {
    talepleriGoster();

    talepListesi.addEventListener("click", function (e) {
    // Event delegation: sonradan eklenen tüm butonlar için kapsayıcıya tek bir dinleyici ekliyorum.
        if (e.target.classList.contains("durum-butonu")) {
        // e.target ile tıklanan elemanın durum butonu olup olmadığını kontrol ediyorum.
            durumuDegistir(e.target.id, e.target.value);
        }
    });
}
