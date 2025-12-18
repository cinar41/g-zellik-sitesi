function onerileriGoster() {
    let secim = document.getElementById("skinType").value;
    let sonuc = document.getElementById("sonuc");

    if (secim === "yagli") {
        sonuc.innerHTML = `
        <h3>Yağlı Cilt</h3>
        <p>✔️ Jel temizleyiciler</p>
        <p>✔️ Su bazlı nemlendiriciler</p>
        <p>❌ Ağır yağlı ürünlerden kaçının</p>
        `;
    }

    else if (secim === "kuru") {
        sonuc.innerHTML = `
        <h3>Kuru Cilt</h3>
        <p>✔️ Yoğun nemlendiriciler</p>
        <p>✔️ Hyaluronik asit</p>
        <p>❌ Alkol içeren ürünlerden kaçının</p>
        `;
    }

    else if (secim === "karma") {
        sonuc.innerHTML = `
        <h3>Karma Cilt</h3>
        <p>✔️ Bölgesel bakım</p>
        <p>✔️ Hafif nemlendiriciler</p>
        <p>❌ Tüm yüz için tek ürün kullanmayın</p>
        `;
    }

    else if (secim === "hassas") {
        sonuc.innerHTML = `
        <h3>Hassas Cilt</h3>
        <p>✔️ Parfümsüz ürünler</p>
        <p>✔️ Yatıştırıcı içerikler</p>
        <p>❌ Sert peelinglerden kaçının</p>
        `;
    }

    else {
        sonuc.innerHTML = "Lütfen bir cilt tipi seçiniz.";
    }
}
