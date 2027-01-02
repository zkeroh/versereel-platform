// VerseReel Production Standalone Bundle
(function() {
  'use strict';

  // Automatic Legacy Cache Purger
  try {
    localStorage.removeItem('versereel_storage');
    localStorage.removeItem('versereel_data');
    localStorage.removeItem('versereel_data_v2');
    localStorage.removeItem('versereel_data_v3');
    if (window.indexedDB) {
      window.indexedDB.deleteDatabase('VerseReelDB');
      window.indexedDB.deleteDatabase('versereel_db');
    }
  } catch (e) {}

  // 1. Data Layer & IndexedDB Store
  const STORAGE_KEY = 'versereel_data_v105';
  const DB_NAME = 'VerseReelDB_v105';
  const DB_VERSION = 1;
  const STORE_NAME = 'app_state';

  // =========================================================================
  // 📚 CATÁLOGO OFICIAL DE CÓMICS DE VERSEREEL
  // ¡PEGA TUS NUEVOS CÓMICS AQUÍ ABAJO DENTRO DE LOS CORCHETES [ ... ]!
  // =========================================================================
  const COMICS_CATALOG = [
    {
      id: "night-with-rangiku",
      title: "NIGHT WITH RANGIKU",
      language: "en",
      type: "comic",
      genre: "Anime",
      author: "Zkero",
      description: "Night With Rangiku is an uncensored 10-page Bleach porn comic and hentai story by Zkero featuring Rangiku Matsumoto and Hanataro Yamada in crisp full-color anime style. Read all 10 HD pages free online on Xzkero.",
      isPaid: false,
      price: 0,
      previewLimit: 999,
      downloadUrl: "assets/night-with-rangiku-bleach-hentai-zkero-01.jpg",
      thumbnail: "assets/night-with-rangiku-bleach-hentai-zkero-01.jpg",
      pages: Array.from({ length: 10 }, (_, i) => `assets/night-with-rangiku-bleach-hentai-zkero-${String(i + 1).padStart(2, '0')}.jpg`),
      views: 1250,
      tags: ["night with rangiku", "rangiku matsumoto porn", "rangiku hentai", "rangiku bleach porn comic", "hanataro bleach", "rangiku x hanataro", "bleach porn comic", "bleach hentai", "big tits", "milf", "anime", "full color", "uncensored", "zkero", "xzkero"],
      createdAt: new Date().toISOString()
    },
    {
      id: "my-best-friends-mom",
      title: "MY BEST FRIEND'S MOM",
      language: "en",
      type: "video",
      genre: "Drama",
      author: "Zkero",
      description: "My Best Friend's Mom — original realistic AI short series by Zkero. Watch Part 1 & Part 2 free in 1080p HD on XZKERO.",
      isPaid: false,
      price: 0,
      thumbnail: "assets/my-best-friends-mom-cover.jpg",
      videoUrl: "assets/my-best-friends-mom-ep1.mp4",
      chapters: [
        {
          part: 1,
          title: "1 . Part 1",
          shortTitle: "Part 1",
          thumbnail: "assets/my-best-friends-mom-ep1-thumb.jpg",
          videoUrl: "assets/my-best-friends-mom-ep1.mp4",
          duration: "0:58",
          date: "Dec 2026",
          views: 1850,
          isNew: false
        },
        {
          part: 2,
          title: "2 . Part 2",
          shortTitle: "Part 2",
          thumbnail: "assets/my-best-friends-mom-ep2-thumb.jpg",
          videoUrl: "assets/my-best-friends-mom-ep2.mp4",
          duration: "1:00",
          date: "New",
          views: 920,
          isNew: false
        },
        {
          part: 3,
          title: "3 . Part 3",
          shortTitle: "Part 3",
          thumbnail: "assets/my-best-friends-mom-ep3-vip.jpg",
          isExclusive: true,
          isBlurred: true,
          date: "Exclusive",
          views: 0,
          isNew: true,
          pages: []
        }
      ],
      views: 1850,
      tags: ["my best friends mom", "my best friend's mom part 1", "my best friend's mom part 2", "my best friend's mom episode 1", "my best friend's mom episode 2", "ai short series", "adult video", "milf video", "xzkero", "patreon zkero"],
      createdAt: new Date().toISOString()
    },
    {
      id: "super-moms-help",
      title: "SUPER MOM'S HELP",
      language: "en",
      type: "comic",
      genre: "Incest",
      author: "Zkero",
      description: "Super Mom's Help uncensored adult sex comic. A super-powered mom steps in to give her son a special helping hand. Read free 18+ adult webtoon on XZKERO.",
      isPaid: false,
      price: 0,
      previewLimit: 999,
      downloadUrl: "assets/super-moms-help-zkero-p1-01.jpg",
      thumbnail: "assets/super-moms-help-zkero-p1-01.jpg",
      chapters: [
        {
          part: 1,
          title: "1 . Part 1",
          shortTitle: "Part 1",
          thumbnail: "assets/super-moms-help-zkero-p1-01.jpg",
          pageCount: 28,
          date: "Nov 2026",
          views: 2110,
          isNew: false,
          pages: [
            'assets/super-moms-help-zkero-p1-01.jpg',
            'assets/super-moms-help-zkero-p1-02.jpg',
            'assets/super-moms-help-zkero-p1-03.jpg',
            'assets/super-moms-help-zkero-p1-04.jpg',
            'assets/super-moms-help-zkero-p1-05.jpg',
            'assets/super-moms-help-zkero-p1-06.jpg',
            'assets/super-moms-help-zkero-p1-07.jpg',
            'assets/super-moms-help-zkero-p1-08.jpg',
            'assets/super-moms-help-zkero-p1-09.jpg',
            'assets/super-moms-help-zkero-p1-10.jpg',
            'assets/super-moms-help-zkero-p1-11.jpg',
            'assets/super-moms-help-zkero-p1-12.jpg',
            'assets/super-moms-help-zkero-p1-13.jpg',
            'assets/super-moms-help-zkero-p1-14.jpg',
            'assets/super-moms-help-zkero-p1-15.jpg',
            'assets/super-moms-help-zkero-p1-16.jpg',
            'assets/super-moms-help-zkero-p1-17.jpg',
            'assets/super-moms-help-zkero-p1-18.jpg',
            'assets/super-moms-help-zkero-p1-19.jpg',
            'assets/super-moms-help-zkero-p1-20.jpg',
            'assets/super-moms-help-zkero-p1-21.jpg',
            'assets/super-moms-help-zkero-p1-22.jpg',
            'assets/super-moms-help-zkero-p1-23.jpg',
            'assets/super-moms-help-zkero-p1-24.jpg',
            'assets/super-moms-help-zkero-p1-25.jpg',
            'assets/super-moms-help-zkero-p1-26.jpg',
            'assets/super-moms-help-zkero-p1-27.jpg',
            'assets/super-moms-help-zkero-p1-28.jpg'
          ]
        },
        {
          part: 2,
          title: "2 . Part 2",
          shortTitle: "Part 2",
          thumbnail: "assets/super-moms-help-zkero-p2-01.jpg",
          date: "New",
          views: 1240,
          isNew: false,
          pages: [
            'assets/super-moms-help-zkero-p2-01.jpg',
            'assets/super-moms-help-zkero-p2-02.jpg',
            'assets/super-moms-help-zkero-p2-03.jpg',
            'assets/super-moms-help-zkero-p2-04.jpg',
            'assets/super-moms-help-zkero-p2-05.jpg',
            'assets/super-moms-help-zkero-p2-06.jpg',
            'assets/super-moms-help-zkero-p2-07.jpg',
            'assets/super-moms-help-zkero-p2-08.jpg',
            'assets/super-moms-help-zkero-p2-09.jpg',
            'assets/super-moms-help-zkero-p2-10.jpg',
            'assets/super-moms-help-zkero-p2-11.jpg',
            'assets/super-moms-help-zkero-p2-12.jpg',
            'assets/super-moms-help-zkero-p2-13.jpg',
            'assets/super-moms-help-zkero-p2-14.jpg',
            'assets/super-moms-help-zkero-p2-15.jpg',
            'assets/super-moms-help-zkero-p2-16.jpg',
            'assets/super-moms-help-zkero-p2-17.jpg',
            'assets/super-moms-help-zkero-p2-18.jpg',
            'assets/super-moms-help-zkero-p2-19.jpg',
            'assets/super-moms-help-zkero-p2-20.jpg',
            'assets/super-moms-help-zkero-p2-21.jpg',
            'assets/super-moms-help-zkero-p2-22.jpg',
            'assets/super-moms-help-zkero-p2-23.jpg'
          ]
        },
        {
          part: 3,
          title: "3 . Part 3",
          shortTitle: "Part 3",
          thumbnail: "assets/super-moms-help-zkero-p3-vip.jpg",
          isExclusive: true,
          isBlurred: true,
          date: "Exclusive",
          views: 0,
          isNew: true,
          pages: []
        }
      ],
      pages: [
        'assets/super-moms-help-zkero-p1-01.jpg',
        'assets/super-moms-help-zkero-p1-02.jpg',
        'assets/super-moms-help-zkero-p1-03.jpg',
        'assets/super-moms-help-zkero-p1-04.jpg',
        'assets/super-moms-help-zkero-p1-05.jpg',
        'assets/super-moms-help-zkero-p1-06.jpg',
        'assets/super-moms-help-zkero-p1-07.jpg',
        'assets/super-moms-help-zkero-p1-08.jpg',
        'assets/super-moms-help-zkero-p1-09.jpg',
        'assets/super-moms-help-zkero-p1-10.jpg',
        'assets/super-moms-help-zkero-p1-11.jpg',
        'assets/super-moms-help-zkero-p1-12.jpg',
        'assets/super-moms-help-zkero-p1-13.jpg',
        'assets/super-moms-help-zkero-p1-14.jpg',
        'assets/super-moms-help-zkero-p1-15.jpg',
        'assets/super-moms-help-zkero-p1-16.jpg',
        'assets/super-moms-help-zkero-p1-17.jpg',
        'assets/super-moms-help-zkero-p1-18.jpg',
        'assets/super-moms-help-zkero-p1-19.jpg',
        'assets/super-moms-help-zkero-p1-20.jpg',
        'assets/super-moms-help-zkero-p1-21.jpg',
        'assets/super-moms-help-zkero-p1-22.jpg',
        'assets/super-moms-help-zkero-p1-23.jpg',
        'assets/super-moms-help-zkero-p1-24.jpg',
        'assets/super-moms-help-zkero-p1-25.jpg',
        'assets/super-moms-help-zkero-p1-26.jpg',
        'assets/super-moms-help-zkero-p1-27.jpg',
        'assets/super-moms-help-zkero-p1-28.jpg'
      ],
      views: 2110,
      tags: ["super moms help porn comic", "superhero milf comic", "milftoon", "milf sex comic", "adult webtoon 18+", "uncensored porn comic", "free sex comic english", "xzkero", "patreon zkero"],
      createdAt: new Date().toISOString()
    },
    {
      id: "orihime-big-boobs",
      title: "INOUE ORIHIME BIG BOOBS",
      language: "all",
      type: "image",
      genre: "Anime",
      author: "Zkero",
      description: "Inoue Orihime Big Boobs uncensored Bleach 2D fan art featuring Orihime and Uryu Ishida. View free 18+ anime art in HD on XZKERO.",
      isPaid: false,
      price: 0,
      downloadUrl: "assets/inoue-orihime-big-boobs-bleach-hentai-zkero.jpg",
      thumbnail: "assets/inoue-orihime-big-boobs-bleach-hentai-zkero.jpg",
      pages: ['assets/inoue-orihime-big-boobs-bleach-hentai-zkero.jpg'],
      views: 1200,
      tags: ["inoue orihime big boobs", "orihime porn", "orihime hentai", "bleach 18+", "orihime uryu", "uncensored bleach hentai", "anime art", "xzkero"],
      createdAt: new Date().toISOString()
    },
    {
      id: "spell-on-mom",
      title: "SPELL ON MOM",
      language: "en",
      type: "comic",
      genre: "Incest",
      author: "Zkero",
      description: "Spell On Mom uncensored adult sex comic. A mystical spell takes hold of mom with naughty desires. Read free 18+ adult webtoon on XZKERO.",
      isPaid: false,
      price: 0,
      previewLimit: 999,
      downloadUrl: "assets/spell-on-mom-zkero-01.jpg",
      thumbnail: "assets/spell-on-mom-zkero-01.jpg",
      pages: [
        'assets/spell-on-mom-zkero-01.jpg',
        'assets/spell-on-mom-zkero-02.jpg',
        'assets/spell-on-mom-zkero-03.jpg',
        'assets/spell-on-mom-zkero-04.jpg'
      ],
      views: 2040,
      tags: ["spell on mom porn comic", "milftoon", "milf sex comic", "adult webtoon 18+", "uncensored porn comic", "free sex comic english", "xzkero", "patreon zkero"],
      createdAt: new Date().toISOString()
    },
    {
      id: "moms-punishment",
      title: "MOM'S PUNISHMENT",
      language: "en",
      type: "comic",
      genre: "Incest",
      author: "Zkero",
      description: "Mom's Punishment uncensored adult sex comic. Read free 18+ adult webtoon on XZKERO.",
      isPaid: false,
      price: 0,
      previewLimit: 999,
      downloadUrl: "assets/moms-punishment-zkero-01.jpg",
      thumbnail: "assets/moms-punishment-zkero-01.jpg",
      pages: [
        'assets/moms-punishment-zkero-01.jpg',
        'assets/moms-punishment-zkero-02.jpg',
        'assets/moms-punishment-zkero-03.jpg',
        'assets/moms-punishment-zkero-04.jpg',
        'assets/moms-punishment-zkero-05.jpg'
      ],
      views: 1980,
      tags: ["moms punishment porn comic", "milftoon", "milf sex comic", "adult webtoon 18+", "uncensored porn comic", "free sex comic english", "xzkero", "patreon zkero"],
      createdAt: new Date().toISOString()
    },
    {
      id: "helping-my-sister-in-law",
      title: "HELPING MY SISTER-IN-LAW",
      language: "en",
      type: "comic",
      genre: "Taboo",
      author: "Zkero",
      description: "Helping My Sister-In-Law uncensored adult sex comic. Read free 18+ adult webtoon on XZKERO.",
      isPaid: false,
      price: 0,
      previewLimit: 999,
      downloadUrl: "assets/helping-my-sister-in-law-zkero-01.jpg",
      thumbnail: "assets/helping-my-sister-in-law-zkero-01.jpg",
      pages: [
        'assets/helping-my-sister-in-law-zkero-01.jpg',
        'assets/helping-my-sister-in-law-zkero-02.jpg',
        'assets/helping-my-sister-in-law-zkero-03.jpg',
        'assets/helping-my-sister-in-law-zkero-04.jpg',
        'assets/helping-my-sister-in-law-zkero-05.jpg',
        'assets/helping-my-sister-in-law-zkero-06.jpg',
        'assets/helping-my-sister-in-law-zkero-07.jpg',
        'assets/helping-my-sister-in-law-zkero-08.jpg'
      ],
      views: 1920,
      tags: ["helping my sister in law", "sister in law sex comic", "taboo comic", "porn comic", "adult webtoon 18+", "uncensored porn comic", "free sex comic english", "xzkero", "patreon zkero"],
      createdAt: new Date().toISOString()
    },
    {
      id: "twister-with-sister",
      title: "TWISTER WITH SISTER",
      language: "en",
      type: "comic",
      genre: "Taboo",
      author: "Zkero",
      description: "Twister With Sister uncensored adult sex comic. An innocent game of Twister turns naughty and passionate with sister. Read free 18+ adult webtoon on XZKERO.",
      isPaid: false,
      price: 0,
      previewLimit: 999,
      downloadUrl: "assets/twister-with-sister-zkero-01.jpg",
      thumbnail: "assets/twister-with-sister-zkero-01.jpg",
      pages: ['assets/twister-with-sister-zkero-01.jpg', 'assets/twister-with-sister-zkero-02.jpg', 'assets/twister-with-sister-zkero-03.jpg', 'assets/twister-with-sister-zkero-04.jpg'],
      views: 1850,
      tags: ["twister with sister", "sister sex comic", "taboo comic", "porn comic", "adult webtoon 18+", "uncensored porn comic", "free sex comic english", "xzkero", "patreon zkero"],
      createdAt: new Date().toISOString()
    },
    {
      id: "new-toy",
      title: "NEW TOY",
      language: "en",
      type: "comic",
      genre: "Sci-Fi",
      author: "Zkero",
      description: "A mysterious AI phone that alters reality lets a girl make a handsome stranger her obedient new toy. Read free 18+ adult webtoon on XZKERO.",
      isPaid: false,
      price: 0,
      previewLimit: 999,
      downloadUrl: "assets/new-toy-zkero-01.jpg",
      thumbnail: "assets/new-toy-zkero-01.jpg",
      pages: ['assets/new-toy-zkero-01.jpg', 'assets/new-toy-zkero-02.jpg', 'assets/new-toy-zkero-03.jpg', 'assets/new-toy-zkero-04.jpg'],
      views: 1720,
      tags: ["new toy porn comic", "ai reality alter comic", "sex comic", "adult webtoon 18+", "uncensored porn comic", "free sex comic english", "xzkero", "patreon zkero"],
      createdAt: new Date().toISOString()
    },
    {
      id: "moms-secret",
      title: "MOM'S PAGE",
      language: "en",
      type: "comic",
      genre: "Incest",
      author: "Zkero",
      description: "Mom's Secret uncensored adult comic. Read free 18+ adult webtoon on XZKERO.",
      isPaid: false,
      price: 0,
      previewLimit: 999,
      downloadUrl: "assets/moms-page-zkero-01.jpg",
      thumbnail: "assets/moms-page-zkero-01.jpg",
      pages: ['assets/moms-page-zkero-01.jpg', 'assets/moms-page-zkero-02.jpg', 'assets/moms-page-zkero-03.jpg', 'assets/moms-page-zkero-04.jpg', 'assets/moms-page-zkero-05.jpg'],
      views: 1640,
      tags: ["moms secret porn comic", "milftoon", "milf sex comic", "adult webtoon 18+", "uncensored porn comic", "free sex comic english", "xzkero", "patreon zkero"],
      createdAt: new Date().toISOString()
    },
    {
      id: "special-delivery",
      title: "THE DELIVERY FEE",
      language: "en",
      type: "comic",
      genre: "Romance",
      author: "Zkero",
      description: "A young delivery guy gets an unexpected spicy surprise when a stunning woman invites him inside. Read free 18+ adult webtoon on XZKERO.",
      isPaid: false,
      price: 0,
      previewLimit: 999,
      downloadUrl: "assets/the-delivery-fee-zkero-03.jpg",
      thumbnail: "assets/the-delivery-fee-zkero-01.jpg",
      pages: ['assets/the-delivery-fee-zkero-01.jpg', 'assets/the-delivery-fee-zkero-02.jpg', 'assets/the-delivery-fee-zkero-03.jpg', 'assets/the-delivery-fee-zkero-04.jpg'],
      views: 1520,
      tags: ["special delivery porn comic", "delivery guy adult comic", "sex comic", "adult webtoon 18+", "uncensored porn comic", "free sex comic english", "xzkero", "patreon zkero"],
      createdAt: new Date().toISOString()
    },
    {
      id: "Dextersmom",
      title: "DEXTER'S MOM UNCENSORED",
      language: "all",    // "en" para inglés, "es" para español
      type: "comic",      // 👈 IMPORTANTE: "image" para que aparezca en el botón IMAGES
      genre: "Cartoon",   // Género
      author: "Zkero",
      description: "Dexter's Mom uncensored porn comic and sex animation. Free Dexter 18+ adult webtoon on XZKERO.",
      isPaid: false,      // false = Gratis, true = Premium ($1)
      price: 0,
      previewLimit: 999,
      downloadUrl: "assets/dexters-mom-zkero-anim.gif",
      thumbnail: "assets/dexters-mom-zkero-04.jpg",
      pages: ['assets/dexters-mom-zkero-01.jpg', 'assets/dexters-mom-zkero-02.jpg', 'assets/dexters-mom-zkero-03.jpg', 'assets/dexters-mom-zkero-04.jpg', 'assets/dexters-mom-zkero-anim.gif', 'assets/dexters-mom-zkero-05.jpg', 'assets/dexters-mom-zkero-06.jpg', 'assets/dexters-mom-zkero-07.jpg'],
      views: 1200,
        // 🏷️ AQUÍ AGREGAS TODAS LAS ETIQUETAS QUE QUIERAS:
      tags: ["dexters mom porn", "dexters mom sex comic", "dexters mom hentai", "dexters mom 18+", "dexters mom uncensored", "dexters mom", "porn comic", "webtoon 18", "xzkero", "quadrinhos adultos dexters mom", "hentai art", "3d", "dexter porn", "dexter hentai"],
      createdAt: new Date().toISOString()
    },
    {
      id: "TsunadexRaikagesex",
      title: "TSUNADE X RAIKAGE",
      language: "all",    // "en" para inglés, "es" para español
      type: "comic",      // 👈 IMPORTANTE: "image" para que aparezca en el botón IMAGES
      genre: "Anime",   // Género
      author: "Zkero",
      description: "Tsunade x Raikage uncensored porn comic and sex animation. Free Naruto 18+ adult webtoon on XZKERO.",
      isPaid: false,      // false = Gratis, true = Premium ($1)
      price: 0,
      previewLimit: 999,
      downloadUrl: "assets/tsunade-x-raikage-hentai-zkero-06.gif",
      thumbnail: "assets/tsunade-x-raikage-hentai-zkero-01.jpg",
      pages: ['assets/tsunade-x-raikage-hentai-zkero-01.jpg', 'assets/tsunade-x-raikage-hentai-zkero-02.jpg', 'assets/tsunade-x-raikage-hentai-zkero-03.jpg', 'assets/tsunade-x-raikage-hentai-zkero-04.jpg', 'assets/tsunade-x-raikage-hentai-zkero-05.jpg', 'assets/tsunade-x-raikage-hentai-zkero-06.gif', 'assets/tsunade-x-raikage-hentai-zkero-07.jpg'],
      views: 1200,
        // 🏷️ AQUÍ AGREGAS TODAS LAS ETIQUETAS QUE QUIERAS:
      tags: ["tsunade porn", "tsunade sex comic", "tsunade hentai", "naruto 18+", "tsunade uncensored", "tsunade raikage", "porn comic", "webtoon 18", "xzkero", "quadrinhos adultos tsunade", "hentai art", "2d", "raikage porn", "raikage hentai"],
      createdAt: new Date().toISOString()
},
    {
      id: "Bulmasex",
      title: "BULMA - JOURNEY TO NAMEK",
      language: "all",    // "en" para inglés, "es" para español
      type: "comic",      // 👈 IMPORTANTE: "image" para que aparezca en el botón IMAGES
      genre: "Anime",   // Género
      author: "Zkero",
      description: "Bulma journey to Namek 3D uncensored porn comic and sex animation with Krillin. Free Dragon Ball Z 18+ adult webtoon on XZKERO.",
      isPaid: false,      // false = Gratis, true = Premium ($1)
      price: 0,
      previewLimit: 999,
      downloadUrl: "assets/bulma-journey-to-namek-hentai-zkero-07.mp4",
      thumbnail: "assets/bulma-journey-to-namek-hentai-zkero-03.jpg",
      pages: ['assets/bulma-journey-to-namek-hentai-zkero-01.jpg', 'assets/bulma-journey-to-namek-hentai-zkero-02.jpg', 'assets/bulma-journey-to-namek-hentai-zkero-03.jpg', 'assets/bulma-journey-to-namek-hentai-zkero-04.jpg', 'assets/bulma-journey-to-namek-hentai-zkero-05.jpg', 'assets/bulma-journey-to-namek-hentai-zkero-06.jpg', 'assets/bulma-journey-to-namek-hentai-zkero-07.gif'],
      views: 1200,
        // 🏷️ AQUÍ AGREGAS TODAS LAS ETIQUETAS QUE QUIERAS:
      tags: ["bulma porn", "bulma sex comic", "bulma hentai", "dragon ball z 18+", "bulma 3d uncensored", "bulma krillin", "porn comic", "webtoon 18", "xzkero", "quadrinhos adultos bulma", "hentai art", "3d"],
      createdAt: new Date().toISOString()
},
    {
      id: "mindysimmons",
      title: "MINDY SIMMONS - BIRTH OF VENUS",
      language: "all",    // "en" para inglés, "es" para español
      type: "comic",      // 👈 IMPORTANTE: "image" para que aparezca en el botón IMAGES
      genre: "Cartoon",   // Género
      author: "Zkero",
      description: "Mindy Simmons Birth of Venus uncensored Simpsons porn comic and sex art. Free The Simpsons 18+ adult webtoon on XZKERO.",
      isPaid: false,      // false = Gratis, true = Premium ($1)
      price: 0,
      previewLimit: 999,
      downloadUrl: "assets/mindy-simmons-porn-comic-zkero-01.jpg",
      thumbnail: "assets/mindy-simmons-porn-comic-zkero-00.jpg",
      pages: ['assets/mindy-simmons-porn-comic-zkero-01.jpg', 'assets/mindy-simmons-porn-comic-zkero-02.jpg', 'assets/mindy-simmons-porn-comic-zkero-03.jpg', 'assets/mindy-simmons-porn-comic-zkero-04.jpg'],
      views: 1200,
        // 🏷️ AQUÍ AGREGAS TODAS LAS ETIQUETAS QUE QUIERAS:
      tags: ["mindy simmons porn", "mindy simmons sex comic", "the simpsons porn comic", "simpsons hentai", "mindy simmons uncensored", "the simpsons 18+", "porn comic", "webtoon 18", "xzkero", "the simpsons 2d", "hentai art"],
      createdAt: new Date().toISOString()
},
    {
      id: "bleachtybw",
      title: "YHWACH's REVENGE",
      language: "en",
      type: "comic",
      genre: "hentai",
      author: "Zkero",
      description: "Yhwach's Revenge Bleach uncensored porn comic featuring Rukia and Orihime. Free Bleach 18+ adult hentai comic on XZKERO.",
      isPaid: false,
      price: 0,
      previewLimit: 999,
      downloadUrl: "assets/yhwachs-revenge-bleach-hentai-zkero-08.jpg",
      thumbnail: "assets/yhwachs-revenge-bleach-hentai-zkero-08.jpg",
      pages:  Array.from({ length: 11 }, (_, i) => `assets/yhwachs-revenge-bleach-hentai-zkero-${String(i+1).padStart(2, '0')}.jpg`),
      views: 10142,
      tags: ["bleach porn comic", "rukia porn", "orihime hentai", "yhwach revenge bleach", "bleach 18+", "uncensored bleach hentai", "porn comic free", "netorare comic", "adult webtoon", "xzkero"],
      createdAt: new Date().toISOString()
    },
    {
      id: "no-interneten",
      title: "MOM’S SECRET",
      language: "en",
      type: "comic",
      genre: "Incest",
      author: "Zkero",
      description: "Mom's Secret uncensored Milftoon porn comic in English. Free 18+ adult incest sex webtoon and milf comic on XZKERO.",
      isPaid: false,
      price: 0,
      previewLimit: 999,
      paypalUrl: "https://www.paypal.com/ncp/payment/9HXQWPQ38FV9G",
      downloadUrl: "assets/NO INTERNET COMPLETO.pdf",
      thumbnail: "assets/moms-secret-en-zkero-00.jpg",
      pages: ['assets/moms-secret-en-zkero-00.jpg', ...Array.from({ length: 41 }, (_, i) => `assets/moms-secret-en-zkero-${String(i + 1).padStart(2, '0')}.jpg`)],
      views: 10142,
      tags: ["moms secret porn comic", "milftoon no internet", "milf porn comic", "incest sex comic", "adult webtoon 18+", "free porn comic english", "uncensored milftoon", "xzkero"],
      createdAt: new Date().toISOString()
    },
    {
      id: "mai-sexy",
      title: "MAI SEXY 3D",
      language: "all",    // "en" para inglés, "es" para español
      type: "image",      // 👈 IMPORTANTE: "image" para que aparezca en el botón IMAGES
      genre: "Anime",   // Género
      author: "Zkero",
      description: "Mai 3D uncensored Dragon Ball porn art and sex image. Free Dragon Ball Z 18+ hentai art on XZKERO.",
      isPaid: false,      // false = Gratis, true = Premium ($1)
      price: 0,
      downloadUrl: "assets/mai-dragon-ball-3d-hentai-zkero-02.jpg",
      thumbnail: "assets/mai-dragon-ball-3d-hentai-zkero-02.jpg",
      pages: ['assets/mai-dragon-ball-3d-hentai-zkero-01.jpg', 'assets/mai-dragon-ball-3d-hentai-zkero-03.jpg', 'assets/mai-dragon-ball-3d-hentai-zkero-02.jpg'],
      views: 1200,
        // 🏷️ AQUÍ AGREGAS TODAS LAS ETIQUETAS QUE QUIERAS:
      tags: ["mai dragon ball porn", "mai 3d hentai", "dragon ball z 18+", "mai sex art", "uncensored dragon ball hentai", "porn image 3d", "xzkero"],
      createdAt: new Date().toISOString()
},
    {
      id: "mari-sexy",
      title: "MARI KURIHARA SEXY 3D",
      language: "all",    // "en" para inglés, "es" para español
      type: "image",      // 👈 IMPORTANTE: "image" para que aparezca en el botón IMAGES
      genre: "Anime",   // Género
      author: "Zkero",
      description: "Mari Kurihara 3D Prison School uncensored porn art and sex image. Free 18+ adult anime hentai art on XZKERO.",
      isPaid: false,      // false = Gratis, true = Premium ($1)
      price: 0,
      downloadUrl: "assets/mari-kurihara-3d-hentai-zkero-02.jpg",
      thumbnail: "assets/mari-kurihara-3d-hentai-zkero-02.jpg",
      pages: ['assets/mari-kurihara-3d-hentai-zkero-01.jpg', 'assets/mari-kurihara-3d-hentai-zkero-02.jpg'],
      views: 1200,
        // 🏷️ AQUÍ AGREGAS TODAS LAS ETIQUETAS QUE QUIERAS:
      tags: ["mari kurihara porn", "prison school hentai", "mari kurihara 3d", "prison school 18+", "uncensored anime porn art", "xzkero"],
      createdAt: new Date().toISOString()
},
    {
      id: "a-good-friend",
      title: "A GOOD FRIEND",
      language: "en",
      type: "comic",
      genre: "Romance",
      author: "Zkero",
      description: "A Good Friend uncensored adult romance porn comic. Free 18+ sex webtoon, big ass and big tits hentai comic on XZKERO.",
      isPaid: false,
      price: 0,
      previewLimit: 999,
      downloadUrl: "assets/A GOOD FRIEND.pdf",
      thumbnail: "assets/a-good-friend-zkero-01.jpg",
      pages: Array.from({ length: 20 }, (_, i) => `assets/a-good-friend-zkero-${String(i + 1).padStart(2, '0')}.jpg`),
      views: 5240,
      tags: ["a good friend porn comic", "sex comic free", "adult romance webtoon 18+", "uncensored hentai comic", "big ass porn comic", "xzkero"],
      createdAt: new Date().toISOString()
    },
    {
      id: "the-wish",
      title: "THE WISH",
      language: "en",
      type: "comic",
      genre: "Romance",
      author: "Zkero",
      description: "The Wish uncensored adult romance porn comic. Free 18+ sex comic and couple hentai webtoon on XZKERO.",
      isPaid: false,
      price: 0,
      previewLimit: 999,
      downloadUrl: "assets/ENTW.pdf",
      thumbnail: "assets/the-wish-zkero-01.jpg",
      pages: Array.from({ length: 18 }, (_, i) => `assets/the-wish-zkero-${String(i + 1).padStart(2, '0')}.jpg`),
      views: 4890,
      tags: ["the wish porn comic", "sex comic online", "hentai comic 18+", "uncensored adult webtoon", "couple sex comic", "xzkero"],
      createdAt: new Date().toISOString()
    },
    {
      id: "lemonade",
      title: "DON'T TELL DAD",
      language: "en",
      type: "comic",
      genre: "Incest",
      author: "Zkero",
      description: "Don't Tell Dad uncensored Milftoon Lemonade porn comic in English. Exclusive 18+ adult incest milf sex webtoon on XZKERO.",
      isPaid: false,
      price: 0,
      previewLimit: 999,
      paymentUrl: "https://mpago.la/2om6XKk",
      paypalUrl: "https://www.paypal.com/ncp/payment/RC4X5CV8S8WEL",
      downloadUrl: "assets/DONTTELLDAD.pdf",
      thumbnail: "assets/dont-tell-dad-en-zkero-01.jpg",
      pages: Array.from({ length: 34 }, (_, i) => `assets/dont-tell-dad-en-zkero-${String(i + 1).padStart(2, '0')}.jpg`),
      views: 10350,
      tags: ["dont tell dad porn comic", "lemonade milftoon comic", "milf sex comic english", "incest porn comic", "adult webtoon 18+", "uncensored milftoon", "xzkero"],
      createdAt: new Date().toISOString()
    },
    {
      id: "lemonade1",
      title: "DON'T TELL DAD (PT)",
      language: "pt",
      type: "comic",
      genre: "Incest",
      author: "Zkero",
      description: "Don't Tell Dad HQ porno sem censura em Português. Quadrinhos adultos 18+ e HQs eróticas Milftoon Lemonade no XZKERO.",
      isPaid: false,
      price: 0,
      previewLimit: 999,
      paypalUrl: "https://www.paypal.com/ncp/payment/VRSJZ76KRJTH6",
      pixUrl: "https://xzkero.com/checkout-dont-tell-dad.html",
      landingUrl: "lemonade-pt.html",
      downloadUrl: "assets/DTDPT.pdf",
      thumbnail: "assets/dont-tell-dad-pt-zkero-01.jpg",
      pages: Array.from({ length: 35 }, (_, i) => `assets/dont-tell-dad-pt-zkero-${String(i + 1).padStart(2, '0')}.jpg`),
      views: 10350,
      tags: ["dont tell dad hq porno", "quadrinhos adultos 18+", "hq erotica portugues", "milftoon lemonade pt", "hentai portugues sem censura", "xzkero"],
      createdAt: new Date().toISOString()
    },
    {
      id: "no-internet",
      title: "MOM'S SECRET (ES)",
      language: "es",
      type: "comic",
      genre: "Incest",
      author: "Zkero",
      description: "Mom's Secret cómic porno sin censura en Español. Cómics de sexo adultos 18+ y hentai milftoon no internet en XZKERO.",
      isPaid: false,
      price: 0,
      previewLimit: 999,
      paymentUrl: "https://mpago.la/1DtXktD",
      paypalUrl: "https://www.paypal.com/ncp/payment/FZCP8QGCGTTX2",
      downloadUrl: "assets/NO INTERNET COMPLETO.pdf",
      thumbnail: "assets/moms-secret-es-zkero-00.jpg",
      pages: ['assets/moms-secret-es-zkero-00.jpg', 'assets/moms-secret-es-zkero-01.jpg', ...Array.from({ length: 41 }, (_, i) => `assets/moms-secret-es-zkero-${String(i + 2).padStart(2, '0')}.jpg`)],
      views: 10142,
      tags: ["moms secret comic porno", "comics porno gratis en espanol", "hentai espanol sin censura", "milftoon no internet espanol", "comic de sexo 18+", "xzkero"],
      createdAt: new Date().toISOString()
    },
    {
      id: "bulma-sexy",
      title: "BULMA SEXY 3D",
      language: "all",     // "en" para inglés, "es" para español
      type: "image",      // 👈 IMPORTANTE: "image" para que aparezca en el botón IMAGES
      genre: "Anime",   // Género
      author: "Zkero",
      description: "Bulma 3D uncensored Dragon Ball porn art and sex image on the spaceship to Namek. Free Dragon Ball Z 18+ hentai art on XZKERO.",
      isPaid: false,      // false = Gratis, true = Premium ($1)
      price: 0,
      downloadUrl: "assets/bulma-sexy-3d-hentai-zkero.jpg",
      thumbnail: "assets/bulma-sexy-3d-hentai-zkero.jpg",
      pages: ['assets/bulma-sexy-3d-hentai-zkero.jpg'],
      views: 1200,
        // 🏷️ AQUÍ AGREGAS TODAS LAS ETIQUETAS QUE QUIERAS:
      tags: ["bulma porn", "bulma 3d hentai", "dragon ball z 18+", "bulma sex art", "uncensored dragon ball hentai", "bulma namek 3d", "xzkero"],
      createdAt: new Date().toISOString()
},
    {
      id: "orihime-sexy",
      title: "INOUE ORIHIME SEXY 3D",
      language: "all",    // "en" para inglés, "es" para español
      type: "image",      // 👈 IMPORTANTE: "image" para que aparezca en el botón IMAGES
      genre: "Anime",   // Género
      author: "Zkero",
      description: "Inoue Orihime 3D Bleach uncensored porn art and sex image in Hueco Mundo. Free Bleach 18+ adult hentai art on XZKERO.",
      isPaid: false,      // false = Gratis, true = Premium ($1)
      price: 0,
      downloadUrl: "assets/inoue-orihime-3d-hentai-zkero.jpg",
      thumbnail: "assets/inoue-orihime-3d-hentai-zkero.jpg",
      pages: ['assets/inoue-orihime-3d-hentai-zkero.jpg'],
      views: 1200,
        // 🏷️ AQUÍ AGREGAS TODAS LAS ETIQUETAS QUE QUIERAS:
      tags: ["orihime porn", "orihime hentai 3d", "bleach 18+", "orihime inoue sex art", "uncensored bleach hentai", "hueco mundo 3d", "xzkero"],
      createdAt: new Date().toISOString()
},
    {
      id: "nami-sexy",
      title: "NAMI SEXY 3D",
      language: "all",    // "en" para inglés, "es" para español
      type: "image",      // 👈 IMPORTANTE: "image" para que aparezca en el botón IMAGES
      genre: "Anime",   // Género
      author: "Zkero",
      description: "Nami 3D One Piece uncensored porn art and beach sex image. Free One Piece 18+ adult hentai art on XZKERO.",
      isPaid: false,      // false = Gratis, true = Premium ($1)
      price: 0,
      downloadUrl: "assets/nami-one-piece-3d-hentai-zkero-01.jpg",
      thumbnail: "assets/nami-one-piece-3d-hentai-zkero-01.jpg",
      pages: ['assets/nami-one-piece-3d-hentai-zkero-01.jpg', 'assets/nami-one-piece-3d-hentai-zkero-02.jpg'],
      views: 1200,
        // 🏷️ AQUÍ AGREGAS TODAS LAS ETIQUETAS QUE QUIERAS:
      tags: ["nami porn", "nami 3d hentai", "one piece 18+", "nami sex art", "uncensored one piece hentai", "nami beach 3d", "xzkero"],
      createdAt: new Date().toISOString()
},
    {
      id: "nami-video",
      title: "NAMI EXERCISING VIDEO",
      language:  "all",                    // ["en", "es"] para ambos o "all"
      type: "video",                             // 👈 IMPORTANTE: "video" para que aparezca en el botón VIDEOS
      genre: "Anime",                            // Género del contenido
      author: "Zkero",
      description: "Nami exercising 3D animation uncensored One Piece porn video and sex animation. Free One Piece 18+ hentai video on XZKERO.",
      isPaid: false,                             // false = Gratis, true = Premium ($1)
      price: 0,
      thumbnail: "assets/nami-exercising-3d-hentai-zkero-thumb.webp",   // Imagen de portada (guardada en assets/)
      videoUrl: "assets/nami-exercising-3d-hentai-zkero.mp4",           // 👈 Ruta de tu archivo MP4 o enlace directo
      views: 3100,
      tags: ["nami porn video", "nami 3d animation 18+", "one piece hentai video", "uncensored sex animation", "nami exercising video", "xzkero"],
      createdAt: new Date().toISOString()
},
    {
      id: "tsunade-sexy",
      title: "TSUNADE SEXY 3D",
      language: "all",    // "en" para inglés, "es" para español
      type: "image",      // 👈 IMPORTANTE: "image" para que aparezca en el botón IMAGES
      genre: "Anime",   // Género
      author: "Zkero",
      description: "Tsunade 3D Naruto uncensored porn art and bed sex image. Free Naruto 18+ adult hentai art on XZKERO.",
      isPaid: false,      // false = Gratis, true = Premium ($1)
      price: 0,
      downloadUrl: 'assets/tsunade-naruto-3d-hentai-zkero-01.jpg',
      thumbnail: "assets/tsunade-naruto-3d-hentai-zkero-01.jpg",
      pages: ['assets/tsunade-naruto-3d-hentai-zkero-01.jpg', 'assets/tsunade-naruto-3d-hentai-zkero-02.jpg'],
      views: 1200,
        // 🏷️ AQUÍ AGREGAS TODAS LAS ETIQUETAS QUE QUIERAS:
      tags: ["tsunade porn", "tsunade 3d hentai", "naruto 18+", "tsunade sex art", "uncensored naruto hentai", "tsunade milf 3d", "xzkero"],
      createdAt: new Date().toISOString()
},
    {
      id: "lucy-sexy",
      title: "LUCY HEARTFILIA SEXY 3D",
      language: "all",    // "en" para inglés, "es" para español
      type: "image",      // 👈 IMPORTANTE: "image" para que aparezca en el botón IMAGES
      genre: "Anime",   // Género
      author: "Zkero",
      description: "Lucy Heartfilia 3D Fairy Tail uncensored porn art and bed sex image. Free Fairy Tail 18+ adult hentai art on XZKERO.",
      isPaid: false,      // false = Gratis, true = Premium ($1)
      price: 0,
      downloadUrl: 'assets/lucy-heartfilia-3d-hentai-zkero.jpg',
      thumbnail: "assets/lucy-heartfilia-3d-hentai-zkero.jpg",
      pages: ['assets/lucy-heartfilia-3d-hentai-zkero.jpg'],
      views: 1200,
        // 🏷️ AQUÍ AGREGAS TODAS LAS ETIQUETAS QUE QUIERAS:
      tags: ["lucy heartfilia porn", "lucy 3d hentai", "fairy tail 18+", "lucy heartfilia sex art", "uncensored fairy tail hentai", "xzkero"],
      createdAt: new Date().toISOString()
},
    {
      id: "lucy1-sexy",
      title: "LUCY AT THE BEACH",
      language: "all",    // "en" para inglés, "es" para español
      type: "image",      // 👈 IMPORTANTE: "image" para que aparezca en el botón IMAGES
      genre: "Anime",   // Género
      author: "Zkero",
      description: "Lucy Heartfilia beach 3D Fairy Tail uncensored porn art and bikini sex image. Free Fairy Tail 18+ adult hentai art on XZKERO.",
      isPaid: false,      // false = Gratis, true = Premium ($1)
      price: 0,
      downloadUrl: 'assets/lucy-at-the-beach-3d-hentai-zkero.jpg',
      thumbnail: "assets/lucy-at-the-beach-3d-hentai-zkero.jpg",
      pages: ['assets/lucy-at-the-beach-3d-hentai-zkero.jpg'],
      views: 1200,
        // 🏷️ AQUÍ AGREGAS TODAS LAS ETIQUETAS QUE QUIERAS:
      tags: ["lucy heartfilia beach porn", "lucy bikini 3d hentai", "fairy tail 18+", "lucy sex art beach", "uncensored fairy tail hentai", "xzkero"],
      createdAt: new Date().toISOString()
}
  ];

  function openDB() {
    return new Promise((resolve, reject) => {
      const request = indexedDB.open(DB_NAME, DB_VERSION);
      request.onupgradeneeded = (e) => {
        const db = e.target.result;
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          db.createObjectStore(STORE_NAME);
        }
      };
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  }

  async function saveToDB(key, data) {
    try {
      const db = await openDB();
      return new Promise((resolve, reject) => {
        const tx = db.transaction(STORE_NAME, 'readwrite');
        const store = tx.objectStore(STORE_NAME);
        const req = store.put(data, key);
        req.onsuccess = () => resolve(true);
        req.onerror = () => reject(req.error);
      });
    } catch (e) {
      console.error('Failed to save to IndexedDB', e);
    }
  }

  async function loadFromDB(key) {
    try {
      const db = await openDB();
      return new Promise((resolve, reject) => {
        const tx = db.transaction(STORE_NAME, 'readonly');
        const store = tx.objectStore(STORE_NAME);
        const req = store.get(key);
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => reject(req.error);
      });
    } catch (e) {
      console.error('Failed to load from IndexedDB', e);
      return null;
    }
  }

  const INITIAL_DATA = {
    adminPin: '1234',
    walletBalance: 25.00,
    unlockedItemIds: [],
    transactions: [],
    creatorStats: {
      totalRevenue: 0.00,
      totalViews: 0,
      subscribers: 0
    },
    items: [...COMICS_CATALOG]
  };

  class Store {
    constructor() {
      this.data = INITIAL_DATA;
      this.listeners = [];
      this.initAsyncStorage();
    }

    async initAsyncStorage() {
      try {
        const saved = await loadFromDB(STORAGE_KEY);
        if (saved) {
          this.data = { ...INITIAL_DATA, ...saved };
        } else {
          const raw = localStorage.getItem(STORAGE_KEY);
          if (raw) {
            try {
              this.data = { ...INITIAL_DATA, ...JSON.parse(raw) };
            } catch (e) {}
          }
        }
      } catch (err) {
        console.warn('DB load fallback:', err);
      }

      // Enforce strict single source of truth for public catalog
      this.data.items = [...COMICS_CATALOG];
      this.notify();
    }

    async saveData() {
      await saveToDB(STORAGE_KEY, this.data);
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(this.data));
      } catch (e) {}
      this.notify();
    }

    subscribe(listener) {
      this.listeners.push(listener);
      return () => {
        this.listeners = this.listeners.filter(l => l !== listener);
      };
    }

    notify() {
      this.listeners.forEach(l => l(this.data));
    }

    verifyAdminPin(enteredPin) {
      const currentPin = this.data.adminPin || '1234';
      return enteredPin === currentPin;
    }

    setAdminPin(newPin) {
      if (newPin && newPin.trim().length >= 4) {
        this.data.adminPin = newPin.trim();
        this.saveData();
        return true;
      }
      return false;
    }

    getItems() {
      const viewsMap = this.data.viewsMap || {};
      // Base reference launch timestamp
      const baseLaunchTime = 1787356800000; // Aug 21 2026 00:00:00
      const elapsedMinutes = Math.max(0, Math.floor((Date.now() - baseLaunchTime) / (1000 * 60)));

      return COMICS_CATALOG.map(item => {
        // Natural organic growth per minute
        const ratePerMinute = item.id === 'no-internet' ? 1.8 : 1.2;
        const organicViews = Math.floor(elapsedMinutes * ratePerMinute);
        const localViews = viewsMap[item.id] || 0;

        return {
          ...item,
          views: (item.views || 0) + organicViews + localViews
        };
      });
    }

    isItemUnlocked(itemId) {
      const item = this.getItems().find(i => i.id === itemId);
      if (!item || !item.isPaid) return true;
      return (this.data.unlockedItemIds || []).includes(itemId);
    }

    unlockItem(itemId) {
      const item = this.getItems().find(i => i.id === itemId);
      if (!item) return { success: false, message: 'Item no encontrado' };
      
      if (this.isItemUnlocked(itemId)) {
        return { success: true, message: 'Ya desbloqueado' };
      }

      this.data.unlockedItemIds.push(itemId);
      this.data.creatorStats.totalRevenue += item.price;

      this.data.transactions.unshift({
        id: 'tx-' + Date.now(),
        itemId: item.id,
        title: item.title,
        amount: item.price,
        date: new Date().toISOString().split('T')[0]
      });

      this.saveData();
      return { success: true, message: `¡Desbloqueado exitosamente "${item.title}"!` };
    }

    addItem(newItem) {
      const item = {
        id: 'item-' + Date.now(),
        views: 0,
        createdAt: new Date().toISOString().split('T')[0],
        ...newItem
      };
      this.data.items.unshift(item);
      this.saveData();
      return item;
    }

    updateItemPricing(itemId, isPaid, price) {
      const item = this.data.items.find(i => i.id === itemId);
      if (item) {
        item.isPaid = isPaid;
        item.price = isPaid ? Number(price) : 0;
        this.saveData();
      }
    }

    deleteItem(itemId) {
      this.data.items = this.data.items.filter(i => i.id !== itemId);
      this.saveData();
    }

    incrementViews(itemId) {
      if (!this.data.viewsMap) this.data.viewsMap = {};
      this.data.viewsMap[itemId] = (this.data.viewsMap[itemId] || 0) + 1;
      this.data.creatorStats.totalViews = (this.data.creatorStats.totalViews || 0) + 1;
      this.saveData();
    }
  }

  const store = new Store();

  // 2. Admin Authentication Modal
  function createAdminLoginModal(onSuccess, showToast) {
    const backdrop = document.createElement('div');
    backdrop.className = 'modal-backdrop';

    const content = document.createElement('div');
    content.className = 'modal-content';
    content.style.maxWidth = '450px';

    content.innerHTML = `
      <div class="modal-header">
        <div class="modal-title">
          <i class="ph-lock-key" style="color: var(--primary);"></i>
          <span>Acceso de Administrador</span>
        </div>
        <button class="close-btn" id="admin-close-btn">&times;</button>
      </div>
      <div class="modal-body" style="text-align: center; padding: 2rem;">
        <div style="width: 64px; height: 64px; border-radius: 50%; background: rgba(168, 85, 247, 0.15); border: 2px solid var(--primary); display: flex; align-items: center; justify-content: center; margin: 0 auto 1.25rem; color: var(--primary); font-size: 2rem;">
          <i class="ph-shield-check"></i>
        </div>

        <h3 style="color: #fff; font-size: 1.3rem; font-weight: 800; margin-bottom: 0.5rem;">Panel de Administración Reservado</h3>
        <p style="color: var(--text-muted); font-size: 0.9rem; margin-bottom: 1.5rem; line-height: 1.4;">
          Solo el dueño de la página tiene permiso para subir, editar o borrar cómics. Ingresa tu clave secreta:
        </p>

        <form id="admin-auth-form" style="display: flex; flex-direction: column; gap: 1rem;">
          <div style="position: relative;">
            <input 
              type="password" 
              id="admin-pin-input" 
              class="form-input" 
              placeholder="Clave Secreta de Administrador" 
              style="width: 100%; padding-left: 2.5rem; text-align: center; font-size: 1.1rem; letter-spacing: 2px;" 
              required 
              autofocus 
            />
            <i class="ph-key" style="position: absolute; left: 1rem; top: 50%; transform: translateY(-50%); color: var(--text-dim);"></i>
          </div>

          <button type="submit" class="btn-primary" style="justify-content: center; width: 100%; padding: 0.85rem;">
            <i class="ph-sign-in"></i> Entrar al Panel de Creador
          </button>
        </form>

        <div style="margin-top: 1.25rem; font-size: 0.78rem; color: var(--text-dim); background: rgba(255,255,255,0.03); padding: 0.6rem; border-radius: var(--radius-sm);">
          🔑 <strong>Clave por defecto</strong>: <code style="color: var(--cyan);">1234</code> (Puedes cambiarla en cualquier momento dentro del Creator Studio).
        </div>
      </div>
    `;

    backdrop.appendChild(content);
    document.body.appendChild(backdrop);

    const closeBtn = content.querySelector('#admin-close-btn');
    closeBtn.onclick = () => document.body.removeChild(backdrop);

    const form = content.querySelector('#admin-auth-form');
    const pinInput = content.querySelector('#admin-pin-input');

    form.onsubmit = (e) => {
      e.preventDefault();
      const enteredPin = pinInput.value.trim();

      if (store.verifyAdminPin(enteredPin)) {
        document.body.removeChild(backdrop);
        if (showToast) showToast('🔓 ¡Acceso concedido al Panel de Administrador!');
        if (onSuccess) onSuccess();
      } else {
        if (showToast) showToast('🔒 Clave de administrador incorrecta. Acceso denegado.');
        pinInput.value = '';
        pinInput.focus();
      }
    };
  }

  // 3. Dedicated Mobile-Optimized Full-Page Comic Reader Component
  // 3. Full-Screen Mobile-Optimized Comic Reader Overlay Component
  function openExclusivePartModal(item, chapter) {
    const existing = document.getElementById('xzkero-exclusive-part-modal');
    if (existing) existing.remove();

    const partNum = chapter && chapter.part ? chapter.part : 3;
    const isPt = item && (item.language === 'pt' || (Array.isArray(item.language) && item.language.includes('pt')));
    const isEs = item && (item.language === 'es' || (Array.isArray(item.language) && item.language.includes('es')));

    const titleText = isPt
      ? `Desbloqueie a Parte ${partNum} — Acesso Privado`
      : (isEs
        ? `Desbloquea la Parte ${partNum} — Acceso Privado`
        : `Unlock Part ${partNum} — Exclusive Private Access`);

    const descText = isPt
      ? `Quer saber o que acontece a seguir? Apoie meu trabalho nas minhas páginas privadas para desbloquear a Parte ${partNum} completa sem censura, acesso antecipado e extras exclusivos em HD.`
      : (isEs
        ? `¿Quieres ver cómo continúa esta historia? Apoya mi trabajo en mis páginas privadas para desbloquear la Parte ${partNum} sin censura, acceso anticipado y contenido extra en HD.`
        : `Want to see what happens next? Support my work on my private pages to unlock Part ${partNum} uncensored, early access releases, and exclusive HD bonus content.`);

    const thumbUrl = (chapter && chapter.thumbnail) ? chapter.thumbnail : (item && item.thumbnail ? item.thumbnail : 'assets/super-moms-help-zkero-p3-vip.jpg');

    const backdrop = document.createElement('div');
    backdrop.id = 'xzkero-exclusive-part-modal';
    backdrop.className = 'modal-backdrop';
    backdrop.style.zIndex = '999995';

    const content = document.createElement('div');
    content.className = 'modal-content';
    content.style.maxWidth = '440px';
    content.style.overflow = 'hidden';

    content.innerHTML = `
      <div class="modal-header">
        <div class="modal-title" style="color: #fde68a;">
          <i class="ph-lock-key-bold" style="color: #fbbf24;"></i>
          <span>${item ? item.title : 'Exclusive'} — Part ${partNum}</span>
        </div>
        <button class="close-btn" id="exclusive-part-close-btn" type="button">&times;</button>
      </div>
      <div class="modal-body" style="text-align: center; padding: 1.5rem 1.35rem 1.65rem;">
        <div style="position: relative; width: 150px; height: 210px; margin: 0 auto 1.15rem; border-radius: 12px; overflow: hidden; border: 2px solid rgba(251, 191, 36, 0.55); box-shadow: 0 12px 30px rgba(0, 0, 0, 0.65);">
          <img src="${thumbUrl}" alt="Part ${partNum} Preview" style="width: 100%; height: 100%; object-fit: cover; filter: blur(6px) scale(1.08);" />
          <div style="position: absolute; inset: 0; background: rgba(6, 9, 18, 0.4); display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 0.35rem;">
            <span style="width: 44px; height: 44px; border-radius: 50%; background: rgba(15, 20, 35, 0.88); border: 2px solid #fbbf24; color: #fbbf24; display: flex; align-items: center; justify-content: center; font-size: 1.25rem;">
              <i class="ph-lock-key-bold"></i>
            </span>
            <span style="font-size: 0.72rem; font-weight: 800; color: #fde68a; text-transform: uppercase; letter-spacing: 0.5px;">VIP Exclusive</span>
          </div>
        </div>
        <h3 style="color: #ffffff; font-size: 1.25rem; font-weight: 900; margin: 0 0 0.55rem 0;">${titleText}</h3>
        <p style="color: #cbd5e1; font-size: 0.92rem; line-height: 1.55; margin: 0 0 1.25rem 0;">${descText}</p>
        <div style="display: flex; flex-direction: column; gap: 0.7rem; width: 100%;">
          <a href="https://patreon.com/zkero" target="_blank" rel="noopener noreferrer" style="width: 100%; justify-content: center; font-size: 0.98rem; padding: 0.88rem 1rem; background: linear-gradient(135deg, #ff424d, #e01b24); color: #ffffff; border: none; font-weight: 800; border-radius: 12px; text-decoration: none; display: flex; align-items: center; gap: 0.5rem; box-shadow: 0 6px 20px rgba(255, 66, 77, 0.38); box-sizing: border-box;">
            <i class="ph-patreon-logo-bold" style="font-size: 1.15rem;"></i> Support on Patreon (Unlock Part ${partNum})
          </a>
          <a href="https://subscribestar.adult/zkero" target="_blank" rel="noopener noreferrer" style="width: 100%; justify-content: center; font-size: 0.98rem; padding: 0.88rem 1rem; background: linear-gradient(135deg, #f97316, #ea580c); color: #ffffff; border: none; font-weight: 800; border-radius: 12px; text-decoration: none; display: flex; align-items: center; gap: 0.5rem; box-shadow: 0 6px 20px rgba(249, 115, 22, 0.35); box-sizing: border-box;">
            <i class="ph-star-bold" style="font-size: 1.15rem;"></i> Support on SubscribeStar (Unlock Part ${partNum})
          </a>
        </div>
      </div>
    `;

    backdrop.appendChild(content);
    document.body.appendChild(backdrop);

    const closeModal = () => {
      backdrop.remove();
      document.removeEventListener('keydown', onEsc);
    };
    const onEsc = (ev) => {
      if (ev.key === 'Escape') closeModal();
    };
    document.addEventListener('keydown', onEsc);
    backdrop.onclick = (ev) => {
      if (ev.target === backdrop) closeModal();
    };
    const closeBtn = content.querySelector('#exclusive-part-close-btn');
    if (closeBtn) closeBtn.onclick = closeModal;
  }
  window.openExclusivePartModal = openExclusivePartModal;

  function getItemQueryKey(item) {
    return (item && item.type === 'video') ? 'video' : 'comic';
  }
  window.getItemQueryKey = getItemQueryKey;

function openFullpageComicReader(item, chapterIndex = null) {
    try {
      localStorage.setItem('pending_unlock_comic', item.id);
    } catch (e) {}

    if (window.appInstance) {
      const hasChapters = Array.isArray(item.chapters) && item.chapters.length > 0;
      if (hasChapters && chapterIndex !== null && chapterIndex >= 0 && chapterIndex < item.chapters.length) {
        const chosenChapter = item.chapters[chapterIndex];
        if (chosenChapter && chosenChapter.isExclusive) {
          openExclusivePartModal(item, chosenChapter);
          return;
        }
        window.appInstance.activeChapterIndex = chapterIndex;
      } else {
        window.appInstance.activeChapterIndex = null;
      }
      window.appInstance.activeComic = item;
      window.appInstance.currentPageIndex = 0;

      const qKey = getItemQueryKey(item);
      const targetSearch = (hasChapters && window.appInstance.activeChapterIndex !== null)
        ? `?${qKey}=${item.id}&part=${window.appInstance.activeChapterIndex + 1}`
        : `?${qKey}=${item.id}`;
      if (window.location.search !== targetSearch) {
        history.pushState({}, '', targetSearch);
      }
      window.appInstance.render();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  function createComicReaderModal(item, onClose, onUnlockRequest) {
    openFullpageComicReader(item);
  }

  // 4. Video Player Component
  function createVideoPlayerModal(item, onClose) {
    const backdrop = document.createElement('div');
    backdrop.className = 'modal-backdrop';

    const content = document.createElement('div');
    content.className = 'modal-content video-modal';

    let videoElement = null;
    let isLockedState = false;
    const isUnlocked = store.isItemUnlocked(item.id);
    const previewLimitSec = (item.previewLimit || 1) * 60;

    function renderModal() {
      content.innerHTML = `
        <div class="modal-header">
          <div class="modal-title">
            <i class="ph-video-camera" style="color: var(--cyan);"></i>
            <span>${item.title}</span>
            ${item.isPaid ? `<span class="price-tag paid">$${item.price.toFixed(2)}</span>` : '<span class="price-tag free">FREE</span>'}
          </div>
          <button class="close-btn" id="video-close-btn">&times;</button>
        </div>
        <div class="modal-body" style="padding: 1.25rem;">
          <div class="video-player-wrapper" id="player-wrapper">
            ${isLockedState ? `
              <div class="paywall-card" style="margin: 3rem auto;">
                <div class="paywall-icon" style="border-color: var(--cyan); color: var(--cyan); background: rgba(6,182,212,0.15);">
                  <i class="ph-lock"></i>
                </div>
                <h2 style="color:#fff; font-size:1.5rem; font-weight:800;">Fin del Tiempo de Prueba</h2>
                <p style="color: var(--text-muted); font-size: 0.95rem;">
                  Has visto los ${previewLimitSec} segundos de prueba gratuita. ¡Desbloquea el video completo para continuar viéndolo!
                </p>
                <div class="paywall-price">$${item.price.toFixed(2)}</div>
                <button class="btn-primary" id="video-paywall-unlock-btn" style="width: 100%; justify-content: center; background: linear-gradient(135deg, var(--cyan), #0284c7);">
                  <i class="ph-credit-card"></i> ${item.paymentUrl ? 'Ir a Pagar $' + item.price.toFixed(2) : 'Desbloquear Video Completo ($' + item.price.toFixed(2) + ')'}
                </button>

                <div id="video-payment-confirm-box" style="display: none; width: 100%; margin-top: 0.75rem; background: rgba(6, 182, 212, 0.12); border: 1px solid var(--cyan); padding: 1rem; border-radius: var(--radius-md); text-align: center;">
                  <p style="color: var(--cyan); font-weight: 700; font-size: 0.88rem; margin-bottom: 0.6rem;">
                    ¿Ya completaste tu pago en la pasarela? Haz clic abajo para reanudar el video:
                  </p>
                  <button class="btn-secondary" id="confirm-video-unlock-btn" style="width: 100%; justify-content: center; border-color: var(--cyan); color: var(--cyan); font-weight: 700;">
                    <i class="ph-check-circle"></i> Confirmar Pago y Ver Ahora
                  </button>
                </div>
              </div>
            ` : `
              <video id="active-video-element" class="video-element" controls poster="${item.thumbnail}" autoplay>
                <source src="${item.videoUrl}" type="video/mp4">
                Your browser does not support HTML5 video.
              </video>
            `}
          </div>

          <div style="margin-top: 1.25rem;">
            <h3 style="color: #fff; font-size: 1.2rem; font-weight: 700; margin-bottom: 0.4rem;">${item.title}</h3>
            <p style="color: var(--text-muted); font-size: 0.95rem; line-height: 1.5; margin-bottom: 1rem;">${item.description}</p>
          </div>
        </div>
      `;

      content.querySelector('#video-close-btn').onclick = () => {
        document.body.removeChild(backdrop);
        if (onClose) onClose();
      };

      if (!isLockedState) {
        videoElement = content.querySelector('#active-video-element');
        if (videoElement && item.isPaid && !isUnlocked) {
          videoElement.ontimeupdate = () => {
            if (videoElement.currentTime >= previewLimitSec) {
              videoElement.pause();
              isLockedState = true;
              renderModal();
            }
          };
        }
      } else {
        const unlockBtn = content.querySelector('#video-paywall-unlock-btn');
        if (unlockBtn) {
          unlockBtn.onclick = () => {
            if (item.paymentUrl) {
              window.open(item.paymentUrl, '_blank');
              const confirmBox = content.querySelector('#video-payment-confirm-box');
              if (confirmBox) confirmBox.style.display = 'block';
            } else {
              const res = store.unlockItem(item.id);
              if (res.success) {
                isLockedState = false;
                renderModal();
              }
            }
          };
        }

        const confirmBtn = content.querySelector('#confirm-video-unlock-btn');
        if (confirmBtn) {
          confirmBtn.onclick = () => {
            const res = store.unlockItem(item.id);
            if (res.success) {
              isLockedState = false;
              renderModal();
            }
          };
        }
      }
    }

    backdrop.appendChild(content);
    document.body.appendChild(backdrop);
    renderModal();

    store.incrementViews(item.id);
  }

  // 5. Creator Studio Component
  const CLOUDINARY_CLOUD_NAME = 'bre5du5y';
  const CLOUDINARY_PRESET = 'ml_default';

  function renderCreatorStudio(containerEl, showToast) {
    const items = store.getItems();
    const stats = store.data.creatorStats || { totalRevenue: 0, totalViews: 0 };
    const comicCount = items.filter(i => i.type === 'comic').length;
    const videoCount = items.filter(i => i.type === 'video').length;
    const paidCount = items.filter(i => i.isPaid).length;
    const freeCount = items.length - paidCount;

    containerEl.innerHTML = `
      <div class="studio-container">
        <div class="studio-header">
          <div>
            <h1 style="font-size: 1.8rem; font-weight: 900; color: #fff;">Creator Upload & Monetization Studio</h1>
            <p style="color: var(--text-muted); font-size: 0.95rem;">Upload new free and paid comics & videos, set custom paywall preview rules, and track revenue.</p>
          </div>
          <div style="display: flex; gap: 0.75rem; flex-wrap: wrap;">
            <button class="btn-secondary" id="change-pin-btn" style="border-color: var(--primary); color: #d8b4fe;">
              <i class="ph-key"></i> Cambiar Clave Admin
            </button>
            <button class="btn-primary" id="btn-open-upload-tab">
              <i class="ph-upload-simple"></i> Subir Nuevo Cómic / Video
            </button>
          </div>
        </div>

        <div class="stats-grid">
          <div class="stat-card">
            <div class="stat-icon emerald">
              <i class="ph-currency-dollar"></i>
            </div>
            <div>
              <div class="stat-value">$${stats.totalRevenue.toFixed(2)}</div>
              <div class="stat-label">Total Creator Earnings</div>
            </div>
          </div>

          <div class="stat-card">
            <div class="stat-icon cyan">
              <i class="ph-eye"></i>
            </div>
            <div>
              <div class="stat-value">${stats.totalViews.toLocaleString()}</div>
              <div class="stat-label">Total Content Views</div>
            </div>
          </div>

          <div class="stat-card">
            <div class="stat-icon">
              <i class="ph-book-open"></i>
            </div>
            <div>
              <div class="stat-value">${comicCount}</div>
              <div class="stat-label">Comics (${paidCount} Paid / ${freeCount} Free)</div>
            </div>
          </div>

          <div class="stat-card">
            <div class="stat-icon magenta">
              <i class="ph-video-camera"></i>
            </div>
            <div>
              <div class="stat-value">${videoCount}</div>
              <div class="stat-label">Videos</div>
            </div>
          </div>
        </div>

        <div class="studio-tabs">
          <button class="tab-btn active" id="tab-upload">
            <i class="ph-plus-circle"></i> Upload New Content
          </button>
          <button class="tab-btn" id="tab-cms">
            <i class="ph-folder-simple"></i> Content Catalog CMS (${items.length})
          </button>
        </div>

        <div id="panel-upload">
          <form id="upload-form" class="upload-card">
            <div class="form-grid">
              <div class="form-group full-width">
                <label class="form-label"><i class="ph-text-t"></i> Content Type</label>
                <div class="segmented-control" id="type-selector">
                  <button type="button" class="segmented-btn active" data-type="comic">
                    <i class="ph-book-open"></i> Comic (Multi-page PDF / PNG / JPG)
                  </button>
                  <button type="button" class="segmented-btn" data-type="video">
                    <i class="ph-video-camera"></i> Video Reel (MP4)
                  </button>
                </div>
              </div>

              <div class="form-group">
                <label class="form-label"><i class="ph-textbox"></i> Title</label>
                <input type="text" id="upload-title" class="form-input" placeholder="ej. Cyberpunk Genesis - Edición Especial" required />
              </div>

              <div class="form-group">
                <label class="form-label"><i class="ph-user"></i> Author / Studio Name</label>
                <input type="text" id="upload-author" class="form-input" placeholder="ej. Alex Rivers Studio" required />
              </div>

              <div class="form-group">
                <label class="form-label"><i class="ph-tag"></i> Genre / Category</label>
                <select id="upload-genre" class="form-select">
                  <option value="Sci-Fi">Sci-Fi / Cyberpunk</option>
                  <option value="Fantasy">Fantasy / Magic</option>
                  <option value="Action">Action / Adventure</option>
                  <option value="Romance">Romance / Drama</option>
                  <option value="Tutorial">Digital Art / Tutorial</option>
                  <option value="Horror">Horror / Mystery</option>
                </select>
              </div>

              <div class="form-group">
                <label class="form-label"><i class="ph-lock-key"></i> Access Tier & Monetization</label>
                <div class="segmented-control" id="pricing-selector">
                  <button type="button" class="segmented-btn active" data-paid="false">
                    <i class="ph-gift"></i> FREE Access
                  </button>
                  <button type="button" class="segmented-btn" data-paid="true">
                    <i class="ph-currency-dollar"></i> PAID / Premium ($)
                  </button>
                </div>
              </div>

              <div class="form-group" id="price-group" style="display: none;">
                <label class="form-label"><i class="ph-coins"></i> Unlock Price (USD $)</label>
                <input type="number" step="0.01" min="0" value="2.99" id="upload-price" class="form-input" placeholder="ej. 2.99" />
              </div>

              <div class="form-group" id="preview-group" style="display: none;">
                <label class="form-label" id="preview-label"><i class="ph-eye"></i> Free Preview Limit</label>
                <input type="number" min="1" value="15" id="upload-preview-limit" class="form-input" />
              </div>

              <div class="form-group full-width" id="payment-url-group" style="display: none;">
                <label class="form-label"><i class="ph-credit-card"></i> Link de Pago (MercadoPago, PayPal, Stripe, Gumroad, etc.)</label>
                <input type="url" id="upload-payment-url" class="form-input" placeholder="https://mpago.la/tu-link  o  https://paypal.me/tu-usuario  o  https://buy.stripe.com/..." />
                <span style="font-size: 0.8rem; color: var(--text-muted);">
                  💡 Cuando los lectores lleguen a la página 16, este enlace se abrirá para que paguen $2.99 con tu pasarela preferida.
                </span>
              </div>

              <div class="form-group full-width">
                <label class="form-label"><i class="ph-article"></i> Description & Synopsis</label>
                <textarea id="upload-desc" class="form-textarea" placeholder="Escribe una breve sinopsis para tus lectores..." required></textarea>
              </div>

              <div class="form-group full-width">
                <label class="form-label" id="file-upload-label"><i class="ph-image"></i> Subir Páginas del Cómic (Imágenes JPG / PNG / WEBP)</label>
                
                <input type="file" id="upload-file-input" multiple accept="image/*,video/*" style="display: none;" />
                
                <div class="dropzone" id="file-dropzone" style="cursor: pointer;">
                  <div class="dropzone-icon"><i class="ph-cloud-arrow-up"></i></div>
                  <div style="font-weight: 700; color: #fff; font-size: 1.05rem;" id="dropzone-main-text">Arrastra y suelta tus páginas aquí o haz clic para explorar</div>
                  <div style="color: var(--text-muted); font-size: 0.85rem; margin-top: 0.25rem;" id="dropzone-help-text">Soporta múltiples imágenes (Páginas 1, 2, 3... 15+). Se ordenarán automáticamente por nombre.</div>
                </div>

                <div class="pages-preview-grid" id="pages-preview-grid" style="display: flex; gap: 0.75rem; flex-wrap: wrap; margin-top: 1rem;"></div>
              </div>
            </div>

            <div style="margin-top: 1.5rem; display: flex; justify-content: flex-end;">
              <button type="submit" class="btn-primary" style="padding: 0.85rem 2rem; font-size: 1.05rem;">
                <i class="ph-paper-plane-right"></i> Publicar en la Nube
              </button>
            </div>
          </form>
        </div>

        <div id="panel-cms" style="display: none;">
          <div class="upload-card">
            <h3 style="color: #fff; font-size: 1.2rem; font-weight: 700; margin-bottom: 1rem;">Administración de Catálogo</h3>
            
            ${items.length === 0 ? `
              <div style="text-align: center; padding: 3rem 1rem; color: var(--text-muted);">
                <i class="ph-folder-open" style="font-size: 3rem; color: var(--text-dim); margin-bottom: 0.75rem;"></i>
                <p style="font-size: 1.1rem; font-weight: 600; color: #fff;">Catálogo Vacío</p>
                <p style="font-size: 0.9rem;">No hay cómics ni videos subidos. Usa la pestaña "Upload New Content" arriba para empezar.</p>
              </div>
            ` : `
              <div style="overflow-x: auto;">
                <table style="width: 100%; border-collapse: collapse; text-align: left; color: #fff;">
                  <thead>
                    <tr style="border-bottom: 1px solid var(--border); color: var(--text-muted); font-size: 0.85rem;">
                      <th style="padding: 0.75rem;">Portada</th>
                      <th style="padding: 0.75rem;">Título</th>
                      <th style="padding: 0.75rem;">Tipo</th>
                      <th style="padding: 0.75rem;">Precio</th>
                      <th style="padding: 0.75rem;">Vistas</th>
                      <th style="padding: 0.75rem;">Publicidad / Link</th>
                      <th style="padding: 0.75rem;">Acciones</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${items.map(item => `
                      <tr style="border-bottom: 1px solid rgba(255,255,255,0.05); font-size: 0.9rem;">
                        <td style="padding: 0.75rem;">
                          <img src="${item.thumbnail}" style="width: 48px; height: 64px; object-fit: cover; border-radius: 4px;" alt="thumb" />
                        </td>
                        <td style="padding: 0.75rem; font-weight: 700;">${item.title}</td>
                        <td style="padding: 0.75rem;">${item.type.toUpperCase()}</td>
                        <td style="padding: 0.75rem;">${item.isPaid ? '$' + item.price.toFixed(2) : 'GRATIS'}</td>
                        <td style="padding: 0.75rem;">${item.views || 0}</td>
                        <td style="padding: 0.75rem;">
                          <div style="display: flex; gap: 0.4rem; flex-wrap: wrap;">
                            <button class="btn-secondary copy-ad-link-btn" data-id="${item.id}" style="padding: 0.3rem 0.6rem; font-size: 0.78rem;" title="Copiar enlace para campaña en redes">
                              <i class="ph-link"></i> Link Anuncio
                            </button>
                            <button class="btn-secondary copy-mp-link-btn" data-id="${item.id}" style="padding: 0.3rem 0.6rem; font-size: 0.78rem; border-color: var(--emerald); color: #34d399;" title="Copiar URL de Retorno de MercadoPago / PayPal">
                              <i class="ph-check-circle"></i> Link Éxito MP
                            </button>
                          </div>
                        </td>
                        <td style="padding: 0.75rem;">
                          <button class="btn-secondary delete-cms-btn" data-id="${item.id}" style="padding: 0.3rem 0.6rem; font-size: 0.78rem; border-color: var(--rose); color: var(--rose);">
                            <i class="ph-trash"></i> Borrar
                          </button>
                        </td>
                      </tr>
                    `).join('')}
                  </tbody>
                </table>
              </div>
            `}
          </div>
        </div>
      </div>
    `;

    // Internal CreatorStudio logic
    let currentType = 'comic';
    let isPaidChoice = false;
    let uploadedFilesData = [];

    const typeSelector = containerEl.querySelector('#type-selector');
    const dropzoneMain = containerEl.querySelector('#dropzone-main-text');
    const dropzoneHelp = containerEl.querySelector('#dropzone-help-text');
    const fileUploadLabel = containerEl.querySelector('#file-upload-label');
    const previewLabel = containerEl.querySelector('#preview-label');

    typeSelector.querySelectorAll('.segmented-btn').forEach(btn => {
      btn.onclick = () => {
        typeSelector.querySelectorAll('.segmented-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentType = btn.dataset.type;

        if (currentType === 'comic') {
          fileUploadLabel.innerHTML = '<i class="ph-image"></i> Subir Páginas del Cómic (Imágenes JPG / PNG / WEBP)';
          dropzoneMain.innerText = 'Arrastra y suelta tus páginas aquí o haz clic para explorar';
          dropzoneHelp.innerText = 'Soporta múltiples imágenes. Se ordenarán automáticamente por número (1, 2, 3... 15+).';
          if (previewLabel) previewLabel.innerHTML = '<i class="ph-eye"></i> Páginas Gratis de Muestra (Límite Paywall)';
        } else {
          fileUploadLabel.innerHTML = '<i class="ph-video-camera"></i> Subir Archivo de Video MP4';
          dropzoneMain.innerText = 'Arrastra y suelta tu video MP4 aquí';
          dropzoneHelp.innerText = 'Formatos soportados: MP4, WebM.';
          if (previewLabel) previewLabel.innerHTML = '<i class="ph-eye"></i> Minutos Gratis de Muestra (Límite Paywall)';
        }
      };
    });

    const pricingSelector = containerEl.querySelector('#pricing-selector');
    const priceGroup = containerEl.querySelector('#price-group');
    const previewGroup = containerEl.querySelector('#preview-group');
    const paymentUrlGroup = containerEl.querySelector('#payment-url-group');

    pricingSelector.querySelectorAll('.segmented-btn').forEach(btn => {
      btn.onclick = () => {
        pricingSelector.querySelectorAll('.segmented-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        isPaidChoice = btn.dataset.paid === 'true';

        priceGroup.style.display = isPaidChoice ? 'flex' : 'none';
        previewGroup.style.display = isPaidChoice ? 'flex' : 'none';
        if (paymentUrlGroup) paymentUrlGroup.style.display = isPaidChoice ? 'flex' : 'none';
      };
    });

    const fileInput = containerEl.querySelector('#upload-file-input');
    const dropzone = containerEl.querySelector('#file-dropzone');
    const previewGrid = containerEl.querySelector('#pages-preview-grid');

    dropzone.onclick = () => fileInput.click();

    dropzone.ondragover = (e) => {
      e.preventDefault();
      dropzone.style.borderColor = 'var(--primary)';
    };

    dropzone.ondragleave = () => {
      dropzone.style.borderColor = 'var(--border)';
    };

    dropzone.ondrop = (e) => {
      e.preventDefault();
      dropzone.style.borderColor = 'var(--border)';
      if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
        processSelectedFiles(e.dataTransfer.files);
      }
    };

    fileInput.onchange = (e) => {
      if (e.target.files && e.target.files.length > 0) {
        processSelectedFiles(e.target.files);
      }
    };

    let draggedIndex = null;

    function sortUploadedFilesByName() {
      uploadedFilesData.sort((a, b) => 
        (a.name || '').localeCompare(b.name || '', undefined, { numeric: true, sensitivity: 'base' })
      );
      renderPagePreviews();
    }

    function processSelectedFiles(filesList) {
      const newFilesArr = Array.from(filesList).sort((a, b) => 
        a.name.localeCompare(b.name, undefined, { numeric: true, sensitivity: 'base' })
      );

      let loadedCount = 0;
      newFilesArr.forEach(file => {
        const reader = new FileReader();
        reader.onload = (event) => {
          uploadedFilesData.push({
            name: file.name,
            type: file.type,
            url: event.target.result
          });
          loadedCount++;
          if (loadedCount === newFilesArr.length) {
            sortUploadedFilesByName();
          }
        };
        reader.readAsDataURL(file);
      });
    }

    function renderPagePreviews() {
      previewGrid.innerHTML = '';
      if (uploadedFilesData.length === 0) return;

      // Header bar with Auto-Sort button and count
      const headerBar = document.createElement('div');
      headerBar.style.cssText = 'display: flex; justify-content: space-between; align-items: center; width: 100%; margin-bottom: 0.75rem; background: rgba(255,255,255,0.03); padding: 0.55rem 0.85rem; border-radius: var(--radius-sm); border: 1px solid var(--border-color);';
      headerBar.innerHTML = `
        <span style="font-size: 0.85rem; color: #fff; font-weight: 700;">
          <i class="ph-files" style="color: var(--primary);"></i> ${uploadedFilesData.length} Páginas listas (Arrastra las imágenes o usa ◀ ▶ para reordenar)
        </span>
        <button type="button" id="sort-pages-btn" class="btn-secondary" style="padding: 0.35rem 0.75rem; font-size: 0.78rem; border-color: var(--primary); color: #d8b4fe;">
          <i class="ph-sort-ascending"></i> Ordenar por Nombre (1, 2, 3...)
        </button>
      `;
      previewGrid.appendChild(headerBar);

      headerBar.querySelector('#sort-pages-btn').onclick = () => {
        sortUploadedFilesByName();
        if (showToast) showToast('🔤 Páginas ordenadas automáticamente por nombre de archivo (1, 2, 3...)');
      };

      const gridContainer = document.createElement('div');
      gridContainer.style.cssText = 'display: flex; gap: 0.85rem; flex-wrap: wrap; width: 100%;';

      uploadedFilesData.forEach((fileItem, idx) => {
        const itemEl = document.createElement('div');
        itemEl.draggable = true;
        itemEl.style.cssText = 'position: relative; width: 110px; height: 155px; border-radius: 8px; overflow: hidden; border: 2px solid ' + (idx === 0 ? 'var(--primary)' : 'var(--border-color)') + '; background: #000; cursor: grab; transition: transform 0.2s, border-color 0.2s;';

        const img = document.createElement('img');
        img.src = fileItem.url;
        img.style.cssText = 'width: 100%; height: 100%; object-fit: cover; pointer-events: none;';

        // Drag & Drop event handlers
        itemEl.ondragstart = (e) => {
          draggedIndex = idx;
          itemEl.style.opacity = '0.5';
          e.dataTransfer.effectAllowed = 'move';
        };

        itemEl.ondragend = () => {
          itemEl.style.opacity = '1';
        };

        itemEl.ondragover = (e) => {
          e.preventDefault();
          itemEl.style.borderColor = 'var(--cyan)';
        };

        itemEl.ondragleave = () => {
          itemEl.style.borderColor = idx === 0 ? 'var(--primary)' : 'var(--border-color)';
        };

        itemEl.ondrop = (e) => {
          e.preventDefault();
          if (draggedIndex !== null && draggedIndex !== idx) {
            const moved = uploadedFilesData.splice(draggedIndex, 1)[0];
            uploadedFilesData.splice(idx, 0, moved);
            renderPagePreviews();
          }
        };

        // Top Action Buttons (◀, ▶, ✖)
        const actionControls = document.createElement('div');
        actionControls.style.cssText = 'position: absolute; top: 4px; left: 4px; right: 4px; display: flex; justify-content: space-between; gap: 3px; z-index: 5;';

        // Move Left (◀)
        if (idx > 0) {
          const moveLeftBtn = document.createElement('button');
          moveLeftBtn.type = 'button';
          moveLeftBtn.innerHTML = '<i class="ph-caret-left-bold"></i>';
          moveLeftBtn.title = 'Mover a la izquierda';
          moveLeftBtn.style.cssText = 'background: rgba(0,0,0,0.85); color: #fff; border: 1px solid rgba(255,255,255,0.2); width: 22px; height: 22px; border-radius: 4px; cursor: pointer; font-size: 0.75rem; display: flex; align-items: center; justify-content: center;';
          moveLeftBtn.onclick = (e) => {
            e.stopPropagation();
            const temp = uploadedFilesData[idx];
            uploadedFilesData[idx] = uploadedFilesData[idx - 1];
            uploadedFilesData[idx - 1] = temp;
            renderPagePreviews();
          };
          actionControls.appendChild(moveLeftBtn);
        } else {
          actionControls.appendChild(document.createElement('div'));
        }

        // Move Right (▶)
        if (idx < uploadedFilesData.length - 1) {
          const moveRightBtn = document.createElement('button');
          moveRightBtn.type = 'button';
          moveRightBtn.innerHTML = '<i class="ph-caret-right-bold"></i>';
          moveRightBtn.title = 'Mover a la derecha';
          moveRightBtn.style.cssText = 'background: rgba(0,0,0,0.85); color: #fff; border: 1px solid rgba(255,255,255,0.2); width: 22px; height: 22px; border-radius: 4px; cursor: pointer; font-size: 0.75rem; display: flex; align-items: center; justify-content: center;';
          moveRightBtn.onclick = (e) => {
            e.stopPropagation();
            const temp = uploadedFilesData[idx];
            uploadedFilesData[idx] = uploadedFilesData[idx + 1];
            uploadedFilesData[idx + 1] = temp;
            renderPagePreviews();
          };
          actionControls.appendChild(moveRightBtn);
        } else {
          actionControls.appendChild(document.createElement('div'));
        }

        // Delete (✖)
        const deleteBtn = document.createElement('button');
        deleteBtn.type = 'button';
        deleteBtn.innerHTML = '<i class="ph-x-bold"></i>';
        deleteBtn.title = 'Eliminar página';
        deleteBtn.style.cssText = 'background: rgba(225,29,72,0.9); color: #fff; border: none; width: 22px; height: 22px; border-radius: 4px; cursor: pointer; font-size: 0.75rem; display: flex; align-items: center; justify-content: center;';
        deleteBtn.onclick = (e) => {
          e.stopPropagation();
          uploadedFilesData.splice(idx, 1);
          renderPagePreviews();
        };
        actionControls.appendChild(deleteBtn);

        // Badge & Filename Footer
        const badge = document.createElement('div');
        badge.style.cssText = 'position: absolute; bottom: 4px; left: 4px; right: 4px; background: rgba(10,12,20,0.9); color: #fff; font-size: 0.68rem; font-weight: 700; padding: 2px 4px; border-radius: 4px; text-align: center; text-overflow: ellipsis; overflow: hidden; white-space: nowrap; border: 1px solid ' + (idx === 0 ? 'var(--primary)' : 'rgba(255,255,255,0.15)') + ';';
        badge.innerHTML = idx === 0 ? '<span style="color:#d8b4fe;">★ PORTADA</span>' : `Pág ${idx + 1}`;

        itemEl.appendChild(img);
        itemEl.appendChild(actionControls);
        itemEl.appendChild(badge);
        gridContainer.appendChild(itemEl);
      });

      previewGrid.appendChild(gridContainer);
    }

    const uploadFileToCloudinary = async (fileItem) => {
      if (!fileItem || !fileItem.url) return null;
      if (fileItem.url.startsWith('http://') || fileItem.url.startsWith('https://')) return fileItem.url;

      try {
        const formData = new FormData();
        formData.append('file', fileItem.url);
        formData.append('upload_preset', CLOUDINARY_PRESET);

        const resourceType = fileItem.type.startsWith('video/') ? 'video' : 'image';
        const response = await fetch(`https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/${resourceType}/upload`, {
          method: 'POST',
          body: formData
        });

        if (response.ok) {
          const data = await response.json();
          return data.secure_url;
        }
      } catch (err) {
        console.warn('Cloudinary upload fallback:', err);
      }
      return fileItem.url;
    };

    const form = containerEl.querySelector('#upload-form');
    const submitBtn = form.querySelector('button[type="submit"]');

    form.onsubmit = async (e) => {
      e.preventDefault();
      
      const title = containerEl.querySelector('#upload-title').value;
      const genre = containerEl.querySelector('#upload-genre').value;
      const author = containerEl.querySelector('#upload-author').value;
      const desc = containerEl.querySelector('#upload-desc').value;
      const price = isPaidChoice ? parseFloat(containerEl.querySelector('#upload-price').value) : 0;
      const previewLimit = isPaidChoice ? parseInt(containerEl.querySelector('#upload-preview-limit').value) : 999;
      const paymentUrl = isPaidChoice ? (containerEl.querySelector('#upload-payment-url')?.value || '').trim() : '';

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<i class="ph-spinner ph-spin"></i> Subiendo a la Nube Cloudinary...';
      }

      const imageFilesData = uploadedFilesData.filter(f => f.type.startsWith('image/'));
      const videoFileData = uploadedFilesData.find(f => f.type.startsWith('video/'));

      const uploadedUrls = await Promise.all(
        imageFilesData.map(fileItem => uploadFileToCloudinary(fileItem))
      );

      let videoUrl = 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4';
      if (videoFileData) {
        const cloudVideo = await uploadFileToCloudinary(videoFileData);
        if (cloudVideo) videoUrl = cloudVideo;
      }

      const defaultThumb = currentType === 'comic' ? 'assets/cyber_chronicles.jpg' : 'assets/neon_overdrive.jpg';
      const thumbnail = uploadedUrls.length > 0 ? uploadedUrls[0] : defaultThumb;
      const pages = uploadedUrls.length > 0 ? uploadedUrls : [defaultThumb];

      const newItem = {
        title,
        type: currentType,
        genre,
        author,
        description: desc,
        isPaid: isPaidChoice,
        price,
        previewLimit,
        paymentUrl,
        thumbnail,
        pages,
        videoUrl
      };

      store.addItem(newItem);
      showToast(`¡Publicado exitosamente "${title}" en la nube con ${pages.length} páginas!`);
      renderCreatorStudio(containerEl, showToast);
    };

    const tabUploadBtn = containerEl.querySelector('#tab-upload');
    const tabCmsBtn = containerEl.querySelector('#tab-cms');
    const panelUpload = containerEl.querySelector('#panel-upload');
    const panelCms = containerEl.querySelector('#panel-cms');

    tabUploadBtn.onclick = () => {
      tabUploadBtn.classList.add('active');
      tabCmsBtn.classList.remove('active');
      panelUpload.style.display = 'block';
      panelCms.style.display = 'none';
    };

    tabCmsBtn.onclick = () => {
      tabCmsBtn.classList.add('active');
      tabUploadBtn.classList.remove('active');
      panelUpload.style.display = 'none';
      panelCms.style.display = 'block';
    };

    containerEl.querySelector('#btn-open-upload-tab').onclick = () => tabUploadBtn.click();

    const changePinBtn = containerEl.querySelector('#change-pin-btn');
    if (changePinBtn) {
      changePinBtn.onclick = () => {
        const newPin = prompt('Ingresa tu nueva clave secreta de administración (mínimo 4 caracteres):');
        if (newPin && newPin.trim().length >= 4) {
          store.setAdminPin(newPin.trim());
          showToast('🔑 ¡Clave de administrador actualizada exitosamente!');
        } else if (newPin !== null) {
          showToast('⚠️ La clave debe tener al menos 4 caracteres.');
        }
      };
    }

    containerEl.querySelectorAll('.copy-ad-link-btn').forEach(btn => {
      btn.onclick = () => {
        const id = btn.dataset.id;
        const itemObj = store.getItems().find(i => i.id === id);
        const qKey = getItemQueryKey(itemObj);
        const adUrl = `${window.location.origin}${window.location.pathname}?${qKey}=${id}&utm_source=social_ad`;
        navigator.clipboard.writeText(adUrl).catch(() => {});
        showToast(`¡Link de Anuncio copiado! ${adUrl}`);
      };
    });

    containerEl.querySelectorAll('.copy-mp-link-btn').forEach(btn => {
      btn.onclick = () => {
        const id = btn.dataset.id;
        const itemObj = store.getItems().find(i => i.id === id);
        const qKey = getItemQueryKey(itemObj);
        const mpUrl = `${window.location.origin}${window.location.pathname}?${qKey}=${id}&status=approved`;
        navigator.clipboard.writeText(mpUrl).catch(() => {});
        showToast(`🔗 ¡Link de Retorno MercadoPago/PayPal copiado! Pégalo en tu URL de Éxito: ${mpUrl}`);
      };
    });

    containerEl.querySelectorAll('.delete-cms-btn').forEach(btn => {
      btn.onclick = () => {
        const id = btn.dataset.id;
        if (confirm('¿Seguro que deseas eliminar este contenido?')) {
          store.deleteItem(id);
          showToast('Contenido eliminado.');
          renderCreatorStudio(containerEl, showToast);
        }
      };
    });
  }

  // Age Verification Modal (+18)
  function checkAgeVerification(onVerified) {
    let verified = false;
    try {
      verified = localStorage.getItem('age_verified_18') === 'true';
    } catch (e) {}

    if (verified) {
      if (onVerified) onVerified();
      return;
    }

    const params = new URLSearchParams(window.location.search);
    const comicParam = params.get('video') || params.get('microserie') || params.get('comic') || '';
    const userLang = navigator.language || navigator.userLanguage || '';
    const isEn = comicParam.toLowerCase().includes('lemonade') || userLang.toLowerCase().startsWith('en');

    const txtTitle = isEn ? 'Age Verification (18+)' : 'Confirmación de Edad (+18)';
    const txtDescPrimary = isEn
      ? 'This website contains adult graphic novels and comics intended strictly for mature audiences.'
      : 'Este sitio contiene cómics y novelas gráficas para adultos.';
    const txtDescSecondary = isEn
      ? 'By entering, you confirm that you are at least 18 years old or of legal age in your jurisdiction.'
      : 'Al continuar, confirmas que tienes 18 años o más.';
    const txtAccept = isEn ? '🔞 I am 18+ / Enter Site' : '🔞 Soy Mayor de 18 Años / I am 18+';
    const txtExit = isEn ? 'Exit' : 'Salir / Exit';

    const backdrop = document.createElement('div');
    backdrop.className = 'modal-backdrop';
    backdrop.style.cssText = 'position: fixed; inset: 0; z-index: 999999; background: rgba(5, 7, 15, 0.95); backdrop-filter: blur(12px); display: flex; align-items: center; justify-content: center; padding: 1.25rem;';

    const content = document.createElement('div');
    content.className = 'modal-content';
    content.style.cssText = 'max-width: 440px; width: 100%; background: linear-gradient(135deg, rgba(20, 24, 38, 0.98), rgba(15, 18, 28, 0.98)); border: 1px solid rgba(244, 63, 94, 0.4); border-radius: 16px; padding: 2rem 1.5rem; text-align: center; box-shadow: 0 20px 50px rgba(0,0,0,0.8), 0 0 30px rgba(244,63,94,0.15);';

    content.innerHTML = `
      <div style="width: 64px; height: 64px; border-radius: 50%; background: rgba(244, 63, 94, 0.15); border: 2px solid var(--rose); color: var(--rose); font-size: 1.8rem; font-weight: 900; display: flex; align-items: center; justify-content: center; margin: 0 auto 1.25rem auto;">
        +18
      </div>
      <h2 style="color: #fff; font-size: 1.45rem; font-weight: 800; margin-bottom: 0.6rem; letter-spacing: -0.02em;">
        ${txtTitle}
      </h2>
      <p style="color: var(--text-muted); font-size: 0.92rem; line-height: 1.5; margin-bottom: 1.5rem;">
        ${txtDescPrimary}
        <br/><span style="font-size: 0.85rem; opacity: 0.85; display: block; margin-top: 0.5rem; color: var(--text-main);">${txtDescSecondary}</span>
      </p>
      <div style="display: flex; flex-direction: column; gap: 0.75rem; width: 100%;">
        <button id="btn-accept-age-18" class="btn-primary" style="width: 100%; justify-content: center; font-size: 1.02rem; padding: 0.9rem; background: linear-gradient(135deg, var(--rose), #e11d48); border: none; font-weight: 800; border-radius: 10px; cursor: pointer;">
          ${txtAccept}
        </button>
        <button id="btn-exit-age-18" class="btn-secondary" style="width: 100%; justify-content: center; font-size: 0.9rem; padding: 0.75rem; border-color: rgba(255,255,255,0.2); color: var(--text-muted); border-radius: 10px; cursor: pointer;">
          ${txtExit}
        </button>
      </div>
    `;

    backdrop.appendChild(content);
    document.body.appendChild(backdrop);

    const acceptBtn = content.querySelector('#btn-accept-age-18');
    if (acceptBtn) {
      acceptBtn.onclick = () => {
        try { localStorage.setItem('age_verified_18', 'true'); } catch (e) {}
        if (document.body.contains(backdrop)) {
          document.body.removeChild(backdrop);
        }
        if (onVerified) onVerified();
      };
    }

    const exitBtn = content.querySelector('#btn-exit-age-18');
    if (exitBtn) {
      exitBtn.onclick = () => {
        window.location.href = 'https://www.google.com';
      };
    }
  }

  // 6. Main App Controller
  class App {
    constructor() {
      window.appInstance = this;
      this.activeComic = null;
      this.activeChapterIndex = null;
      this.readerMode = 'webtoon';
      this.currentPageIndex = 0;
      this.zoomLevel = 100;
      this.currentView = 'audience';
      this.selectedMediaType = 'all';
      this.selectedLanguage = 'en';
      this.selectedAccessTier = 'all';
      this.selectedGenre = 'all';
      this.searchQuery = '';
      this.isAdminAuthenticated = false;

      this.init();
    }

    handleAdminAccess(onSuccess) {
      if (this.isAdminAuthenticated) {
        onSuccess();
      } else {
        createAdminLoginModal(
          () => {
            this.isAdminAuthenticated = true;
            onSuccess();
          },
          (msg) => this.showToast(msg)
        );
      }
    }

    init() {
      store.subscribe(() => this.render());
      this.render();
      checkAgeVerification(() => this.checkUrlParams());
    }

    checkUrlParams() {
      const params = new URLSearchParams(window.location.search);
      const isPaymentReturn = params.has('status') || params.has('collection_status') || params.has('payment_id') || params.has('payment_status') || params.has('approved');

      let pendingId = null;
      if (isPaymentReturn) {
        try {
          pendingId = localStorage.getItem('pending_unlock_comic');
        } catch (e) {}
      }

      const comicParam = (
        params.get('video') ||
        params.get('microserie') ||
        params.get('comic') || 
        params.get('unlock') || 
        params.get('id') || 
        params.get('external_reference') ||
        (isPaymentReturn ? (pendingId || 'no-internet') : null)
      );

      const status = (
        params.get('status') || 
        params.get('collection_status') || 
        params.get('payment_status') || 
        params.get('paypal_status') || 
        params.get('payment')
      );

      if (comicParam) {
        const targetSearch = comicParam;
        const isApproved = status === 'approved' || status === 'success' || status === 'APPROVED' || params.has('approved') || params.get('payment_id');
        
        const items = store.getItems();
        const norm = targetSearch.toLowerCase().trim();
        let item = items.find(i => i.id === targetSearch || i.id.toLowerCase() === norm);
        if (!item) {
          item = items.find(i => 
            i.id.toLowerCase().includes(norm) ||
            norm.includes(i.id.toLowerCase()) ||
            i.title.toLowerCase().replace(/\s+/g, '-') === norm ||
            i.title.toLowerCase().includes(norm.replace(/-/g, ' '))
          );
        }

        if (item) {
          if (isApproved) {
            store.unlockItem(item.id);
            try { localStorage.removeItem('pending_unlock_comic'); } catch (e) {}
            const isPtMsg = item.language === 'pt' || (Array.isArray(item.language) && item.language.includes('pt'));
            const isEnMsg = item.language === 'en' || item.language === 'all' || (Array.isArray(item.language) && (item.language.includes('en') || item.language.includes('all')));
            const toastMsg = isPtMsg
              ? '🎉 Pagamento verificado com sucesso! Aproveite a leitura completa.'
              : (isEnMsg ? '🎉 Payment verified successfully! Enjoy reading.' : '🎉 ¡Pago verificado exitosamente! Disfruta de la lectura completa.');
            this.showToast(toastMsg);
          }

          const hasChapters = Array.isArray(item.chapters) && item.chapters.length > 0;
          if (item.type === 'comic' || hasChapters) {
            this.activeComic = item;
            const partParam = parseInt(params.get('part'), 10);
            const targetChapter = (Array.isArray(item.chapters) && !isNaN(partParam) && partParam >= 1 && partParam <= item.chapters.length)
              ? item.chapters[partParam - 1]
              : null;
            if (targetChapter && !targetChapter.isExclusive) {
              this.activeChapterIndex = partParam - 1;
            } else {
              this.activeChapterIndex = null;
            }
            this.currentPageIndex = 0;
            this.render();
            if (targetChapter && targetChapter.isExclusive) {
              setTimeout(() => openExclusivePartModal(item, targetChapter), 60);
            }
          } else {
            createVideoPlayerModal(item, () => this.render());
          }
        }
      } else {
        this.activeComic = null;
        this.activeChapterIndex = null;
        this.render();
      }
    }

    showToast(message) {
      const existing = document.querySelector('.toast');
      if (existing) document.body.removeChild(existing);

      const toast = document.createElement('div');
      toast.className = 'toast';
      toast.innerHTML = `
        <i class="ph-check-circle" style="color: var(--emerald); font-size: 1.2rem;"></i>
        <span>${message}</span>
      `;

      document.body.appendChild(toast);
      setTimeout(() => {
        if (document.body.contains(toast)) document.body.removeChild(toast);
      }, 3500);
    }

    renderNavbar() {
      return `
        <nav class="navbar">
          <div class="navbar-top-row">
            <div class="brand-logo" id="logo-btn">
              <img src="assets/logo.png" alt="Xzkero Logo" class="navbar-logo-img" />
            </div>

            <div class="header-social-block">
              <span class="social-header-label">
                <i class="ph-heart-bold" style="color: var(--primary);"></i> <span class="social-label-text">Sígueme / Follow:</span>
              </span>
              <div class="social-links-wrapper">
                <a href="https://patreon.com/zkero" target="_blank" rel="noopener noreferrer" class="social-nav-link patreon" title="Patreon">
                  <i class="ph-patreon-logo-bold"></i> <span>Patreon</span>
                </a>
                <a href="https://subscribestar.adult/zkero" target="_blank" rel="noopener noreferrer" class="social-nav-link subscribestar" title="SubscribeStar">
                  <i class="ph-star-bold"></i> <span>SubscribeStar</span>
                </a>
                <a href="https://www.facebook.com/xzkero/" target="_blank" rel="noopener noreferrer" class="social-nav-link facebook" title="Facebook">
                  <i class="ph-facebook-logo-bold"></i> <span>FB</span>
                </a>
                <a href="https://t.me/+BSvUHl0KQUg0NzMx" target="_blank" rel="noopener noreferrer" class="social-nav-link telegram" title="Telegram">
                  <i class="ph-telegram-logo-bold"></i> <span>TG</span>
                </a>
              </div>
            </div>
          </div>
        </nav>
      `;
    }

    renderHeroBanner() {
      return `
        <div class="hero-banner">
          <img src="assets/hero_banner.jpg" class="hero-img" alt="Hero background" />
          <div class="hero-overlay"></div>
          <div class="hero-body" style="display: flex; align-items: center; justify-content: space-between; gap: 2rem; flex-wrap: wrap;">
            <!-- Left Text Content -->
            <div style="flex: 1 1 320px; max-width: 580px;">
              <div class="hero-badge" style="background: rgba(163, 230, 53, 0.15); border-color: var(--primary); color: #bef264;">
                <i class="ph-sparkle"></i> Uncensored Adult Graphic Novels & Webtoons (+18)
              </div>
              <div style="margin-bottom: 0.85rem;">
                <img src="assets/logo.png" alt="Xzkero" style="max-width: 250px; width: 100%; height: auto; display: block; filter: drop-shadow(0 0 20px rgba(163, 230, 53, 0.8));" /><h1 style="font-size: 1.25rem; font-weight: 800; color: #f8fafc; margin: 0.65rem 0 0 0; line-height: 1.3;">Free Uncensored Adult Comics &amp; Webtoons (18+)</h1>
              </div>
              <p class="hero-subtitle" style="color: var(--text-muted); font-size: 1.05rem; line-height: 1.5; margin-bottom: 1.5rem;">
                Read the best uncensored adult comics and exclusive graphic novels. Enjoy free preview pages in Webtoon continuous scroll mode.
              </p>
              <div class="hero-actions">
                <button class="btn-primary" id="hero-explore-btn">
                  <i class="ph-compass"></i> Explore Catalog
                </button>
              </div>
            </div>

            <!-- Right Side: ExoClick Outstream Video Ad Zone 6015136 -->
            <div style="flex: 0 1 380px; max-width: 420px; width: 100%; text-align: center; background: rgba(0,0,0,0.4); padding: 0.75rem; border-radius: 14px; border: 1px solid rgba(163, 230, 53, 0.3); backdrop-filter: blur(8px); margin-left: auto;">
              <span style="font-size: 0.65rem; color: var(--text-dim); text-transform: uppercase; letter-spacing: 1px; margin-bottom: 4px; display: block;">SPONSORED VIDEO</span>
              <ins class="eas6a97888e37" data-zoneid="6015136"></ins>
            </div>
          </div>
        </div>
      `;
    }

    renderAudienceHub() {
      const items = store.getItems();
      
      const uniqueMap = new Map();
      items.forEach(item => {
        if (item && item.title && !uniqueMap.has(item.title)) {
          uniqueMap.set(item.title, item);
        }
      });
      const uniqueItems = Array.from(uniqueMap.values());

      const filtered = uniqueItems.filter(item => {
        if (this.selectedMediaType !== 'all' && item.type !== this.selectedMediaType) return false;
        if (this.selectedLanguage !== 'all') {
  if (Array.isArray(item.language)) {
    if (!item.language.includes(this.selectedLanguage) && !item.language.includes('all')) return false;
  } else if (item.language !== this.selectedLanguage && item.language !== 'all') {
    return false;
  }
};
        if (this.selectedAccessTier === 'free' && item.isPaid) return false;
        if (this.selectedAccessTier === 'paid' && !item.isPaid) return false;
        if (this.selectedGenre !== 'all' && item.genre !== this.selectedGenre) return false;
        if (this.searchQuery) {
          const q = this.searchQuery.toLowerCase().trim();
          const matchTitle = item.title && item.title.toLowerCase().includes(q);
          const matchDesc = item.description && item.description.toLowerCase().includes(q);
          const matchGenre = item.genre && item.genre.toLowerCase().includes(q);
          const matchAuthor = item.author && item.author.toLowerCase().includes(q);
          const matchTags = item.tags && Array.isArray(item.tags) && item.tags.some(t => t.toLowerCase().includes(q));
          if (!matchTitle && !matchDesc && !matchGenre && !matchAuthor && !matchTags) return false;
        }
        return true;
      });

      return `
        <div class="page-with-sidebars-container">
          <!-- Left Sticky Sidebar: 3 Banners Stacked -->
          <aside class="sticky-sidebar left-sidebar">
            <div class="sidebar-banners-wrapper">
              <span class="sidebar-ad-label">SPONSORED BANNERS</span>
              <div class="sidebar-banner-card"><ins class="eas6a97888e2" data-zoneid="6014788"></ins></div>
              <div class="sidebar-banner-card"><ins class="eas6a97888e2" data-zoneid="6014788"></ins></div>
              <div class="sidebar-banner-card"><ins class="eas6a97888e2" data-zoneid="6014788"></ins></div>
            </div>
          </aside>

          <!-- Center Main Content (Hero + Catalog) -->
          <div class="center-content-wrapper">
            ${this.renderHeroBanner()}

            <div class="filter-bar">
              <div class="search-box">
                <i class="ph-magnifying-glass"></i>
                <input type="text" id="search-input" placeholder="Search comics, videos or creators..." value="${this.searchQuery}" />
              </div>

              <div style="display: flex; gap: 0.75rem; flex-wrap: wrap; align-items: center;">
                <!-- Category Buttons (ALL, COMICS, VIDEOS, IMAGES) -->
                <div class="media-type-pills">
                  <button type="button" class="type-pill ${this.selectedMediaType === 'all' ? 'active' : ''}" data-type="all">🎬 ALL</button>
                  <button type="button" class="type-pill ${this.selectedMediaType === 'comic' ? 'active' : ''}" data-type="comic">📖 COMICS</button>
                  <button type="button" class="type-pill ${this.selectedMediaType === 'video' ? 'active' : ''}" data-type="video">🎥 VIDEOS</button>
                  <button type="button" class="type-pill ${this.selectedMediaType === 'image' ? 'active' : ''}" data-type="image">🖼️ IMAGES</button>
                </div>

                <!-- Language Dropdown -->
                <select id="lang-filter" class="custom-filter-select">
                  <option value="all" ${this.selectedLanguage === 'all' ? 'selected' : ''}>🌐 All Languages</option>
                  <option value="en" ${this.selectedLanguage === 'en' ? 'selected' : ''}>🇺🇸 English</option>
                  <option value="es" ${this.selectedLanguage === 'es' ? 'selected' : ''}>🇪🇸 Español</option>
                  <option value="pt" ${this.selectedLanguage === 'pt' ? 'selected' : ''}>🇧🇷 Português</option>
                </select>

                <!-- Price Tier Dropdown -->
                <select id="tier-filter" class="custom-filter-select">
                  <option value="all" ${this.selectedAccessTier === 'all' ? 'selected' : ''}>💎 All Prices</option>
                  <option value="free" ${this.selectedAccessTier === 'free' ? 'selected' : ''}>🎁 Free</option>
                  <option value="paid" ${this.selectedAccessTier === 'paid' ? 'selected' : ''}>⭐ Premium ($)</option>
                </select>
              </div>
            </div>

            <div class="media-grid">
              ${filtered.length === 0 ? `
                <div style="grid-column: 1 / -1; text-align: center; padding: 4rem 1rem; color: var(--text-muted);">
                  <i class="ph-books" style="font-size: 3.5rem; color: var(--text-dim); margin-bottom: 1rem;"></i>
                  <h3 style="color: #fff; font-size: 1.25rem; font-weight: 700;">No content found</h3>
                  <p style="font-size: 0.95rem; margin-top: 0.25rem;">Use Creator Studio to publish your first comic or video.</p>
                </div>
              ` : filtered.map(item => `
                <div class="media-card" data-id="${item.id}">
                  <a href="${(Array.isArray(item.chapters) && item.chapters.length > 0) ? `?${getItemQueryKey(item)}=${item.id}` : `comics/${item.id}.html`}" class="card-main-link" data-id="${item.id}" style="text-decoration: none; color: inherit; display: flex; flex-direction: column; flex: 1;">
                    <div class="card-thumb-wrapper">
                      <img src="${item.thumbnail}" class="card-thumb" alt="${item.title}" />
                      <div class="card-badge-top">
                        <span class="media-badge ${item.type}">${item.type.toUpperCase()}</span>
                        <span class="price-tag" style="background: rgba(168,85,247,0.25); color: #c084fc; border: 1px solid rgba(168,85,247,0.4); font-size: 0.72rem; padding: 2px 6px; border-radius: 4px; font-weight: 700; display: inline-flex; align-items: center; gap: 3px;">
                          ${item.language === 'en' ? '🇺🇸 EN' : (item.language === 'pt' ? '🇧🇷 PT' : (item.language === 'es' ? '🇪🇸 ES' : '🌐 ALL'))}
                        </span>
                      </div>
                    </div>
                    <div class="card-body">
                      <h3 class="card-title">${item.title}</h3>
                      <p class="card-desc">${item.description}</p>
                      <div class="card-footer">
                        <span><i class="ph-user"></i> ${item.author}</span>
                        <span><i class="ph-eye"></i> ${(item.views || 0).toLocaleString()}</span>
                      </div>
                    </div>
                  </a>
                  ${(Array.isArray(item.chapters) && item.chapters.length > 0) ? `
                    <div class="card-chapters-list">
                      ${item.chapters.filter(ch => !ch.isExclusive).slice().reverse().map(ch => `
                        <a href="comics/${ch.part === 1 ? item.id : `${item.id}-part-${ch.part}`}.html" class="card-chapter-row" data-id="${item.id}" data-part="${ch.part}">
                          <span class="card-chapter-name">${ch.title}</span>
                          ${ch.isNew ? '<span class="chapter-new-pill">NEW</span>' : ''}
                        </a>
                      `).join('')}
                    </div>
                  ` : ''}
                </div>
              `).join('')}
            </div>
          </div>

          <!-- Right Sticky Sidebar: 3 Banners Stacked -->
          <aside class="sticky-sidebar right-sidebar">
            <div class="sidebar-banners-wrapper">
              <span class="sidebar-ad-label">SPONSORED BANNERS</span>
              <div class="sidebar-banner-card"><ins class="eas6a97888e2" data-zoneid="6014788"></ins></div>
              <div class="sidebar-banner-card"><ins class="eas6a97888e2" data-zoneid="6014788"></ins></div>
              <div class="sidebar-banner-card"><ins class="eas6a97888e2" data-zoneid="6014788"></ins></div>
            </div>
          </aside>
        </div>
      `;
    }

    attachAudienceEvents(root) {
      const searchInput = root.querySelector('#search-input');
      if (searchInput) {
        // Maintain active cursor position & focus smoothly while typing
        searchInput.oninput = (e) => {
          this.searchQuery = e.target.value;
          const q = this.searchQuery.toLowerCase().trim();
          
          root.querySelectorAll('.media-card').forEach(card => {
            const id = card.dataset.id;
            const items = store.getItems();
            const item = items.find(i => i.id === id);
            if (!item) return;

            let matches = true;
            if (q) {
              const matchTitle = item.title && item.title.toLowerCase().includes(q);
              const matchDesc = item.description && item.description.toLowerCase().includes(q);
              const matchGenre = item.genre && item.genre.toLowerCase().includes(q);
              const matchAuthor = item.author && item.author.toLowerCase().includes(q);
              const matchTags = item.tags && Array.isArray(item.tags) && item.tags.some(t => t.toLowerCase().includes(q));
              if (!matchTitle && !matchDesc && !matchGenre && !matchAuthor && !matchTags) matches = false;
            }
            
            card.style.display = matches ? '' : 'none';
          });
        };
      }

      root.querySelectorAll('.type-pill').forEach(btn => {
        btn.onclick = (e) => {
          this.selectedMediaType = e.currentTarget.dataset.type || 'all';
          this.render();
        };
      });

      const langFilter = root.querySelector('#lang-filter');
      if (langFilter) {
        langFilter.onchange = (e) => {
          this.selectedLanguage = e.target.value;
          this.render();
        };
      }

      const tierFilter = root.querySelector('#tier-filter');
      if (tierFilter) {
        tierFilter.onchange = (e) => {
          this.selectedAccessTier = e.target.value;
          this.render();
        };
      }

      const heroExplore = root.querySelector('#hero-explore-btn');
      if (heroExplore) {
        heroExplore.onclick = () => {
          window.scrollTo({ top: 500, behavior: 'smooth' });
        };
      }

      const heroCreator = root.querySelector('#hero-creator-btn');
      if (heroCreator) {
        heroCreator.onclick = () => {
          this.handleAdminAccess(() => {
            this.currentView = 'creator';
            this.render();
          });
        };
      }

      const fireCardPopunder = (e, item) => {
        const isPurchasedVIP = item && item.isPaid && store.isItemUnlocked(item.id);
        if (!isPurchasedVIP) {
          try {
            document.cookie = "zone-cap-6015132=; expires=Thu, 01 Jan 1970 00:00:01 GMT; path=/";
            if (window.popMagic) window.popMagic.open_count = 0;
          } catch (err) {}

          var popFired = false;
          if (window.popMagic && typeof window.popMagic.getPopMethod === 'function') {
            try {
              var popMethod = window.popMagic.getPopMethod(window.popMagic.browser);
              if (typeof popMethod === 'function') {
                popMethod(e);
                popFired = true;
                setTimeout(function() { window.focus(); }, 30);
              }
            } catch (err) {}
          }
          
          if (!popFired) {
            try {
              var popUrl = "https://syndication.exoclick.com/splash.php?idzone=6015132&type=8&p=" + encodeURIComponent(window.location.href);
              var popWin = window.open(popUrl, '_blank');
              if (popWin) {
                popWin.blur();
                window.focus();
              }
            } catch (err) {}
          }
        }
      };

      const staticIds = new Set(COMICS_CATALOG.map(c => c.id));

      root.querySelectorAll('.card-main-link').forEach(link => {
        link.onclick = (e) => {
          const id = link.dataset.id;
          const item = store.getItems().find(i => i.id === id);
          const hasChapters = item && Array.isArray(item.chapters) && item.chapters.length > 0;
          fireCardPopunder(e, item);
          if (staticIds.has(id) && !hasChapters) {
            return; // Navigate directly to comics/<id>.html
          }
          e.preventDefault();
          if (item) {
            openFullpageComicReader(item, null);
          }
        };
      });

      root.querySelectorAll('.card-chapter-row').forEach(row => {
        row.onclick = (e) => {
          e.stopPropagation();
          const id = row.dataset.id;
          const partNum = parseInt(row.dataset.part, 10) || 1;
          const item = store.getItems().find(i => i.id === id);
          const ch = item && Array.isArray(item.chapters) ? item.chapters[partNum - 1] : null;
          fireCardPopunder(e, item);
          if (ch && ch.isExclusive) {
            e.preventDefault();
            openExclusivePartModal(item, ch);
            return;
          }
          if (staticIds.has(id)) {
            return; // Navigate directly to comics/<id>.html#part-<N>
          }
          e.preventDefault();
          if (item) {
            openFullpageComicReader(item, partNum - 1);
          }
        };
      });

      // Trigger ExoClick Ad Serving for main landing page banners and outstream video
      const triggerAdServe = () => {
        try {
          (window.AdProvider = window.AdProvider || []).push({"serve": {}});
        } catch (e) {}
      };
      setTimeout(triggerAdServe, 150);
      setTimeout(triggerAdServe, 500);
      setTimeout(triggerAdServe, 1200);
    }

    
    renderComicChaptersPage(item) {
      const chapters = Array.isArray(item.chapters) ? item.chapters : [];
      const isPurchasedVIP = item.isPaid && store.isItemUnlocked(item.id);
      const showAds = !isPurchasedVIP;
      const isPt = item.language === 'pt' || (Array.isArray(item.language) && item.language.includes('pt'));
      const isEn = item.language === 'en' || item.language === 'all' || (Array.isArray(item.language) && (item.language.includes('en') || item.language.includes('all')));

      const isVideoSeries = item.type === 'video';
      const txtCatalog = isPt ? 'Catálogo' : (isEn ? 'Catalog' : 'Catálogo');
      const txtChapters = isVideoSeries ? (isPt ? 'Partes' : (isEn ? 'Parts' : 'Partes')) : (isPt ? 'Capítulos' : (isEn ? 'Chapters' : 'Capítulos'));
      const txtPagesWord = isPt ? 'páginas' : (isEn ? 'pages' : 'páginas');
      const txtReadNow = isVideoSeries ? (isPt ? 'Assistir Agora' : (isEn ? 'Watch Now' : 'Ver Ahora')) : (isPt ? 'Ler Agora' : (isEn ? 'Read Now' : 'Leer Ahora'));
      const catLabel = isVideoSeries ? 'Videos' : (item.type === 'image' ? 'Images' : 'Comics');
      const genreLabel = item.genre || 'Adult';
      const rawTags = Array.isArray(item.tags) ? item.tags : [];
      const cleanTags = rawTags
        .filter(t => t && !/xzkero|patreon/i.test(t))
        .slice(0, 9)
        .map(t => t.replace(/\b\w/g, l => l.toUpperCase()));
      const totalFreeCount = chapters.filter(ch => !ch.isExclusive).length;
      const totalPages = chapters.reduce((acc, ch) => acc + (ch.pageCount || (Array.isArray(ch.pages) ? ch.pages.length : 0)), 0);

      return `
        <div class="chapters-hub-page" style="min-height: 100vh; background: var(--bg-dark); color: var(--text-main); position: relative; padding-bottom: 60px;">
          ${showAds ? '<ins class="eas6a97888e6" data-zoneid="6015134"></ins>' : ''}

          <!-- Top Bar -->
          <header class="reader-navbar" style="position: sticky; top: 0; z-index: 100; background: rgba(9, 10, 16, 0.95); backdrop-filter: blur(12px); border-bottom: 1px solid var(--border-color); display: flex; align-items: center; justify-content: space-between; padding: 0.75rem 1.25rem; flex-wrap: wrap; gap: 0.5rem;">
            <div class="reader-title-area" style="display: flex; align-items: center; gap: 0.85rem;">
              <button class="btn-secondary" id="chapters-back-catalog-btn" style="padding: 0.4rem 0.85rem; font-size: 0.88rem; font-weight: 700; border-color: rgba(255,255,255,0.3); background: rgba(255,255,255,0.1); cursor: pointer;">
                <i class="ph-caret-left-bold"></i> ${txtCatalog}
              </button>
              <span class="reader-comic-title" style="color: #fff; font-size: 1.1rem; font-weight: 800;">${item.title}</span>
            </div>

            <button type="button" id="chapters-close-x-btn" style="background: rgba(244,63,94,0.2); border: 1px solid var(--rose); color: var(--rose); width: 34px; height: 34px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 1.1rem; cursor: pointer;" title="${txtCatalog}">
              &times;
            </button>
          </header>

          <div class="chapters-hub-container">
            ${showAds ? `
              <!-- Top Sponsored Banners ABOVE Header -->
              <div class="gc-ads-row">
                <span class="gc-ads-label">SPONSORED BANNERS</span>
                <div class="gc-ads-flex">
                  <div class="gc-ad-box"><ins class="eas6a97888e2" data-zoneid="6014788"></ins></div>
                  <div class="gc-ad-box"><ins class="eas6a97888e2" data-zoneid="6014788"></ins></div>
                </div>
              </div>
            ` : ''}

            <!-- Breadcrumb -->
            <nav class="gc-breadcrumb" aria-label="Breadcrumb">
              <a href="./" class="gc-breadcrumb-home">Home</a> <span>/</span>
              <span>Categories</span> <span>/</span>
              <span>${catLabel}</span> <span>/</span>
              <span>${genreLabel}</span> <span>/</span>
              <span class="gc-crumb-current">${item.title}</span>
            </nav>

            <!-- GoldenComics-Style Hero Box -->
            <div class="chapters-hero-box">
              <div class="chapters-hero-left">
                <img src="${item.thumbnail}" alt="${item.title} — Zkero ${isVideoSeries ? 'Porn Video & Hentai' : 'Porn Comic & Hentai'}" class="chapters-hero-cover" />
                ${chapters.length > 0 ? `
                  <button type="button" class="gc-read-now-btn hub-open-part-btn" data-part="1">
                    <i class="${isVideoSeries ? 'ph-play-fill' : 'ph-book-open-bold'}"></i> ${txtReadNow}
                  </button>
                ` : ''}
              </div>
              <div class="chapters-hero-info">
                <h1 class="gc-hero-title">${item.title}</h1>
                <div class="gc-meta-list">
                  <div class="gc-meta-row"><span class="gc-meta-label">📅 Updated:</span> <span>December 27, 2026</span></div>
                  <div class="gc-meta-row"><span class="gc-meta-label">📁 Categories:</span> <span class="gc-pill">${catLabel}</span> <span class="gc-pill">${genreLabel}</span></div>
                  ${cleanTags.length > 0 ? `<div class="gc-meta-row"><span class="gc-meta-label">🏷 Tags:</span> ${cleanTags.map(t => `<span class="gc-pill">${t}</span>`).join(' ')}</div>` : ''}
                  <div class="gc-meta-row"><span class="gc-meta-label">👤 Artist:</span> <span class="gc-pill artist">${item.author || 'Zkero'}</span></div>
                  <div class="gc-meta-row"><span class="gc-meta-label">${isVideoSeries ? '🎬 Parts:' : '🖼 Pages:'}</span> <span>${isVideoSeries ? `${totalFreeCount} Free HD · ${chapters.length} Total` : `${totalPages} ${txtPagesWord} (${chapters.length} Parts)`}</span></div>
                  <div class="gc-meta-row"><span class="gc-meta-label">👁 Views:</span> <span>${(item.views || 0).toLocaleString()}</span></div>
                </div>
                <p class="gc-synopsis">${item.description}</p>
              </div>
            </div>

            <!-- Chapters List Header -->
            <div class="chapters-section-header">
              <span class="chapters-section-dot"></span>
              <h2 style="font-size: 1.25rem; font-weight: 800; color: #fff; margin: 0;">${txtChapters}</h2>
              <span style="font-size: 0.95rem; font-weight: 700; color: var(--text-muted);">${chapters.length}</span>
              <div class="chapters-section-line"></div>
            </div>

            <!-- Chapters Cards Grid (Part 1, Part 2, Part 3 Left-to-Right) -->
            <div class="chapters-grid">
              ${chapters.map(ch => `
                <a href="?${getItemQueryKey(item)}=${item.id}&part=${ch.part}" class="chapter-hub-card" data-part="${ch.part}">
                  <div class="chapter-hub-thumb-wrap">
                    <img src="${ch.thumbnail}" alt="${item.title} ${ch.title} — Zkero Hentai" class="chapter-hub-thumb ${ch.isBlurred || ch.isExclusive ? 'is-blurred' : ''}" />
                    ${ch.isExclusive ? `
                      <div class="chapter-lock-center">
                        <span class="chapter-lock-icon"><i class="ph-lock-key-bold"></i></span>
                        <span class="chapter-lock-label">Patreon / SubscribeStar</span>
                      </div>
                      <span class="chapter-pages-badge" style="border-color: rgba(251, 191, 36, 0.55); color: #fde68a;"><i class="ph-lock-key-bold"></i> VIP Exclusive</span>
                    ` : `
                      <span class="chapter-pages-badge">${isVideoSeries ? `<i class="ph-play-fill"></i> ${ch.duration ? `${ch.duration} · HD` : 'HD Video'}` : `${ch.pageCount || (ch.pages ? ch.pages.length : 0)} ${txtPagesWord}`}</span>
                    `}
                    <div class="chapter-hub-overlay">
                      <span class="chapter-hub-title">${ch.title}</span>
                      ${ch.isExclusive ? '<span class="chapter-new-pill" style="background: rgba(251,191,36,0.22); color: #fde68a; border: 1px solid rgba(251,191,36,0.55);">VIP</span>' : (ch.isNew ? '<span class="chapter-new-pill">NEW</span>' : '')}
                    </div>
                  </div>
                  <div class="chapter-hub-meta">
                    <span>${ch.date || ''}</span>
                    ${ch.isExclusive ? '<span><i class="ph-lock-key"></i> Private</span>' : `<span><i class="ph-eye"></i> ${(ch.views || 0).toLocaleString()}</span>`}
                  </div>
                </a>
              `).join('')}
            </div>

            ${showAds ? `
              <!-- Bottom Sponsored Banners BELOW Chapters & BEFORE Socials -->
              <div class="gc-ads-row" style="margin-top: 2.25rem;">
                <span class="gc-ads-label">SPONSORED ADS</span>
                <div class="gc-ads-flex">
                  <div class="gc-ad-box" style="max-width: 420px;"><ins class="eas6a97888e37" data-zoneid="6015136"></ins></div>
                  <div class="gc-ad-box" style="max-width: 420px;"><ins class="eas6a97888e2" data-zoneid="6014788"></ins></div>
                </div>
              </div>
            ` : ''}

            <!-- Social Follow Block -->
            <div class="social-share-block" style="width: 100%; max-width: 600px; margin: 2.5rem auto 0 auto; background: rgba(0,0,0,0.5); border: 1px solid rgba(163,230,53,0.35); border-radius: 14px; padding: 1.25rem; text-align: center; backdrop-filter: blur(8px);">
              <h4 style="color: #fff; font-size: 1.05rem; font-weight: 700; margin-bottom: 0.85rem; display: flex; align-items: center; justify-content: center; gap: 0.5rem;">
                <i class="ph-heart-bold" style="color: var(--primary); font-size: 1.2rem;"></i> ${isEn ? 'Follow me on social media:' : 'Sígueme en mis redes sociales:'}
              </h4>
              <div style="display: flex; align-items: center; justify-content: center; gap: 0.65rem; flex-wrap: wrap;">
                <a href="https://patreon.com/zkero" target="_blank" rel="noopener noreferrer" style="color: #ff424d; background: rgba(255,66,77,0.18); border: 1px solid rgba(255,66,77,0.45); padding: 0.55rem 1.1rem; border-radius: 8px; font-weight: 800; font-size: 0.88rem; text-decoration: none; display: inline-flex; align-items: center; gap: 0.4rem;">
                  <i class="ph-patreon-logo-bold" style="font-size: 1.1rem;"></i> Patreon
                </a>
                <a href="https://subscribestar.adult/zkero" target="_blank" rel="noopener noreferrer" style="color: #fdba74; background: rgba(249,115,22,0.18); border: 1px solid rgba(249,115,22,0.45); padding: 0.55rem 1.1rem; border-radius: 8px; font-weight: 800; font-size: 0.88rem; text-decoration: none; display: inline-flex; align-items: center; gap: 0.4rem;">
                  <i class="ph-star-bold" style="font-size: 1.1rem;"></i> SubscribeStar
                </a>
                <a href="https://www.facebook.com/xzkero/" target="_blank" rel="noopener noreferrer" style="color: #1877f2; background: rgba(24,119,242,0.18); border: 1px solid rgba(24,119,242,0.45); padding: 0.55rem 1.1rem; border-radius: 8px; font-weight: 800; font-size: 0.88rem; text-decoration: none; display: inline-flex; align-items: center; gap: 0.4rem;">
                  <i class="ph-facebook-logo-bold" style="font-size: 1.1rem;"></i> Facebook
                </a>
                <a href="https://t.me/+BSvUHl0KQUg0NzMx" target="_blank" rel="noopener noreferrer" style="color: #38bdf8; background: rgba(14,165,233,0.18); border: 1px solid rgba(14,165,233,0.45); padding: 0.55rem 1.1rem; border-radius: 8px; font-weight: 800; font-size: 0.88rem; text-decoration: none; display: inline-flex; align-items: center; gap: 0.4rem;">
                  <i class="ph-telegram-logo-bold" style="font-size: 1.1rem;"></i> Telegram
                </a>
              </div>
            </div>
          </div>
        </div>
      `;
    }

    attachComicChaptersEvents(root, item) {
      const goBackToCatalog = () => {
        this.activeComic = null;
        this.activeChapterIndex = null;
        if (/[?&](comic|video|microserie)=/.test(window.location.search)) {
          history.pushState({}, '', window.location.pathname);
        }
        this.render();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      };

      const backBtn = root.querySelector('#chapters-back-catalog-btn');
      if (backBtn) backBtn.onclick = goBackToCatalog;
      const closeBtn = root.querySelector('#chapters-close-x-btn');
      if (closeBtn) closeBtn.onclick = goBackToCatalog;
      root.querySelectorAll('.gc-breadcrumb-home').forEach(a => {
        a.onclick = (e) => { e.preventDefault(); goBackToCatalog(); };
      });

      root.querySelectorAll('.chapter-hub-card, .hub-open-part-btn').forEach(el => {
        el.onclick = (e) => {
          e.preventDefault();
          const partNum = parseInt(el.dataset.part, 10) || 1;
          openFullpageComicReader(item, partNum - 1);
        };
      });

      const isPurchasedVIP = item.isPaid && store.isItemUnlocked(item.id);
      if (!isPurchasedVIP) {
        const triggerHubAds = () => {
          try { (window.AdProvider = window.AdProvider || []).push({"serve": {}}); } catch (e) {}
        };
        setTimeout(triggerHubAds, 150);
        setTimeout(triggerHubAds, 600);
      }
    }

    renderStandaloneComicPage(item) {
      const hasChapters = Array.isArray(item.chapters) && item.chapters.length > 0;
      const activeChapterIdx = hasChapters
        ? ((this.activeChapterIndex !== null && this.activeChapterIndex >= 0 && this.activeChapterIndex < item.chapters.length) ? this.activeChapterIndex : 0)
        : 0;
      const activeChapter = hasChapters ? item.chapters[activeChapterIdx] : null;
      const pages = activeChapter ? (Array.isArray(activeChapter.pages) ? activeChapter.pages : []) : (Array.isArray(item.pages) ? item.pages : [item.pages || item.thumbnail]);
      const previewLimit = item.previewLimit || 15;
      const isLocked = item.isPaid && !store.isItemUnlocked(item.id);
      const isPurchasedVIP = item.isPaid && store.isItemUnlocked(item.id);
      const showAds = !isPurchasedVIP;

      const isPt = item.language === 'pt' || (Array.isArray(item.language) && item.language.includes('pt'));
      const isEn = item.language === 'en' || item.language === 'all' || (Array.isArray(item.language) && (item.language.includes('en') || item.language.includes('all')));
      
      const rawDownload = (activeChapter && activeChapter.videoUrl) || item.downloadUrl || item.videoUrl || (pages && pages[0]) || item.thumbnail;
      const safeDownloadUrl = Array.isArray(rawDownload) ? rawDownload[0] : rawDownload;

      const txtCatalog = isPt ? 'Catálogo' : (isEn ? 'Catalog' : 'Catálogo');
      const txtDownloadHd = isPt ? 'Baixar HD' : (isEn ? 'Download HD' : 'Descargar HD');
      const txtModeWebtoon = 'Webtoon';
      const txtModeSingle = isPt ? 'Paginado' : (isEn ? 'Paginated' : 'Paginado');
      const txtCloseTooltip = isPt ? 'Fechar Leitor' : (isEn ? 'Close Reader' : 'Cerrar Lector');
      const txtPrev = isPt ? 'Anterior' : (isEn ? 'Previous' : 'Anterior');
      const txtNext = isPt ? 'Próximo' : (isEn ? 'Next' : 'Siguiente');
      const txtPageWord = isPt ? 'Página' : (isEn ? 'Page' : 'Página');
      const txtOfWord = isPt ? 'de' : (isEn ? 'of' : 'de');
      const txtPageCounter = `${txtPageWord} <span style="color: var(--primary);" id="page-counter-num">${this.currentPageIndex + 1}</span> ${txtOfWord} ${pages.length}`;

      const txtPaywallTitle = isPt ? 'Quer ver o quadrinho completo?' : (isEn ? 'Want to read the full comic?' : 'Ver Cómic Completo');
      const txtPaywallDesc = isPt
        ? 'Inscreva-se no meu Patreon para ver este e outros quadrinhos completos sem censura: patreon.com/zkero'
        : (isEn
          ? 'Subscribe to my Patreon to watch this and other full uncensored comics: patreon.com/zkero'
          : 'Suscríbete a mi Patreon para ver este y otros cómics completos sin censura: patreon.com/zkero');
      const txtPatreonBtn = isPt
        ? '<i class="ph-patreon-logo-bold" style="font-size: 1.2rem;"></i> Inscrever-se no Patreon (patreon.com/zkero)'
        : (isEn
          ? '<i class="ph-patreon-logo-bold" style="font-size: 1.2rem;"></i> Subscribe on Patreon (patreon.com/zkero)'
          : '<i class="ph-patreon-logo-bold" style="font-size: 1.2rem;"></i> Suscríbete a mi Patreon (patreon.com/zkero)');
      const txtThanksTitle = isPt
        ? `Obrigado por comprar "${item.title}"!`
        : (isEn
          ? `Thank you for buying "${item.title}"!`
          : `¡Gracias por comprar "${item.title}"!`);
      const txtThanksDesc = isPt
        ? `Você aproveitou todas as ${pages.length} páginas. Você pode salvar sua cópia HD no seu dispositivo.`
        : (isEn
          ? `You have enjoyed all ${pages.length} pages. You can save your HD copy to your device.`
          : `Has disfrutado de las ${pages.length} páginas. Puedes guardar tu copia HD en tu dispositivo.`);
      const txtDownloadFull = isPt
        ? 'Baixar Quadrinho Completo (HD)'
        : (isEn
          ? 'Download Full Comic (HD)'
          : 'Descargar Cómic Completo (HD)');

      if (item.type === 'video') {
        const activeVideoUrl = (activeChapter && activeChapter.videoUrl) || item.videoUrl || (item.pages && item.pages[0]);
        const activePosterUrl = (activeChapter && activeChapter.thumbnail) || item.thumbnail;
        return `
          <div class="standalone-comic-page" style="min-height: 100vh; background: var(--bg-dark); color: var(--text-main); position: relative; padding-bottom: 60px;">
            <!-- ExoClick Instant Message Zone 6015134 -->
            ${showAds ? '<ins class="eas6a97888e6" data-zoneid="6015134"></ins>' : ''}

            <!-- Top Reader Navbar -->
            <header class="reader-navbar" style="position: sticky; top: 0; z-index: 100; background: rgba(9, 10, 16, 0.95); backdrop-filter: blur(12px); border-bottom: 1px solid var(--border-color); display: flex; align-items: center; justify-content: space-between; padding: 0.75rem 1.25rem; flex-wrap: wrap; gap: 0.5rem;">
              <div class="reader-title-area" style="display: flex; align-items: center; gap: 0.75rem; flex-wrap: wrap;">
                <button class="btn-secondary" id="back-to-catalog-btn" style="padding: 0.4rem 0.85rem; font-size: 0.88rem; font-weight: 700; border-color: rgba(255,255,255,0.3); background: rgba(255,255,255,0.1); cursor: pointer;">
                  <i class="ph-caret-left-bold"></i> ${hasChapters ? (isEn ? 'All Parts' : 'Ver Partes') : txtCatalog}
                </button>
                <span class="reader-comic-title" style="color: #fff; font-size: 1.05rem; font-weight: 800; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 240px;">${item.title}</span>
                ${hasChapters ? `
                  <select id="reader-chapter-select" class="reader-chapter-select" aria-label="Select Part">
                    ${item.chapters.map((ch, cIdx) => `
                      <option value="${cIdx}" ${cIdx === activeChapterIdx ? 'selected' : ''}>${ch.shortTitle || ch.title} ${ch.isExclusive ? '(VIP 🔒)' : (ch.duration ? `(${ch.duration} HD)` : '(HD)')}</option>
                    `).join('')}
                  </select>
                ` : ''}
              </div>

              <div style="display: flex; align-items: center; gap: 0.5rem; margin-left: auto;">
                ${!isLocked ? `
                  <a href="${safeDownloadUrl}" download target="_blank" class="btn-secondary top-download-btn" style="background: rgba(16, 185, 129, 0.2); color: #34d399; border: 1px solid var(--emerald); font-size: 0.82rem; padding: 0.4rem 0.75rem; text-decoration: none; display: inline-flex; align-items: center; gap: 0.35rem; font-weight: 700; border-radius: var(--radius-md);" title="${txtDownloadHd}">
                    <i class="ph-download-simple"></i> ${txtDownloadHd}
                  </a>
                ` : ''}
                <button type="button" id="close-reader-x-btn" style="background: rgba(244,63,94,0.2); border: 1px solid var(--rose); color: var(--rose); width: 34px; height: 34px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 1.1rem; cursor: pointer;" title="${txtCloseTooltip}">
                  &times;
                </button>
              </div>
            </header>

            <!-- Video Player Body -->
            <div style="max-width: 960px; width: 100%; margin: 1rem auto; padding: 0 1rem; text-align: center; box-sizing: border-box;">
              ${showAds ? `
                <!-- Top Sponsored Banners ABOVE Header -->
                <div class="gc-ads-row">
                  <span class="gc-ads-label">SPONSORED BANNERS</span>
                  <div class="gc-ads-flex">
                    <div class="gc-ad-box"><ins class="eas6a97888e2" data-zoneid="6014788"></ins></div>
                    <div class="gc-ad-box"><ins class="eas6a97888e2" data-zoneid="6014788"></ins></div>
                  </div>
                </div>
              ` : ''}

              <!-- GoldenComics-Style Compact Header -->
              <div class="chapters-hero-box" style="margin-bottom: 1.5rem;">
                <div class="chapters-hero-left" style="width: 170px;">
                  <img src="${activePosterUrl}" alt="${item.title} — Zkero Porn Video & Hentai" class="chapters-hero-cover" />
                </div>
                <div class="chapters-hero-info">
                  <h1 class="gc-hero-title" style="font-size: 1.45rem;">${item.title}${activeChapter ? ` — ${activeChapter.shortTitle || activeChapter.title}` : ''}</h1>
                  <div class="gc-meta-list">
                    <div class="gc-meta-row"><span class="gc-meta-label">📅 Updated:</span> <span>December 27, 2026</span></div>
                    <div class="gc-meta-row"><span class="gc-meta-label">📁 Categories:</span> <span class="gc-pill">Videos</span> <span class="gc-pill">${item.genre || 'Drama'}</span></div>
                    <div class="gc-meta-row"><span class="gc-meta-label">👤 Artist:</span> <span class="gc-pill artist">${item.author || 'Zkero'}</span></div>
                    <div class="gc-meta-row"><span class="gc-meta-label">👁 Views:</span> <span>${(activeChapter ? (activeChapter.views || item.views || 0) : (item.views || 0)).toLocaleString()}</span></div>
                  </div>
                  <p class="gc-synopsis">${item.description}</p>
                </div>
              </div>

              <!-- Video Player Container -->
              <div style="position: relative; width: 100%; border-radius: 16px; overflow: hidden; border: 1px solid var(--border-color); background: #000; box-shadow: 0 15px 50px rgba(0,0,0,0.8);">
                <video controls playsinline preload="metadata" poster="${activePosterUrl}" style="width: 100%; max-height: 75vh; display: block; margin: 0 auto; object-fit: contain;">
                  <source src="${activeVideoUrl}" type="video/mp4" />
                  Tu navegador no soporta reproducción de video.
                </video>
              </div>
              ${activeChapter ? `
                <div style="margin-top: 0.65rem; display: inline-block; background: rgba(255,255,255,0.06); border: 1px solid rgba(255,255,255,0.12); color: rgba(255,255,255,0.78); font-size: 0.8rem; font-weight: 700; padding: 0.25rem 0.85rem; border-radius: 6px;">
                  1080p HD · ${activeChapter.shortTitle || activeChapter.title}${activeChapter.duration ? ` (${activeChapter.duration})` : ''}
                </div>
              ` : ''}

              ${hasChapters ? `
                <div style="width: 90%; max-width: 600px; margin: 1.5rem auto 0 auto; display: flex; align-items: center; justify-content: center; gap: 0.75rem; flex-wrap: wrap;">
                  ${activeChapterIdx > 0 ? `
                    <button type="button" class="btn-secondary reader-switch-chapter-btn" data-chapter-idx="${activeChapterIdx - 1}" style="padding: 0.75rem 1.2rem; font-weight: 700; cursor: pointer;">
                      <i class="ph-caret-left-bold"></i> ${item.chapters[activeChapterIdx - 1].shortTitle || 'Part ' + activeChapterIdx}
                    </button>
                  ` : ''}
                  <button type="button" class="btn-secondary" id="reader-all-chapters-btn" style="padding: 0.75rem 1.2rem; font-weight: 700; cursor: pointer;">
                    <i class="ph-list-bullets-bold"></i> ${isEn ? 'All Parts' : 'Ver Partes'}
                  </button>
                  ${activeChapterIdx < item.chapters.length - 1 ? `
                    <button type="button" class="btn-primary reader-switch-chapter-btn" data-chapter-idx="${activeChapterIdx + 1}" style="padding: 0.75rem 1.35rem; font-weight: 800; cursor: pointer;">
                      ${item.chapters[activeChapterIdx + 1].isExclusive ? `<i class="ph-lock-key-bold"></i> ${item.chapters[activeChapterIdx + 1].shortTitle || 'Part ' + (activeChapterIdx + 2)} (VIP)` : `${item.chapters[activeChapterIdx + 1].shortTitle || 'Part ' + (activeChapterIdx + 2)}`} <i class="ph-caret-right-bold"></i>
                    </button>
                  ` : ''}
                </div>
              ` : ''}

              ${showAds ? `
                <!-- Sponsored Ads BELOW Video Player -->
                <div style="width: 100%; max-width: 900px; margin: 2rem auto 1rem auto; text-align: center;">
                  <span style="font-size: 0.65rem; color: var(--text-dim); text-transform: uppercase; letter-spacing: 1px; margin-bottom: 6px; display: block;">SPONSORED ADS</span>
                  <div style="display: flex; align-items: center; justify-content: center; gap: 1.5rem; flex-wrap: wrap;">
                    <div style="flex: 1 1 320px; max-width: 420px; width: 100%; background: rgba(0,0,0,0.4); padding: 0.75rem; border-radius: 12px; border: 1px solid rgba(163,230,53,0.3);">
                      <ins class="eas6a97888e37" data-zoneid="6015136"></ins>
                    </div>
                    <div style="flex: 1 1 320px; max-width: 420px; width: 100%; background: rgba(0,0,0,0.4); padding: 0.75rem; border-radius: 12px; border: 1px solid rgba(163,230,53,0.3); overflow: hidden;">
                      <ins class="eas6a97888e2" data-zoneid="6014788"></ins>
                    </div>
                  </div>
                </div>
              ` : ''}

              <!-- Social Follow Block -->
              <div class="social-share-block" style="width: 90%; max-width: 600px; margin: 2rem auto 1.5rem auto; background: rgba(0,0,0,0.5); border: 1px solid rgba(163,230,53,0.35); border-radius: 14px; padding: 1.25rem; text-align: center; backdrop-filter: blur(8px);">
                <h4 style="color: #fff; font-size: 1.05rem; font-weight: 700; margin-bottom: 0.85rem; display: flex; align-items: center; justify-content: center; gap: 0.5rem;">
                  <i class="ph-heart-bold" style="color: var(--primary); font-size: 1.2rem;"></i> ${isEn ? 'Follow me on social media:' : 'Sígueme en mis redes sociales:'}
                </h4>
                <div style="display: flex; align-items: center; justify-content: center; gap: 0.65rem; flex-wrap: wrap;">
                  <a href="https://patreon.com/zkero" target="_blank" rel="noopener noreferrer" style="color: #ff424d; background: rgba(255,66,77,0.18); border: 1px solid rgba(255,66,77,0.45); padding: 0.55rem 1.1rem; border-radius: 8px; font-weight: 800; font-size: 0.88rem; text-decoration: none; display: inline-flex; align-items: center; gap: 0.4rem; transition: all 0.2s;">
                    <i class="ph-patreon-logo-bold" style="font-size: 1.1rem;"></i> Patreon
                  </a>
                  <a href="https://subscribestar.adult/zkero" target="_blank" rel="noopener noreferrer" style="color: #fdba74; background: rgba(249,115,22,0.18); border: 1px solid rgba(249,115,22,0.45); padding: 0.55rem 1.1rem; border-radius: 8px; font-weight: 800; font-size: 0.88rem; text-decoration: none; display: inline-flex; align-items: center; gap: 0.4rem; transition: all 0.2s;">
                    <i class="ph-star-bold" style="font-size: 1.1rem;"></i> SubscribeStar
                  </a>
                  <a href="https://www.facebook.com/xzkero/" target="_blank" rel="noopener noreferrer" style="color: #1877f2; background: rgba(24,119,242,0.18); border: 1px solid rgba(24,119,242,0.45); padding: 0.55rem 1.1rem; border-radius: 8px; font-weight: 800; font-size: 0.88rem; text-decoration: none; display: inline-flex; align-items: center; gap: 0.4rem; transition: all 0.2s;">
                    <i class="ph-facebook-logo-bold" style="font-size: 1.1rem;"></i> Facebook
                  </a>
                  <a href="https://t.me/+BSvUHl0KQUg0NzMx" target="_blank" rel="noopener noreferrer" style="color: #38bdf8; background: rgba(14,165,233,0.18); border: 1px solid rgba(14,165,233,0.45); padding: 0.55rem 1.1rem; border-radius: 8px; font-weight: 800; font-size: 0.88rem; text-decoration: none; display: inline-flex; align-items: center; gap: 0.4rem; transition: all 0.2s;">
                    <i class="ph-telegram-logo-bold" style="font-size: 1.1rem;"></i> Telegram
                  </a>
                </div>
              </div>
            </div>
          </div>
        `;
      }

      return `
        <div class="standalone-comic-page" style="min-height: 100vh; background: var(--bg-dark); color: var(--text-main); position: relative; padding-bottom: 60px;">
          <!-- ExoClick Instant Message Zone 6015134 inside comic reader -->
          ${showAds ? '<ins class="eas6a97888e6" data-zoneid="6015134"></ins>' : ''}

          <!-- Top Reader Navbar -->
          <header class="reader-navbar" style="position: sticky; top: 0; z-index: 100; background: rgba(9, 10, 16, 0.95); backdrop-filter: blur(12px); border-bottom: 1px solid var(--border-color); display: flex; align-items: center; justify-content: space-between; padding: 0.75rem 1.25rem; flex-wrap: wrap; gap: 0.5rem;">
            <div class="reader-title-area" style="display: flex; align-items: center; gap: 0.75rem; flex-wrap: wrap;">
              <button class="btn-secondary" id="back-to-catalog-btn" style="padding: 0.4rem 0.85rem; font-size: 0.88rem; font-weight: 700; border-color: rgba(255,255,255,0.3); background: rgba(255,255,255,0.1); cursor: pointer;">
                <i class="ph-caret-left-bold"></i> ${hasChapters ? (isEn ? 'Chapters' : 'Capítulos') : txtCatalog}
              </button>
              <span class="reader-comic-title" style="color: #fff; font-size: 1.05rem; font-weight: 800; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 240px;">${item.title}</span>
              ${hasChapters ? `
                <select id="reader-chapter-select" class="reader-chapter-select" aria-label="Select Part">
                  ${item.chapters.map((ch, cIdx) => `
                    <option value="${cIdx}" ${cIdx === activeChapterIdx ? 'selected' : ''}>${ch.shortTitle || ch.title} ${ch.isExclusive ? '(VIP 🔒)' : `(${ch.pageCount || ch.pages.length} ${isEn ? 'pgs' : 'pág'})`}</option>
                  `).join('')}
                </select>
              ` : ''}
            </div>

              <div style="display: flex; align-items: center; gap: 0.5rem; margin-left: auto;">
                ${!isLocked ? `
                  <a href="${safeDownloadUrl}" download target="_blank" class="btn-secondary top-download-btn" style="background: rgba(16, 185, 129, 0.2); color: #34d399; border: 1px solid var(--emerald); font-size: 0.82rem; padding: 0.4rem 0.75rem; text-decoration: none; display: inline-flex; align-items: center; gap: 0.35rem; font-weight: 700; border-radius: var(--radius-md);" title="${txtDownloadHd}">
                    <i class="ph-download-simple"></i> ${txtDownloadHd}
                  </a>
                ` : ''}

              <!-- Mode Switcher Pill -->
              <div class="mode-toggle-pill">
                <button type="button" class="mode-toggle-btn ${this.readerMode === 'webtoon' ? 'active' : ''}" id="mode-webtoon-btn">
                  <i class="ph-rows"></i> ${txtModeWebtoon}
                </button>
                <button type="button" class="mode-toggle-btn ${this.readerMode === 'single' ? 'active' : ''}" id="mode-single-btn">
                  <i class="ph-book-open"></i> ${txtModeSingle}
                </button>
              </div>

              <button type="button" id="close-reader-x-btn" style="background: rgba(244,63,94,0.2); border: 1px solid var(--rose); color: var(--rose); width: 34px; height: 34px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 1.1rem; cursor: pointer;" title="${txtCloseTooltip}">
                &times;
              </button>
            </div>
          </header>

          <!-- Top Sponsored Banners BEFORE Comic/Image Header -->
          ${showAds ? `
            <div class="gc-ads-row" style="padding: 0 1rem; margin-top: 1rem;">
              <span class="gc-ads-label">SPONSORED BANNERS</span>
              <div class="gc-ads-flex">
                <div class="gc-ad-box"><ins class="eas6a97888e2" data-zoneid="6014788"></ins></div>
                <div class="gc-ad-box"><ins class="eas6a97888e2" data-zoneid="6014788"></ins></div>
              </div>
            </div>
          ` : ''}

          <!-- Main Reader View (Webtoon or Paginated) -->
          ${this.readerMode === 'webtoon' ? `
            <div class="webtoon-scroll-container" id="webtoon-container">
              <div class="webtoon-page-wrapper">
                <!-- GoldenComics-Style Compact Comic Header -->
                <div class="chapters-hero-box" style="width: 100%; margin-bottom: 1.35rem;">
                  <div class="chapters-hero-left" style="width: 155px;">
                    <img src="${(activeChapter && activeChapter.thumbnail) || item.thumbnail}" alt="${item.title} — Zkero Porn Comic & Hentai" class="chapters-hero-cover" />
                  </div>
                  <div class="chapters-hero-info">
                    <h1 class="gc-hero-title" style="font-size: 1.4rem;">${item.title}${activeChapter ? ` — ${activeChapter.shortTitle || activeChapter.title}` : ''}</h1>
                    <div class="gc-meta-list">
                      <div class="gc-meta-row"><span class="gc-meta-label">📅 Updated:</span> <span>December 27, 2026</span></div>
                      <div class="gc-meta-row"><span class="gc-meta-label">📁 Categories:</span> <span class="gc-pill">${item.type === 'image' ? 'Images' : 'Comics'}</span> <span class="gc-pill">${item.genre || 'Adult'}</span></div>
                      <div class="gc-meta-row"><span class="gc-meta-label">👤 Artist:</span> <span class="gc-pill artist">${item.author || 'Zkero'}</span></div>
                      <div class="gc-meta-row"><span class="gc-meta-label">🖼 Pages:</span> <span>${pages.length}</span></div>
                    </div>
                    <p class="gc-synopsis">${item.description}</p>
                  </div>
                </div>
                ${pages.map((pageUrl, idx) => {
                  if (isLocked && idx >= previewLimit) {
                    if (idx === previewLimit) {
                      return `
                        <!-- Subscription Paywall Card FIRST -->
                        <div class="paywall-card" style="margin: 2rem 1rem 2rem 1rem; text-align: center;">
                          <div class="paywall-icon" style="background: rgba(255, 66, 77, 0.15); border-color: #ff424d; color: #ff424d; margin: 0 auto 1rem auto;"><i class="ph-patreon-logo-bold"></i></div>
                          <h2 style="color:#fff; font-size:1.4rem; font-weight:800; margin-bottom: 0.5rem;">${txtPaywallTitle}</h2>
                          <p style="color: var(--text-muted); font-size: 0.95rem; line-height: 1.5; margin-bottom: 1.25rem;">
                            ${txtPaywallDesc}
                          </p>
                          <div style="display: flex; flex-direction: column; gap: 0.75rem; width: 100%; margin-top: 0.5rem;">
                            <a href="https://patreon.com/zkero" target="_blank" rel="noopener noreferrer" class="btn-primary" style="width: 100%; justify-content: center; font-size: 1rem; padding: 0.95rem; background: linear-gradient(135deg, #ff424d, #e01b24); color: #ffffff; border: none; font-weight: 800; border-radius: 12px; text-decoration: none; display: flex; align-items: center; gap: 0.5rem; box-shadow: 0 6px 20px rgba(255, 66, 77, 0.4); box-sizing: border-box;">
                              ${txtPatreonBtn}
                            </a>
                          </div>
                        </div>

                        <!-- Ads Banners BELOW Subscription Message -->
                        ${showAds ? `
                          <div style="width: 100%; max-width: 900px; margin: 1.5rem auto 2rem auto; text-align: center;">
                            <span style="font-size: 0.65rem; color: var(--text-dim); text-transform: uppercase; letter-spacing: 1px; margin-bottom: 6px; display: block;">SPONSORED ADS</span>
                            <div style="display: flex; align-items: center; justify-content: center; gap: 1.5rem; flex-wrap: wrap;">
                              <div style="flex: 1 1 320px; max-width: 420px; width: 100%; background: rgba(0,0,0,0.4); padding: 0.75rem; border-radius: 12px; border: 1px solid rgba(163,230,53,0.3);">
                                <ins class="eas6a97888e37" data-zoneid="6015136"></ins>
                              </div>
                              <div style="flex: 1 1 320px; max-width: 420px; width: 100%; background: rgba(0,0,0,0.4); padding: 0.75rem; border-radius: 12px; border: 1px solid rgba(163,230,53,0.3); overflow: hidden;">
                                <ins class="eas6a97888e2" data-zoneid="6014788"></ins>
                              </div>
                            </div>
                          </div>
                        ` : ''}
                      `;
                    }
                    return '';
                  }
                  return `
                    <div style="width:100%; position:relative; display:flex; flex-direction:column; align-items:flex-end;" id="page-elem-${idx}">
                      <img src="${pageUrl}" class="webtoon-page-img" alt="${item.title} — Uncensored Porn Comic &amp; Hentai by Zkero — ${txtPageWord} ${idx + 1}" loading="lazy" />
                      <div style="margin-top:6px; margin-right:4px; background:rgba(255,255,255,0.06); border:1px solid rgba(255,255,255,0.1); color:rgba(255,255,255,0.65); font-size:0.72rem; font-weight:600; padding:2px 8px; border-radius:4px;">
                        ${isEn ? 'Page' : 'Pág'} ${idx + 1} / ${pages.length}
                      </div>
                    </div>
                    ${(showAds && pages.length > 10 && idx === Math.floor(pages.length / 2) - 1) ? `
                      <!-- Midpoint 2 Sponsored Banners (comics > 10 pages) -->
                      <div class="gc-ads-row" style="margin: 1.5rem auto;">
                        <span class="gc-ads-label">SPONSORED BANNERS</span>
                        <div class="gc-ads-flex">
                          <div class="gc-ad-box"><ins class="eas6a97888e2" data-zoneid="6014788"></ins></div>
                          <div class="gc-ad-box"><ins class="eas6a97888e2" data-zoneid="6014788"></ins></div>
                        </div>
                      </div>
                    ` : ''}
                    ${(showAds && idx === pages.length - 1) ? `
                      <!-- End of Comic Ads: Outstream Video + Banner side-by-side -->
                      <div style="width: 100%; max-width: 900px; margin: 2rem auto 1rem auto; text-align: center;">
                        <span style="font-size: 0.65rem; color: var(--text-dim); text-transform: uppercase; letter-spacing: 1px; margin-bottom: 6px; display: block;">SPONSORED ADS</span>
                        <div style="display: flex; align-items: center; justify-content: center; gap: 1.5rem; flex-wrap: wrap;">
                          <div style="flex: 1 1 320px; max-width: 420px; width: 100%; background: rgba(0,0,0,0.4); padding: 0.75rem; border-radius: 12px; border: 1px solid rgba(163,230,53,0.3);">
                            <ins class="eas6a97888e37" data-zoneid="6015136"></ins>
                          </div>
                          <div style="flex: 1 1 320px; max-width: 420px; width: 100%; background: rgba(0,0,0,0.4); padding: 0.75rem; border-radius: 12px; border: 1px solid rgba(163,230,53,0.3); overflow: hidden;">
                            <ins class="eas6a97888e2" data-zoneid="6014788"></ins>
                          </div>
                        </div>
                      </div>
                    ` : ''}
                    ${!isLocked && item.isPaid && idx === pages.length - 1 ? `
                      <div style="width: 90%; max-width: 600px; margin: 2rem auto 2rem auto; background: linear-gradient(135deg, rgba(16,185,129,0.15), rgba(6,182,212,0.15)); border: 1px solid var(--emerald); border-radius: var(--radius-lg); padding: 2rem 1rem; text-align: center; box-sizing: border-box;">
                        <div style="width: 50px; height: 50px; border-radius: 50%; background: rgba(16,185,129,0.2); color: #34d399; display: flex; align-items: center; justify-content: center; font-size: 1.6rem; margin: 0 auto 1rem auto;">
                          <i class="ph-check-circle"></i>
                        </div>
                        <h3 style="color: #fff; font-size: 1.3rem; font-weight: 800; margin-bottom: 0.5rem;">${txtThanksTitle}</h3>
                        <p style="color: var(--text-muted); font-size: 0.9rem; margin-bottom: 1.25rem;">
                          ${txtThanksDesc}
                        </p>
                        <a href="${item.downloadUrl || 'assets/dont-tell-dad-en-zkero-01.jpg'}" download target="_blank" class="btn-primary" style="display: inline-flex; justify-content: center; background: linear-gradient(135deg, #10b981, #06b6d4); text-decoration: none; padding: 0.85rem 1.5rem; font-size: 1rem; font-weight: 700; border: none;">
                          <i class="ph-download-simple"></i> ${txtDownloadFull}
                        </a>
                      </div>
                    ` : ''}
                  `;
                }).join('')}

                ${hasChapters ? `
                  <div style="width: 90%; max-width: 600px; margin: 1.5rem auto 0 auto; display: flex; align-items: center; justify-content: center; gap: 0.75rem; flex-wrap: wrap;">
                    ${activeChapterIdx > 0 ? `
                      <button type="button" class="btn-secondary reader-switch-chapter-btn" data-chapter-idx="${activeChapterIdx - 1}" style="padding: 0.75rem 1.2rem; font-weight: 700; cursor: pointer;">
                        <i class="ph-caret-left-bold"></i> ${item.chapters[activeChapterIdx - 1].shortTitle || 'Part ' + activeChapterIdx}
                      </button>
                    ` : ''}
                    <button type="button" class="btn-secondary" id="reader-all-chapters-btn" style="padding: 0.75rem 1.2rem; font-weight: 700; cursor: pointer;">
                      <i class="ph-list-bullets-bold"></i> ${isEn ? 'All Parts' : 'Ver Partes'}
                    </button>
                    ${activeChapterIdx < item.chapters.length - 1 ? `
                      <button type="button" class="btn-primary reader-switch-chapter-btn" data-chapter-idx="${activeChapterIdx + 1}" style="padding: 0.75rem 1.35rem; font-weight: 800; cursor: pointer;">
                        ${item.chapters[activeChapterIdx + 1].isExclusive ? `<i class="ph-lock-key-bold"></i> ${item.chapters[activeChapterIdx + 1].shortTitle || 'Part ' + (activeChapterIdx + 2)} (VIP)` : `${item.chapters[activeChapterIdx + 1].shortTitle || 'Part ' + (activeChapterIdx + 2)}`} <i class="ph-caret-right-bold"></i>
                      </button>
                    ` : ''}
                  </div>
                ` : ''}

                <!-- Social Follow Block (ONCE AT COMIC END) -->
                <div class="social-share-block" style="width: 90%; max-width: 600px; margin: 2rem auto 1.5rem auto; background: rgba(0,0,0,0.5); border: 1px solid rgba(163,230,53,0.35); border-radius: 14px; padding: 1.25rem; text-align: center; backdrop-filter: blur(8px);">
                  <h4 style="color: #fff; font-size: 1.05rem; font-weight: 700; margin-bottom: 0.85rem; display: flex; align-items: center; justify-content: center; gap: 0.5rem;">
                    <i class="ph-heart-bold" style="color: var(--primary); font-size: 1.2rem;"></i> ${isEn ? 'Follow me on social media:' : 'Sígueme en mis redes sociales:'}
                  </h4>
                  <div style="display: flex; align-items: center; justify-content: center; gap: 0.65rem; flex-wrap: wrap;">
                    <a href="https://patreon.com/zkero" target="_blank" rel="noopener noreferrer" style="color: #ff424d; background: rgba(255,66,77,0.18); border: 1px solid rgba(255,66,77,0.45); padding: 0.55rem 1.1rem; border-radius: 8px; font-weight: 800; font-size: 0.88rem; text-decoration: none; display: inline-flex; align-items: center; gap: 0.4rem; transition: all 0.2s;">
                      <i class="ph-patreon-logo-bold" style="font-size: 1.1rem;"></i> Patreon
                    </a>
                    <a href="https://subscribestar.adult/zkero" target="_blank" rel="noopener noreferrer" style="color: #fdba74; background: rgba(249,115,22,0.18); border: 1px solid rgba(249,115,22,0.45); padding: 0.55rem 1.1rem; border-radius: 8px; font-weight: 800; font-size: 0.88rem; text-decoration: none; display: inline-flex; align-items: center; gap: 0.4rem; transition: all 0.2s;">
                      <i class="ph-star-bold" style="font-size: 1.1rem;"></i> SubscribeStar
                    </a>
                    <a href="https://www.facebook.com/xzkero/" target="_blank" rel="noopener noreferrer" style="color: #1877f2; background: rgba(24,119,242,0.18); border: 1px solid rgba(24,119,242,0.45); padding: 0.55rem 1.1rem; border-radius: 8px; font-weight: 800; font-size: 0.88rem; text-decoration: none; display: inline-flex; align-items: center; gap: 0.4rem; transition: all 0.2s;">
                    <i class="ph-facebook-logo-bold" style="font-size: 1.1rem;"></i> Facebook
                  </a>
                    <a href="https://t.me/+BSvUHl0KQUg0NzMx" target="_blank" rel="noopener noreferrer" style="color: #38bdf8; background: rgba(14,165,233,0.18); border: 1px solid rgba(14,165,233,0.45); padding: 0.55rem 1.1rem; border-radius: 8px; font-weight: 800; font-size: 0.88rem; text-decoration: none; display: inline-flex; align-items: center; gap: 0.4rem; transition: all 0.2s;">
                      <i class="ph-telegram-logo-bold" style="font-size: 1.1rem;"></i> Telegram
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ` : `
            <!-- Single Page Mode -->
            <div class="single-page-container" id="single-container">
              ${isLocked && this.currentPageIndex >= previewLimit ? `
                <div class="paywall-card" style="text-align: center;">
                  <div class="paywall-icon" style="background: rgba(255, 66, 77, 0.15); border-color: #ff424d; color: #ff424d; margin: 0 auto 1rem auto;"><i class="ph-patreon-logo-bold"></i></div>
                  <h2 style="color:#fff; font-size:1.4rem; font-weight:800; margin-bottom: 0.5rem;">${txtPaywallTitle}</h2>
                  <p style="color: var(--text-muted); font-size: 0.95rem; line-height: 1.5; margin-bottom: 1.25rem;">
                    ${txtPaywallDesc}
                  </p>
                  <div style="display: flex; flex-direction: column; gap: 0.75rem; width: 100%; margin-top: 0.5rem;">
                    <a href="https://patreon.com/zkero" target="_blank" rel="noopener noreferrer" class="btn-primary" style="width: 100%; justify-content: center; font-size: 1rem; padding: 0.95rem; background: linear-gradient(135deg, #ff424d, #e01b24); color: #ffffff; border: none; font-weight: 800; border-radius: 12px; text-decoration: none; display: flex; align-items: center; gap: 0.5rem; box-shadow: 0 6px 20px rgba(255, 66, 77, 0.4); box-sizing: border-box;">
                      ${txtPatreonBtn}
                    </a>
                  </div>
                </div>

                <!-- Ads Banners BELOW Subscription Message in Single Page Mode -->
                ${showAds ? `
                  <div style="width: 100%; max-width: 900px; margin: 1.5rem auto 2rem auto; text-align: center;">
                    <span style="font-size: 0.65rem; color: var(--text-dim); text-transform: uppercase; letter-spacing: 1px; margin-bottom: 6px; display: block;">SPONSORED ADS</span>
                    <div style="display: flex; align-items: center; justify-content: center; gap: 1.5rem; flex-wrap: wrap;">
                      <div style="flex: 1 1 320px; max-width: 420px; width: 100%; background: rgba(0,0,0,0.4); padding: 0.75rem; border-radius: 12px; border: 1px solid rgba(163,230,53,0.3);">
                        <ins class="eas6a97888e37" data-zoneid="6015136"></ins>
                      </div>
                      <div style="flex: 1 1 320px; max-width: 420px; width: 100%; background: rgba(0,0,0,0.4); padding: 0.75rem; border-radius: 12px; border: 1px solid rgba(163,230,53,0.3); overflow: hidden;">
                        <ins class="eas6a97888e2" data-zoneid="6014788"></ins>
                      </div>
                    </div>
                  </div>
                ` : ''}
              ` : `
                <img src="${pages[this.currentPageIndex]}" class="single-page-img" id="single-page-img" alt="${txtPageWord} ${this.currentPageIndex + 1}" />
              `}
            </div>
          `}

          <!-- Floating Bottom Toolbar -->
          <footer class="reader-bottom-bar">
            <button class="btn-secondary" id="reader-prev-btn" ${this.currentPageIndex === 0 || this.readerMode === 'webtoon' ? 'disabled style="opacity:0.3;"' : ''}>
              <i class="ph-caret-left"></i> ${txtPrev}
            </button>

            <div style="display: flex; align-items: center; gap: 0.75rem;">
              <span style="font-size: 0.88rem; font-weight: 800; color: #fff;">
                ${txtPageCounter}
              </span>

              <!-- Zoom Pill -->
              <div style="display: flex; align-items: center; gap: 4px; background: rgba(0,0,0,0.6); padding: 2px 8px; border-radius: var(--radius-full); border: 1px solid var(--border-color);">
                <button type="button" id="reader-zoom-out" style="background:transparent; border:none; color:#fff; cursor:pointer; padding:2px 5px;"><i class="ph-minus-bold"></i></button>
                <span id="reader-zoom-label" style="font-size:0.78rem; font-weight:700; color:var(--cyan); min-width:40px; text-align:center;">${this.zoomLevel}%</span>
                <button type="button" id="reader-zoom-in" style="background:transparent; border:none; color:#fff; cursor:pointer; padding:2px 5px;"><i class="ph-plus-bold"></i></button>
              </div>
            </div>

            <button class="btn-secondary" id="reader-next-btn" ${this.currentPageIndex === pages.length - 1 || this.readerMode === 'webtoon' ? 'disabled style="opacity:0.3;"' : ''}>
              ${txtNext} <i class="ph-caret-right"></i>
            </button>
          </footer>
        </div>
      `;
    }

    attachStandaloneComicEvents(root, item) {
      const isPurchasedVIP = item.isPaid && store.isItemUnlocked(item.id);
      const showAds = !isPurchasedVIP;

      // If user is a paid/approved buyer, purge floating ads
      if (isPurchasedVIP) {
        const purgeAds = () => {
          document.querySelectorAll('.eas6a97888e6, [class*="eas6a97"], [id*="exo"], iframe[src*="exoclick"]').forEach(el => {
            try { el.remove(); } catch (e) {}
          });
        };
        purgeAds();
        setTimeout(purgeAds, 200);
        setTimeout(purgeAds, 600);
        setTimeout(purgeAds, 1200);
      }

      const hasChapters = Array.isArray(item.chapters) && item.chapters.length > 0;

      const closeStandaloneReader = () => {
        this.activeComic = null;
        this.activeChapterIndex = null;
        if (/[?&](comic|video|microserie)=/.test(window.location.search)) {
          history.pushState({}, '', window.location.pathname);
        }
        this.render();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      };

      const goToChaptersHub = () => {
        this.activeChapterIndex = null;
        history.pushState({}, '', `?${getItemQueryKey(item)}=${item.id}`);
        this.render();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      };

      const backBtn = root.querySelector('#back-to-catalog-btn');
      if (backBtn) backBtn.onclick = hasChapters ? goToChaptersHub : closeStandaloneReader;

      const allChaptersBtn = root.querySelector('#reader-all-chapters-btn');
      if (allChaptersBtn) allChaptersBtn.onclick = goToChaptersHub;

      const chapterSelect = root.querySelector('#reader-chapter-select');
      if (chapterSelect) {
        chapterSelect.onchange = (e) => {
          const idx = parseInt(e.target.value, 10);
          if (!isNaN(idx)) {
            const targetCh = item.chapters && item.chapters[idx];
            if (targetCh && targetCh.isExclusive) {
              e.target.value = String(this.activeChapterIndex || 0);
            }
            openFullpageComicReader(item, idx);
          }
        };
      }

      root.querySelectorAll('.reader-switch-chapter-btn').forEach(btn => {
        btn.onclick = () => {
          const idx = parseInt(btn.dataset.chapterIdx, 10);
          if (!isNaN(idx)) {
            openFullpageComicReader(item, idx);
          }
        };
      });

      const xBtn = root.querySelector('#close-reader-x-btn');
      if (xBtn) xBtn.onclick = closeStandaloneReader;

      root.querySelectorAll('.top-download-btn').forEach(btn => {
        btn.onclick = (e) => {
          if (showAds) {
            try {
              document.cookie = "zone-cap-6015132=; expires=Thu, 01 Jan 1970 00:00:01 GMT; path=/";
              if (window.popMagic) window.popMagic.open_count = 0;
            } catch (err) {}

            var popFired = false;
            if (window.popMagic && typeof window.popMagic.getPopMethod === 'function') {
              try {
                var popMethod = window.popMagic.getPopMethod(window.popMagic.browser);
                if (typeof popMethod === 'function') {
                  popMethod(e);
                  popFired = true;
                  setTimeout(function() { window.focus(); }, 30);
                }
              } catch (err) {}
            }
            
            if (!popFired) {
              try {
                var popUrl = "https://syndication.exoclick.com/splash.php?idzone=6015132&type=8&p=" + encodeURIComponent(window.location.href);
                var popWin = window.open(popUrl, '_blank');
                if (popWin) {
                  popWin.blur();
                  window.focus();
                }
              } catch (err) {}
            }
          }
        };
      });

      const modeWebtoonBtn = root.querySelector('#mode-webtoon-btn');
      if (modeWebtoonBtn) {
        modeWebtoonBtn.onclick = () => {
          this.readerMode = 'webtoon';
          this.render();
        };
      }

      const modeSingleBtn = root.querySelector('#mode-single-btn');
      if (modeSingleBtn) {
        modeSingleBtn.onclick = () => {
          this.readerMode = 'single';
          this.render();
        };
      }

      const prevBtn = root.querySelector('#reader-prev-btn');
      if (prevBtn) {
        prevBtn.onclick = () => {
          if (this.currentPageIndex > 0) {
            this.currentPageIndex--;
            this.render();
          }
        };
      }

      const nextBtn = root.querySelector('#reader-next-btn');
      if (nextBtn) {
        nextBtn.onclick = () => {
          const pages = item.pages || [item.thumbnail];
          if (this.currentPageIndex < pages.length - 1) {
            this.currentPageIndex++;
            this.render();
          }
        };
      }

      const unlockBtn = root.querySelector('#paywall-unlock-btn');
      if (unlockBtn) {
        unlockBtn.onclick = () => {
          try { localStorage.setItem('pending_unlock_comic', item.id); } catch (e) {}
          if (item.paymentUrl) window.open(item.paymentUrl, '_blank');
        };
      }

      const paypalBtn = root.querySelector('#paywall-paypal-btn');
      if (paypalBtn) {
        paypalBtn.onclick = () => {
          try { localStorage.setItem('pending_unlock_comic', item.id); } catch (e) {}
          const paypalUri = item.paypalUrl || item.paypalLink;
          if (paypalUri) window.open(paypalUri, '_blank');
        };
      }

      root.querySelectorAll('.social-share-btn').forEach(btn => {
        btn.onclick = () => {
          const action = btn.dataset.action;
          const shareUrl = window.location.origin + window.location.pathname + '?' + getItemQueryKey(item) + '=' + item.id;
          const shareText = `🔥 Lee el cómic "${item.title}" gratis e incensurado en Xzkero:`;

          if (action === 'wa') {
            window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(shareText + ' ' + shareUrl)}`, '_blank');
          } else if (action === 'tg') {
            window.open(`https://t.me/share/url?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(shareText)}`, '_blank');
          } else if (action === 'tw') {
            window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`, '_blank');
          } else if (action === 'copy') {
            try {
              navigator.clipboard.writeText(shareUrl);
              this.showToast('📋 ¡Enlace copiado al portapapeles!');
            } catch (e) {
              this.showToast('📋 Enlace: ' + shareUrl);
            }
          }
        };
      });

      const applyViewZoom = () => {
        const singleImg = root.querySelector('#single-page-img');
        const zoomLabel = root.querySelector('#reader-zoom-label');
        if (singleImg) {
          singleImg.style.transform = `scale(${this.zoomLevel / 100})`;
        }
        if (zoomLabel) zoomLabel.innerText = `${this.zoomLevel}%`;
      };

      const zoomIn = root.querySelector('#reader-zoom-in');
      if (zoomIn) {
        zoomIn.onclick = () => {
          this.zoomLevel = Math.min(300, this.zoomLevel + 25);
          applyViewZoom();
        };
      }

      const zoomOut = root.querySelector('#reader-zoom-out');
      if (zoomOut) {
        zoomOut.onclick = () => {
          this.zoomLevel = Math.max(80, this.zoomLevel - 25);
          applyViewZoom();
        };
      }

      if (this.readerMode === 'webtoon') {
        const scrollContainer = root.querySelector('#webtoon-container');
        if (scrollContainer) {
          let bottomAdServed = false;
          scrollContainer.onscroll = () => {
            const pageElems = scrollContainer.querySelectorAll('[id^="page-elem-"]');
            pageElems.forEach((elem, idx) => {
              const rect = elem.getBoundingClientRect();
              if (rect.top >= 0 && rect.top <= window.innerHeight / 2) {
                const counterNum = root.querySelector('#page-counter-num');
                if (counterNum) counterNum.innerText = idx + 1;
              }
            });

            // Trigger ExoClick Outstream Video & Banner when scrolling near comic end (For free content & preview users)
            if (showAds) {
              const scrollBottom = scrollContainer.scrollHeight - scrollContainer.scrollTop - scrollContainer.clientHeight;
              if (scrollBottom < 1200 && !bottomAdServed) {
                bottomAdServed = true;
                try {
                  (window.AdProvider = window.AdProvider || []).push({"serve": {}});
                } catch (e) {}
              }
            }
          };
        }
      }

      // Multi-stage AdProvider trigger on comic page load (For free content & preview users)
      if (showAds) {
        const triggerComicAdServe = () => {
          try {
            (window.AdProvider = window.AdProvider || []).push({"serve": {}});
          } catch (e) {}
        };
        setTimeout(triggerComicAdServe, 150);
        setTimeout(triggerComicAdServe, 500);
        setTimeout(triggerComicAdServe, 1200);
      }
    }

    render() {
      const root = document.getElementById('app');
      if (!root) return;

      if (this.activeComic) {
        const hasChapters = Array.isArray(this.activeComic.chapters) && this.activeComic.chapters.length > 0;
        if (hasChapters && this.activeChapterIndex === null) {
          root.innerHTML = this.renderComicChaptersPage(this.activeComic);
          this.attachComicChaptersEvents(root, this.activeComic);
        } else {
          root.innerHTML = this.renderStandaloneComicPage(this.activeComic);
          this.attachStandaloneComicEvents(root, this.activeComic);
        }
        return;
      }

      root.innerHTML = `
        <div class="app-container">
          ${this.renderNavbar()}
          <main class="main-content" id="main-content-view">
            ${this.currentView === 'audience' ? this.renderAudienceHub() : '<div id="creator-studio-container"></div>'}
          </main>
        </div>
      `;

      const logoBtn = root.querySelector('#logo-btn');
      if (logoBtn) {
        logoBtn.onclick = () => {
          this.currentView = 'audience';
          this.render();
        };
      }

      const navAudienceBtn = root.querySelector('#nav-audience-btn');
      if (navAudienceBtn) {
        navAudienceBtn.onclick = () => {
          this.currentView = 'audience';
          this.render();
        };
      }

      const navCreatorBtn = root.querySelector('#nav-creator-btn');
      if (navCreatorBtn) {
        navCreatorBtn.onclick = () => {
          this.handleAdminAccess(() => {
            this.currentView = 'creator';
            this.render();
          });
        };
      }

      const toggleBtn = root.querySelector('#toggle-view-mode-btn');
      if (toggleBtn) {
        toggleBtn.onclick = () => {
          if (this.currentView === 'creator') {
            this.currentView = 'audience';
            this.render();
          } else {
            this.handleAdminAccess(() => {
              this.currentView = 'creator';
              this.render();
            });
          }
        };
      }

      const logoutBtn = root.querySelector('#logout-admin-btn');
      if (logoutBtn) {
        logoutBtn.onclick = () => {
          this.isAdminAuthenticated = false;
          this.currentView = 'audience';
          this.showToast('🔒 Sesión de Administrador cerrada');
          this.render();
        };
      }

      if (this.currentView === 'audience') {
        this.attachAudienceEvents(root);
      } else {
        const studioContainer = root.querySelector('#creator-studio-container');
        if (studioContainer) {
          renderCreatorStudio(studioContainer, (msg) => this.showToast(msg));
        }
      }
    }
  }

  // Safe Start
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => new App());
  } else {
    new App();
  }
})();

window.addEventListener('popstate', () => {
  if (window.appInstance) {
    const params = new URLSearchParams(window.location.search);
    const comicId = params.get('video') || params.get('microserie') || params.get('comic') || params.get('unlock') || params.get('id');
    if (comicId) {
      const items = store.getItems();
      const norm = comicId.toLowerCase().trim();
      const item = items.find(i => 
        i.id === comicId || 
        i.id.toLowerCase() === norm ||
        i.id.toLowerCase().includes(norm) ||
        norm.includes(i.id.toLowerCase())
      );
      window.appInstance.activeComic = item || null;
      const partParam = parseInt(params.get('part'), 10);
      const targetChapter = (item && Array.isArray(item.chapters) && !isNaN(partParam) && partParam >= 1 && partParam <= item.chapters.length)
        ? item.chapters[partParam - 1]
        : null;
      if (targetChapter && !targetChapter.isExclusive) {
        window.appInstance.activeChapterIndex = partParam - 1;
      } else {
        window.appInstance.activeChapterIndex = null;
      }
    } else {
      window.appInstance.activeComic = null;
      window.appInstance.activeChapterIndex = null;
    }
    window.appInstance.render();
    if (window.appInstance.activeComic) {
      const params2 = new URLSearchParams(window.location.search);
      const p2 = parseInt(params2.get('part'), 10);
      const ch2 = Array.isArray(window.appInstance.activeComic.chapters) && !isNaN(p2) ? window.appInstance.activeComic.chapters[p2 - 1] : null;
      if (ch2 && ch2.isExclusive && typeof window.openExclusivePartModal === 'function') {
        setTimeout(() => window.openExclusivePartModal(window.appInstance.activeComic, ch2), 60);
      }
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
});
