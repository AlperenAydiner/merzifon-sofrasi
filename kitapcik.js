const yoreMutfagi = 'https://amasya.ktb.gov.tr/TR-59566/yore-mutfagi.html';
const yemekler = [
  {
    kategori: 'ana', etiket: 'Ana yemek', yore: 'Merzifon',
    ad: 'Merzifon Keşkeği',
    ozet: 'Buğday, et ve nohut çömlekte ağır ağır pişer. Merzifon usulünde malzemeler servis öncesinde dövülerek bütünleşir.',
    malzeme: 'Dövme buğday, koyun eti, nohut, çemen, kuyruk yağı, ilik, su ve tuz.',
    hazirlik: 'Buğdayı ve nohudu hazırlayın. Et ve diğer malzemelerle birlikte kapaklı çömlekte iyice yumuşayana kadar pişirin. Kemik parçalarını ayırdıktan sonra buğday ve eti ezerek koyu, bütünleşmiş bir kıvam elde edin.',
    servis: 'Sıcak servis edin. Çemenin ve buğdayın lezzetini öne çıkarmak için ilk tadımı sade yapın.',
    alerjen: 'Buğday (gluten).', kaynak: 'https://amasya.ktb.gov.tr/TR-59567/keskek.html',
    gorsel: 'Üzerinde kırmızı biberli yağ bulunan keşkek'
  },
  {
    kategori: 'corba', etiket: 'Çorba', yore: 'Amasya yöresi',
    ad: 'Toyga Çorbası',
    ozet: 'Yoğurt, yarma ve nohutla hazırlanan bu doyurucu çorba, nanenin ferah kokusuyla tamamlanır.',
    malzeme: 'Yoğurt, yarma buğday, nohut, un, yumurta, tereyağı, kuru nane ve tuz.',
    hazirlik: 'Yarma ve nohudu yumuşayana kadar pişirin. Yoğurt, un ve yumurtayı çırpın. Terbiyeyi sıcak pişirme suyuyla ılıtıp tencereye karıştırarak ekleyin ve pişirin.',
    servis: 'Kaselere sıcak paylaştırın. Tereyağında kısa süre çevrilmiş kuru naneyi üzerine gezdirin.',
    alerjen: 'Süt, buğday (gluten), yumurta.', kaynak: yoreMutfagi,
    gorsel: 'Naneli yoğurt çorbası, nohut ve yarma'
  },
  {
    kategori: 'ana', etiket: 'Ana yemek', yore: 'Amasya yöresi',
    ad: 'Bakla Dolması',
    ozet: 'Asma yaprağına sarılan baklalı iç harcı, yörenin tarifinde kaburgayla birlikte sunulur.',
    malzeme: 'Asma yaprağı, kuru iç bakla, yarma, soğan, salça, kaburga ve baharat.',
    hazirlik: 'Kuru iç baklayı ıslatıp yarma ve soğanla birleştirin. Harcı yapraklara paylaştırıp sarın. Tencereye yerleştirin ve iç harç yumuşayana kadar pişirin.',
    servis: 'Dolmaları sıcak tabağa alın. Pişmiş kaburgayı yöresel sunuma uygun olarak dolmaların üzerinde servis edin.',
    alerjen: 'Yarma buğdaydan hazırlanırsa gluten içerir.', kaynak: 'https://amasya.ktb.gov.tr/TR-59569/bakla-dolmasi.html',
    gorsel: 'İçinde bakla ve yarma görünen asma yaprağı dolması'
  },
  {
    kategori: 'hamur', etiket: 'Hamur işi', yore: 'Amasya yöresi',
    ad: 'Amasya Çöreği',
    ozet: 'Ceviz ve haşhaşın hamur katlarına yayıldığı kokulu bir fırın lezzeti.',
    malzeme: 'Un, su, maya, tuz, ceviz, haşhaş ezmesi ve sıvı yağ.',
    hazirlik: 'Mayalı hamuru dinlendirin. Açılan hamura yağla inceltilmiş haşhaş ezmesi sürün, ceviz serpin. Rulo yapıp şekillendirin ve fırında kızarana kadar pişirin.',
    servis: 'Çöreği ilk sıcağı çıktıktan sonra dilimleyin. Katlar görünecek biçimde, çayın yanında sunun.',
    alerjen: 'Buğday (gluten), ceviz.', kaynak: 'https://amasya.ktb.gov.tr/TR-59570/amasya-coregi.html',
    gorsel: 'Kızarmış sarmal çörekler'
  },
  {
    kategori: 'tatli', etiket: 'Tatlı', yore: 'Amasya yöresi',
    ad: 'Elma Tatlısı',
    ozet: 'Amasya’nın kokulu misket elmasıyla da hazırlanabilen meyveli bir tatlı.',
    malzeme: 'Elma, şeker, su, limon suyu, tarçın ve ceviz.',
    hazirlik: 'Elmaların çekirdeklerini çıkarın. Şekerli suda kısık ateşte biçimlerini koruyarak yumuşayana dek pişirin. Soğuduktan sonra cevizle tamamlayın.',
    servis: 'Soğuk sunun. Biraz pişirme şurubuyla tabağı tamamlayıp ceviz kullanıldığını belirtin.',
    alerjen: 'Ceviz.', kaynak: yoreMutfagi,
    gorsel: 'Tarçın ve cevizle servis edilmiş elma tatlısı'
  },
  {
    kategori: 'tatli', etiket: 'Tatlı', yore: 'Amasya yöresi',
    ad: 'Hasuda (Peluza)',
    ozet: 'Nişastayla kıvam alan, yörenin peluza adıyla da bilinen kaşık tatlısı.',
    malzeme: 'Nişasta, su ve şeker. Servis için isteğe bağlı ceviz.',
    hazirlik: 'Nişastayı soğuk suyla pürüzsüz olana kadar açın. Şekeri ekleyip ocakta sürekli karıştırın. Koyulaşınca porsiyon kaselerine bölün.',
    servis: 'Dinlendirerek sunun. Cevizli servis yapıyorsanız servis kartında belirtin.',
    alerjen: 'Ceviz eklenirse ceviz içerir. Nişastanın etiketini kontrol edin.', kaynak: yoreMutfagi,
    gorsel: 'Çanaklarda cevizli amber renkli hasuda'
  }
];

const liste = document.getElementById('yemekler');
const pencere = document.getElementById('tarif');
const icerik = document.getElementById('tarif-icerik');
const filtreler = [...document.querySelectorAll('[data-filter]')];

function ayrinti(yemek) {
  return `<dl class="recipe-notes">
    <div><dt>Başlıca malzemeler</dt><dd>${yemek.malzeme}</dd></div>
    <div><dt>Hazırlama özeti</dt><dd>${yemek.hazirlik}</dd></div>
    <div><dt>Servis önerisi</dt><dd>${yemek.servis}</dd></div>
    <div><dt>Alerjen bilgisi</dt><dd>${yemek.alerjen}</dd></div>
  </dl><a class="text-link" href="${yemek.kaynak}">Yöresel mutfak kaynağı</a>`;
}

const kategoriSirasi = ['corba', 'ana', 'hamur', 'tatli'];
const menu = yemekler.map((yemek, i) => ({ yemek, i })).sort(
  (a, b) => kategoriSirasi.indexOf(a.yemek.kategori) - kategoriSirasi.indexOf(b.yemek.kategori)
);

liste.innerHTML = menu.map(({ yemek, i }) => `
  <article class="dish" data-category="${yemek.kategori}">
    <img class="dish-image" src="assets/yemek-${i}.webp" width="502" height="502" alt="${yemek.gorsel}">
    <div class="dish-copy">
      <p class="dish-meta"><span>${yemek.etiket}</span> ${yemek.yore}</p>
      <h3>${yemek.ad}</h3>
      <p>${yemek.ozet}</p>
      <button class="detail-button" type="button" data-recipe="${i}" aria-label="${yemek.ad} ayrıntılarını incele">Yemek ayrıntıları <span aria-hidden="true">+</span></button>
      <div class="print-details">${ayrinti(yemek)}</div>
    </div>
  </article>
`).join('');

for (const dugme of filtreler) {
  dugme.addEventListener('click', () => {
    for (const filtre of filtreler) filtre.setAttribute('aria-pressed', String(filtre === dugme));
    let adet = 0;
    for (const kart of liste.children) {
      kart.hidden = dugme.dataset.filter !== 'all' && kart.dataset.category !== dugme.dataset.filter;
      adet += Number(!kart.hidden);
    }
    document.getElementById('sonuc').textContent = `${adet} yemek gösteriliyor.`;
  });
}

liste.addEventListener('click', (event) => {
  const dugme = event.target.closest('[data-recipe]');
  if (!dugme) return;
  const i = Number(dugme.dataset.recipe);
  const yemek = yemekler[i];
  icerik.innerHTML = `<img class="recipe-photo" src="assets/yemek-${i}.webp" alt="${yemek.gorsel}">
    <div class="recipe-copy"><p class="kicker"><span></span> ${yemek.yore} · ${yemek.etiket}</p>
    <h2 id="tarif-baslik">${yemek.ad}</h2><p>${yemek.ozet}</p>${ayrinti(yemek)}</div>`;
  pencere.showModal();
});

document.querySelector('[data-print]').addEventListener('click', () => window.print());
