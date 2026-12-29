{
  const topics = [
    ['Современные стандарты в профессиональном образовании. Опыт США г. Нью-Йорк', '21–27 октября 2023'],
    ['Современные подходы в архитектуре и строительстве. Опыт Северного Кипра и Турции', '16–22 декабря 2023'],
    ['Менеджмент в техническом и профессиональном образовании на примере ОАЭ, г. Дубай', '5–11 февраля 2024'],
    ['Korea Beauty Workshop: пластическая хирургия и косметология, Южная Корея, г. Сеул', '3–9 марта 2024'],
    ['London Education Bett Show and Training Course', '19–26 января 2025'],
    ['Advancing Inclusive Education in Technical and Vocational Education and Training (TVET) Institutions: International Experience and Innovative Management Solutions', '14–16 июля 2026']
  ];
  const certs = [
    [45, 'abdeldinov-samat', 'Abdeldinov Samat', 'IS0001', 0, 1],
    [3, 'akhmetov-bekturgan', 'Akhmetov Bekturgan', 'IS0003', 0, 1],
    [4, 'alikulova-aliya', 'Alikulova Aliya', 'IS0004', 0, 1],
    [5, 'baidulatova-venera', 'Baidulatova Venera', 'IS0005', 0, 1],
    [6, 'bissekenova-roza', 'Bissekenova Roza', 'IS0006', 0, 1],
    [7, 'ibrayev-nartay', 'Ibrayev Nartay', 'IS0007', 0, 1],
    [8, 'iztayeva-gulissiana', 'Iztayeva Gulissiana', 'IS0008', 0, 1],
    [9, 'kanatova-almagul', 'Kanatova Almagul', 'IS0009', 0, 1],
    [10, 'kiyalbekova-nurzhanat', 'Kiyalbekova Nurzhanat', 'IS0010', 0, 1],
    [11, 'kubaeva-laura', 'Kubaeva Laura', 'IS0011', 0, 1],
    [12, 'kulbalayeva-akzhan', 'Kulbalayeva Akzhan', 'IS0012', 0, 1],
    [13, 'kunchayeva-galiya', 'Kunchayeva Galiya', 'IS0013', 0, 1],
    [14, 'kyrykbay-aigerim', 'Kyrykbay Aigerim', 'IS0014', 0, 1],
    [15, 'magavina-azykyya', 'Magavina Azykyya', 'IS0015', 0, 1],
    [16, 'mamyrbaev-galymzhan', 'Mamyrbaev Galymzhan', 'IS0016', 0, 1],
    [17, 'moldina-meruyert', 'Moldina Meruyert', 'IS0017', 0, 1],
    [18, 'muldasheva-bagdashzhan', 'Muldasheva Bagdashzhan', 'IS0018', 0, 1],
    [19, 'mussayeva-aliya', 'Mussayeva Aliya', 'IS0019', 0, 1],
    [20, 'nassigollakyzy-salikha', 'Nassigollakyzy Salikha', 'IS0020', 0, 1],
    [21, 'nurzhan-nurly', 'Nurzhan Nurly', 'IS0021', 0, 1],
    [22, 'sarybekova-zhamilya', 'Sarybekova Zhamilya', 'IS0022', 0, 1],
    [23, 'seitkaliyeva-sairan', 'Seitkaliyeva Sairan', 'IS0023', 0, 1],
    [24, 'sherkeshbayeva-bagit', 'Sherkeshbayeva Bagit', 'IS0024', 0, 1],
    [25, 'smanov-galym', 'Smanov Galym', 'IS0025', 0, 1],
    [26, 'toktoraliyeva-assyl', 'Toktoraliyeva Assyl', 'IS0026', 0, 1],
    [27, 'yeslyamova-aknur', 'Yeslyamova Aknur', 'IS0027', 0, 1],
    [28, 'zhaniyazova-zharkyn', 'Zhaniyazova Zharkyn', 'IS0028', 0, 1],
    [29, 'aigerim-abzal', 'Aigerim Abzal', 'IS0029', 1, 1],
    [30, 'aidos-aitbayev', 'Aidos Aitbayev', 'IS0030', 1, 1],
    [31, 'rustem-kokushov', 'Rustem Kokushov', 'IS0031', 1, 1],
    [32, 'janat-ordabayev', 'Janat Ordabayev', 'IS0032', 1, 1],
    [33, 'arman-tulegenov', 'Arman Tulegenov', 'IS0033', 1, 1],
    [34, 'maral-birzhanov', 'Maral Birzhanov', 'IS0034', 1, 1],
    [35, 'yeldos-zhalmagambetov', 'Yeldos Zhalmagambetov', 'IS0035', 1, 1],
    [36, 'zhamiga-nygmet', 'Zhamiga Nygmet', 'IS0036', 1, 1],
    [37, 'raya-kuletova', 'Raya Kuletova', 'IS0037', 1, 1],
    [38, 'aigerim-mukhambetrakhymkyzy', 'Aigerim Mukhambetrakhymkyzy', 'IS0038', 1, 1],
    [39, 'ayaulym-bolatova', 'Ayaulym Bolatova', 'IS0039', 1, 1],
    [40, 'gulsim-kerimkulova', 'Gulsim Kerimkulova', 'IS0040', 1, 1],
    [41, 'nurgaly-batyrbekov', 'Nurgaly Batyrbekov', 'IS0041', 1, 1],
    [46, 'abdigulov-sattar', 'Abdigulov Sattar', 'IS0042', 2, 1],
    [47, 'shuldais-pavel', 'Shuldais Pavel', 'IS0043', 2, 1],
    [48, 'dairova-roza', 'Dairova Roza', 'IS0044', 2, 1],
    [49, 'duldul-ruslan', 'Duldul Ruslan', 'IS0045', 2, 1],
    [50, 'karifov-arman', 'Karifov Arman', 'IS0046', 2, 1],
    [51, 'kuchma-nikita', 'Kuchma Nikita', 'IS0047', 2, 1],
    [52, 'nakysh-farida', 'Nakysh Farida', 'IS0048', 2, 1],
    [53, 'nugerbekov-iliyas', 'Nugerbekov Iliyas', 'IS0049', 2, 1],
    [54, 'radetski-oleg', 'Raketskiy Oleg', 'IS0050', 2, 1],
    [55, 'ryskaliyev-bolat', 'Ryskaliyev Bolat', 'IS0051', 2, 1],
    [56, 'tulesova-dana', 'Tulesova Dana', 'IS0052', 2, 1],
    [57, 'sembina-maira', 'Sembina Maira', 'IS0053', 2, 1],
    [58, 'serikkyzy-alina', 'Serikkyzy Alina', 'IS0054', 2, 1],
    [59, 'sharafutdinov-farigat', 'Sharafutdinov Farigat', 'IS0055', 2, 1],
    [60, 'tursunov-beknur', 'Tursunov Beknur', 'IS0056', 2, 1],
    [61, 'alimova-altynay', 'Alimova Altynay', 'IS0057', 3, 1],
    [62, 'alimova-ulmeken', 'Alimova Ulmeken', 'IS0058', 3, 1],
    [63, 'amangeldi-dilyara', 'Amangeldi Dilyara', 'IS0059', 3, 1],
    [64, 'atinova-rizangul', 'Atinova Rizangul', 'IS0060', 3, 1],
    [65, 'balmasheva-elmira', 'Balmasheva Elmira', 'IS0061', 3, 1],
    [66, 'davletov-zhamsat', 'Davletov Zhamsat', 'IS0062', 3, 1],
    [67, 'kurbambayeva-aina', 'Kurbanbayeva Aina', 'IS0063', 3, 1],
    [68, 'sariyeva-sandugash', 'Sariyeva Sandugash', 'IS0064', 3, 1],
    [69, 'satybaldiyeva-gulsim', 'Satybaldiyeva Gulsim', 'IS0065', 3, 1],
    [70, 'seitzhapparova-ainur', 'Seitzhapparova Ainur', 'IS0066', 3, 1],
    [71, 'sitdikova-alexandra', 'Sitdikova Alexandra', 'IS0067', 3, 1],
    [72, 'vandulken-pieter', 'Vandulken Pieter', 'IS0068', 3, 1],
    [73, 'yergalym-zhupar', 'Yergalym Zhupar', 'IS0069', 3, 1],
    [74, 'gapeyev-vasiliy', 'Gapeyev Vasiliy', 'IS0070', 4, 0],
    [75, 'karifov-arman', 'Karifov Arman', 'IS0071', 4, 0],
    [76, 'kozhakhmetova-dana', 'Kozhakhmetova Dana', 'IS0072', 4, 0],
    [77, 'zhumagali-ainagul', 'Zhumagali Ainagul', 'IS0073', 4, 0],
    [78, 'zhamurova-altynshash', 'Zhamurova Altynshash', 'IS0074', 4, 0],
    [79, 'karimova-almagul', 'Karimova Almagul', 'IS0075', 4, 0],
    [80, 'mangybayeva-gulzira', 'Mangybayeva Gulzira', 'IS0076', 4, 0],
    [81, 'kabdullina-ainat', 'Kabdullina Ainat', 'IS0077', 4, 0],
    [82, 'kemelkhanov-bekarys', 'Kemelkhanov Bekarys', 'IS0078', 4, 0],
    [83, 'tuleuova-aigul', 'Tuleuova Aigul', 'IS0079', 4, 0],
    [84, 'zhanbossynova-tursun', 'Zhanbossynova Tursun', 'IS0080', 4, 0],
    [85, 'zhazykbayeva-ainur', 'Zhazykbayeva Ainur', 'IS0081', 4, 0],
    [86, 'tugerova-galiya', 'Tugerova Galiya', 'IS0082', 4, 0],
    [87, 'kussaiynova-lazzat', 'Kussaiynova Lazzat', 'IS0083', 4, 0],
    [88, 'bekova-kuralay', 'Bekova Kuralay', 'IS0084', 4, 0],
    [89, 'jaizhanov-murat', 'Jaizhanov Murat', 'IS0085', 4, 0],
    [90, 'tuiebayev-shokan', 'Tuiebayev Shokan', 'IS0086', 4, 0],
    [91, 'salamatova-zhuldyz', 'Salamatova Zhuldyz', 'IS0087', 4, 0],
    [92, 'kartakov-askhat', 'KARTAKOV ASKHAT', '20260032', 5, 0],
    [93, 'orshubekov-nurbek', 'ORSHUBEKOV NURBEK', '20260033', 5, 0],
    [94, 'sharipov-turarbek', 'SHARIPOV TURARBEK', '20260034', 5, 0]
  ];

  const SITE = 'https://cieiedu.com/certificate';
  const el = (tag, props = {}, ...kids) => { const e = Object.assign(document.createElement(tag), props); e.append(...kids); return e; };
  const get = id => document.getElementById(id), params = new URLSearchParams(location.search);
  const page = no => `certificate.html?n=${encodeURIComponent(no)}`;
  const byNo = no => certs.find(c => c[3].toLowerCase() === no.replace(/\s+/g, '').toLowerCase());
  const empty = text => el('span', { className: 'nopic' }, el('img', { src: 'img/logo-mark.png', alt: '' }), el('span', { textContent: text }));

  if (get('certs')) {
    const old = byNo(decodeURIComponent(location.hash.slice(1)));
    if (old) location.replace(page(old[3]));

    const STEP = 24, query = get('q'), clear = get('clear'), list = get('certs'), count = get('count'), more = get('more');
    const word = n => n % 10 === 1 && n % 100 !== 11 ? 'сертификат' : n % 10 > 1 && n % 10 < 5 && (n % 100 < 12 || n % 100 > 14) ? 'сертификата' : 'сертификатов';
    const picture = ([, , , no, , file]) => file
      ? el('img', { src: `img/cert/${no}.jpg`, alt: `Сертификат ${no}`, loading: 'lazy', width: 600, height: 424 })
      : empty('Изображение не загружено');
    let shown = STEP, found = certs;
    const remember = () => {
      const u = new URL(location);
      if (query.value.trim()) u.searchParams.set('q', query.value.trim()); else u.searchParams.delete('q');
      history.replaceState({ shown }, '', u);
    };
    const draw = () => {
      list.replaceChildren(...found.slice(0, shown).map(c =>
        el('a', { className: 'card cert-card', href: page(c[3]) }, picture(c), el('div', {}, el('h3', { textContent: c[2] }), el('p', { textContent: c[3] })))));
      count.textContent = found.length ? `${found.length} ${word(found.length)}` : 'Ничего не найдено. Проверьте номер или напишите фамилию латиницей, как в сертификате.';
      more.hidden = found.length <= shown;
      clear.hidden = !query.value;
    };
    const search = n => {
      const words = query.value.toLowerCase().split(/\s+/).filter(Boolean);
      found = certs.filter(c => { const s = `${c[2]} ${c[3]}`.toLowerCase(); return words.every(w => s.includes(w)); });
      shown = n;
      draw();
    };
    query.addEventListener('input', () => { search(STEP); remember(); });
    clear.addEventListener('click', () => { query.value = ''; search(STEP); remember(); query.focus(); });
    more.addEventListener('click', () => { shown += STEP; draw(); remember(); });
    query.value = params.get('q') || '';
    search(history.state?.shown || STEP);
  }

  if (get('found')) {
    const asked = (params.get('n') || '').trim(), c = byNo(asked);
    if (c) {
      const [id, slug, name, no, topic, file] = c;
      document.title = `Сертификат ${no}`;
      get('c-no').textContent = get('c-no2').textContent = no;
      get('c-name').textContent = name;
      get('c-topic').textContent = topics[topic][0];
      get('c-date').textContent = topics[topic][1];
      const pdf = `files/cert/${no}.pdf`;
      if (file) { get('c-pdf').href = pdf; get('c-pdf').hidden = false; }
      get('c-pic').append(file
        ? el('a', { href: pdf, target: '_blank' }, el('img', { src: `img/cert/big/${no}.jpg`, alt: `Сертификат ${no}`, width: 1200, height: 848 }))
        : empty('Изображение сертификата не загружено'));
      get('found').hidden = false;
      const canvas = el('canvas');
      new QrCodeWithLogo({ canvas, content: `${SITE}/${slug}/${id}`, width: 450, logo: false }).toCanvas().then(() => {
        get('qr').src = get('qr-save').href = canvas.toDataURL('image/png');
        get('qr-save').download = `QR-${no}.png`;
      });
    } else {
      if (asked) { get('asked-no').textContent = asked; get('asked').hidden = false; } else get('lost-h').textContent = 'Введите номер сертификата';
      get('lost').hidden = false;
    }
    get('lookup').addEventListener('submit', e => {
      e.preventDefault();
      const v = get('n').value.trim(), hit = byNo(v);
      if (!v) get('n').focus(); else location.href = hit ? page(hit[3]) : `certificates.html?q=${encodeURIComponent(v)}`;
    });
  }
}
