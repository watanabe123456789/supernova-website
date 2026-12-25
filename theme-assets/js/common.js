
/* ----------------------------------------------
  共通
------------------------------------------------- */


// ヘッダー スクロール処理
document.addEventListener('DOMContentLoaded', function () {
    const header = document.querySelector('.site-header');

    if (header) {
        // スクロールとリサイズイベントの両方を監視
        const handleScroll = () => {
            if (window.scrollY > 100) {
                header.classList.add('scroll');
            } else {
                header.classList.remove('scroll');
            }
        };

        window.addEventListener('scroll', handleScroll);
        window.addEventListener('resize', handleScroll); // モバイルでのリサイズにも対応
    }
});


// トグルメニュー
document.addEventListener('DOMContentLoaded', function () {
    const toggleNav = document.querySelector('.hamburger-menu');
    const menuBlock = document.querySelector('.site-header__nav');
    const header = document.querySelector('.site-header');
    if (toggleNav && menuBlock && header) {
        toggleNav.addEventListener('click', (e) => {
            e.preventDefault();
            toggleNav.classList.toggle('open');
            menuBlock.classList.toggle('open');
            header.classList.toggle('open');
        });
    }
});
//スクロールトップ
const scrollTopBtn = document.getElementById('scrollTopBtn');
if (scrollTopBtn) {
    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            scrollTopBtn.classList.add('in');
        } else {
            scrollTopBtn.classList.remove('in');
        }
    });

    scrollTopBtn.addEventListener('click', () => {
        window.scroll({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// アンカーリンク
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();

        // ヘッダーの高さを取得
        const headerHeight = document.querySelector('.site-header').offsetHeight;

        // アンカーのhref属性からターゲットのIDを取得
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);

        if (targetElement) {
            // スムーズスクロールを実行
            window.scrollTo({
                top: targetElement.offsetTop - headerHeight, // ヘッダーの高さを考慮
                behavior: 'smooth'
            });
        }
    });
});

//アニメーション監視
const headings = document.querySelectorAll('.fadeInUp,.view,.zoomIn,.slideInRight,.bound,.mask-left');
const options = {
    threshold: 1
};
const observer = new IntersectionObserver(showElements);
headings.forEach(heading => {
    observer.observe(heading);
});
function showElements(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('isAnime');
        }
    });
};

//span囲みクラス
document.addEventListener('DOMContentLoaded', function () {
    const elements = document.querySelectorAll('span.span');
    elements.forEach(element => {
        let text = element.innerText;
        let newHTML = '';
        for (let char of text) {
            newHTML += `<span>${char}</span>`;
        }
        element.innerHTML = newHTML;
    });

});


//contact form7　添付ファイル用
document.addEventListener('DOMContentLoaded', function () {
    // すべてのファイル入力フィールドを選択
    var inputFiles = document.querySelectorAll('.wpcf7-form-control-wrap input[type="file"]');

    inputFiles.forEach(function (inputFile) {
        // 各ファイル入力フィールドに対応するファイル名表示エリアを選択
        var fileNameDisplay = inputFile.closest('dd').querySelector('.file-name');

        inputFile.addEventListener('change', function () {
            var files = inputFile.files;
            if (files.length > 0) {
                fileNameDisplay.textContent = files[0].name; // 選択されたファイルの名前を表示
            } else {
                fileNameDisplay.textContent = ''; // ファイルが選択されていなければクリア
            }
        });
    });
});


// window.addEventListener('resize', function () {
//     var hero = document.querySelector('.index-hero');
//     var windowHeight = window.innerHeight;
//     hero.classList.remove('large', 'small');
//     if (windowHeight >= 850) {
//         hero.classList.add('large');
//     } else {
//         hero.classList.add('small');
//     }
// });



// JavaScript
document.addEventListener("DOMContentLoaded", function () {
    const links = document.querySelectorAll(".nav-link");

    links.forEach((link) => {
        link.addEventListener("click", function (event) {
            event.preventDefault(); // デフォルトのアンカーリンク動作を無効化
            const targetId = this.getAttribute("href").substring(1); // リンクの href からID取得
            const targetElement = document.getElementById(targetId);

            // スクロールの位置調整（ここでは例として100pxオフセット）
            const offset = 100;
            const elementPosition = targetElement.getBoundingClientRect().top + window.scrollY - offset;

            window.scrollTo({
                top: elementPosition,
                behavior: "smooth"
            });
        });
    });
});


// JavaScript
document.addEventListener("DOMContentLoaded", function () {
    const links = document.querySelectorAll(".nav-link");
    const sections = document.querySelectorAll(".page-menu__wrap");

    // sections が存在しない場合は処理を終了
    if (sections.length === 0) return;

    function activateLink() {
        let index = sections.length;

        while (--index >= 0 && window.scrollY + 100 < sections[index].offsetTop) { }

        links.forEach((link) => link.classList.remove("active"));
        if (index >= 0) {
            links[index].classList.add("active");
        }
    }

    window.addEventListener("scroll", activateLink);
});
