/**
 * Lesson4: 条件分岐 - 課題提出用ファイル
 */
// ===================================
// L4-S1-1:
// 3が2以上か比較し、その結果をコンソールに表示する。
//
// L4-S1-2:
// 800が1000より小さいか比較し、その結果をコンソールに表示する。
//
// L4-S1-3:
// "active"と"inactive"の文字列を比較し、同じでないかを判定して結果をコンソールに表示する。
// ===================================
function logComparisonResults() {
    // L4-S1-1
    console.log(3 >= 2);

    // L4-S1-2
    console.log(800 < 1000);

    // L4-S1-3
    console.log("active" !== "inactive");
}
logComparisonResults();

// ===================================
// L4-S2-1:
// 登録済み状態と本人確認済み状態をtrue / falseで表す変数をそれぞれ用意する。
// 両方がtrueかどうかを判定し、その結果をコンソールに表示する。
//
// L4-S2-2:
// セール対象状態と送料無料対象状態をtrue / falseで表す変数をそれぞれ用意する。
// どちらか一方でもtrueかどうかを判定し、その結果をコンソールに表示する。
//
// L4-S2-3:
// 在庫切れ状態をtrueで表す変数を用意する。
// その値を反転した結果をコンソールに表示する。
// ===================================
function logLogicalOperatorResults() {
    // L4-S2-1
    const isRegistered = true;
    const isVerified = true;
    console.log(isRegistered && isVerified);

    // L4-S2-2
    const isOnSale = true;
    const isFreeShipping = false;
    console.log(isOnSale || isFreeShipping);

    // L4-S2-3
    const isOutOfStock = true;
    console.log(!isOutOfStock);
}
logLogicalOperatorResults();

// ===================================
// L4-S3-1:
// '.js-input-s3'要素からフォーカスが外れたとき、文字がある場合に'.js-btn-s3'要素を活性化させる。
//
// L4-S3-2:
// '.js-check-s3'のチェック状態がONの場合に'.js-checkResult-s3'要素のテキストを"認証しました。"へ変更する。
//　チェック状態がOFFの場合に、'.js-checkResult-s3'要素のテキストを"未承認です。"へ変更する。
//※else文は使用せずに実装してください。
// ===================================
function setupInputAndCheck() {
    // L4-S3-1
    const input = document.querySelector(".js-input-s3");
    const btn = document.querySelector(".js-btn-s3");
    input.addEventListener("blur", function () {
        if (input.value !== "") {
            btn.disabled = false;
        } else {
            btn.disabled = true;
        }
    });

    // L4-S3-2
    const check = document.querySelector(".js-check-s3");
    const checkResult = document.querySelector(".js-checkResult-s3");

    check.addEventListener("change", function () {
        if (check.checked) {
            checkResult.textContent = "認証しました。";
            return;
        }

        checkResult.textContent = "未承認です。";
    });
}
setupInputAndCheck();

// ===================================
// L4-S4-1:
// '.js-area-s4'にクリックイベントを設定する。
// クリックした要素が'.js-loginBtn-s4'であれば'.js-loginBtn-s4'にdisabledを付与し、'.js-logoutBtn-s4'のdisabledを外す。
// クリックした要素が'.js-loginBtn-s4'でなければ'.js-logoutBtn-s4'にdisabledを付与し、'.js-loginBtn-s4'のdisabledを外す。

// L4-S4-2:
// '.js-statusBtn-s4'をクリックしたとき、
// '.js-loginBtn-s4'にdisabledが付いている場合は'.js-statusText-s4'に"会員"と表示する。
// '.js-logoutBtn-s4'にdisabledが付いている場合は"ゲスト"と表示する。
// ===================================
function setupLoginStatus() {
    const area = document.querySelector(".js-area-s4");
    const loginBtn = document.querySelector(".js-loginBtn-s4");
    const logoutBtn = document.querySelector(".js-logoutBtn-s4");

    // L4-S4-1
    area.addEventListener("click", function (event) {
        if (event.target === loginBtn) {
            loginBtn.disabled = true;
            logoutBtn.disabled = false;
        } else {
            loginBtn.disabled = false;
            logoutBtn.disabled = true;
        }
    });

    // L4-S4-2
    const statusBtn = document.querySelector(".js-statusBtn-s4");
    const statusText = document.querySelector(".js-statusText-s4");
    statusBtn.addEventListener("click", function () {
        if (loginBtn.disabled) {
            statusText.textContent = "会員";
        } else if (logoutBtn.disabled) {
            statusText.textContent = "ゲスト";
        }
    });
}
setupLoginStatus();

// ===================================
// L4-S5-1:
// '.js-size-s5'の値が変わったとき、'.js-cart-s5'のクラスを切り替える。
// "Sサイズ"なら'is-red'、"Mサイズ"なら'is-blue'、それ以外なら'is-green'を付与する。
// 付与する前に他のクラスを取り除くこと。
//
// L4-S5-2:
// '.js-size-s5'で選択されている値が"Sサイズ"なら '.js-option-s5'に"在庫わずか"と表示、
// "Mサイズ"なら"人気商品"、"Lサイズ"なら"送料無料対象"と表示する。
// ===================================
function setupSize() {
    const size = document.querySelector(".js-size-s5");
    const cart = document.querySelector(".js-cart-s5");
    const option = document.querySelector(".js-option-s5");

    size.addEventListener("change", function () {
        // L4-S5-1
        cart.classList.remove("is-red", "is-blue", "is-green");

        if (size.value === "Sサイズ") {
            cart.classList.add("is-red");
        } else if (size.value === "Mサイズ") {
            cart.classList.add("is-blue");
        } else {
            cart.classList.add("is-green");
        }

        // L4-S5-2
        option.textContent = "";

        if (size.value === "Sサイズ") {
            option.textContent = "在庫わずか";
        } else if (size.value === "Mサイズ") {
            option.textContent = "人気商品";
        } else if (size.value === "Lサイズ") {
            option.textContent = "送料無料対象";
        }
    });
}
setupSize();

// ===================================
// L4-S6-1:
// '.js-submitBtn-s6'をクリックしたとき、'.js-input-s6'の値を取得する。
// 値が空の場合は何もしない（ガード条件で処理を止める）。
// 値がある場合のみ'.js-item-s6'に入力内容を表示する。
//
// L4-S6-2:
// '.js-checkBtn-s6'をクリックしたとき、'.js-item-s6'要素を取得する。
// 値が空の場合はコンソールに"値なし"と表示して処理を止める。
// 要素が見つかった場合は'.js-checkResult-s6'に"要素が見つかりました"と表示する。
// ===================================
function setupGuard() {
    // L4-S6-1
    document
        .querySelector(".js-submitBtn-s6")
        .addEventListener("click", function () {
            const input = document.querySelector(".js-input-s6");
            const value = input.value;
            if (!value) return;
            document.querySelector(".js-item-s6").textContent = value;
        });

    // L4-S6-2
    document
        .querySelector(".js-checkBtn-s6")
        .addEventListener("click", function () {
            const item = document.querySelector(".js-item-s6");
            const value = item.textContent;

            if (!value) {
                console.log("値なし");
                return;
            }

            document.querySelector(".js-checkResult-s6").textContent =
                "要素が見つかりました";
        });
}
setupGuard();

// ===================================
// L4-S7-1:
// .js-select-s7の選択値が変更されたとき、valueの値に応じて、switch文を使って選択値に応じたテキストを.js-display-s7に表示する。
// "home"の場合："ホーム"
// "about"の場合："アバウト"
// "contact"の場合："お問い合わせ"
// 上記以外の場合：空文字
//
// L4-S7-2:
// .js-tabArea-s7内の.js-tabBtn-s7をクリックしたとき、クリックしたボタンのdata-page属性の値に応じて、switch文を使って.js-tabResult-s7にテキストを表示する。
// "home"の場合："ホーム"
// "about"の場合："アバウト"
// "contactの場合"："お問い合わせ"
// 上記以外の場合："不明"
// ===================================
function setupSwitch() {
    // L4-S7-1
    const select = document.querySelector(".js-select-s7");
    const display = document.querySelector(".js-display-s7");

    select.addEventListener("change", function () {
        const value = select.value;

        switch (value) {
            case "home":
                display.textContent = "ホーム";
                break;
            case "about":
                display.textContent = "アバウト";
                break;
            case "contact":
                display.textContent = "お問い合わせ";
                break;
            default:
                display.textContent = "";
        }
    });

    // L4-S7-2
    const tabArea = document.querySelector(".js-tabArea-s7");
    const tabBtns = tabArea.querySelectorAll(".js-tabBtn-s7");
    const tabResult = document.querySelector(".js-tabResult-s7");

    tabBtns.forEach(function (btn) {
        btn.addEventListener("click", function () {
            const page = btn.dataset.page;

            switch (page) {
                case "home":
                    tabResult.textContent = "ホーム";
                    break;
                case "about":
                    tabResult.textContent = "アバウト";
                    break;
                case "contact":
                    tabResult.textContent = "お問い合わせ";
                    break;
                default:
                    tabResult.textContent = "不明";
            }
        });
    });
}
setupSwitch();

// ===================================
// L4-S8-1:
// '.js-favoriteBtn-s8'をクリックするたびに、三項演算子を使ってボタンのテキストが
// "いいね"かどうかを判定する。
// "いいね"なら'.js-favoriteBtn-s8'のテキストを"いいね解除"に変更する。
// そうでなければ"いいね"に戻す。
//
// L4-S8-2:
// '.js-favoriteBtn-s8'をクリックするたびに、三項演算子を使ってボタンのテキストが
// "いいね"かどうかを判定する。
// "いいね"なら'.js-likeStatus-s8'に"いいね済み"と表示する。
// そうでなければ'.js-likeStatus-s8'に"未いいね"と表示する。
// ===================================
function setupFavorite() {
    const favoriteBtn = document.querySelector(".js-favoriteBtn-s8");
    const likeStatus = document.querySelector(".js-likeStatus-s8");

    favoriteBtn.addEventListener("click", function () {
        // L4-S8-1
        favoriteBtn.textContent =
            favoriteBtn.textContent === "いいね" ? "いいね解除" : "いいね";

        // L4-S8-2
        likeStatus.textContent =
            favoriteBtn.textContent === "いいね解除"
                ? "いいね済み"
                : "未いいね";
    });
}
setupFavorite();

// ===================================
// L4-S9-1:
// ① '.js-submitBtn-s9'をクリックしたとき、'.js-input-s9'の値が空なら
// '.js-result-s9'に"エラー：入力してください"と表示する。
// ② 入力がある場合は"OK：送信しました"と表示する。
// ===================================
function setupSubmitValidation() {
    const submitBtn = document.querySelector(".js-submitBtn-s9");
    const input = document.querySelector(".js-input-s9");
    const result = document.querySelector(".js-result-s9");

    submitBtn.addEventListener("click", function () {
        const value = input.value;

        if (!value) {
            result.textContent = "エラー：入力してください";
        } else {
            result.textContent = "OK：送信しました";
        }
    });
}
setupSubmitValidation();

// ===================================
// L4-S9-2:
// ① '.js-loginToggle-s9'をクリックするたびに、ログイン状態を切り替える。
// ② ログイン中なら'.js-logoutMenu-s9'を表示し'.js-loginMenu-s9'を非表示にして'.js-loginStatus-s9'に"ログイン中"と表示する。
// ③ 未ログインなら逆にする。
// ===================================
function setupLoginToggle() {
    const loginToggle = document.querySelector(".js-loginToggle-s9");
    const logoutMenu = document.querySelector(".js-logoutMenu-s9");
    const loginMenu = document.querySelector(".js-loginMenu-s9");
    const loginStatus = document.querySelector(".js-loginStatus-s9");

    let isLoggedIn = false;

    loginToggle.addEventListener("click", function () {
        isLoggedIn = !isLoggedIn;

        if (isLoggedIn) {
            logoutMenu.classList.remove("u-hide");
            loginMenu.classList.add("u-hide");
            loginStatus.textContent = "ログイン中";
        } else {
            logoutMenu.classList.add("u-hide");
            loginMenu.classList.remove("u-hide");
            loginStatus.textContent = "未ログイン";
        }
    });
}
setupLoginToggle();

// ===================================
// L4-S9-3:
// ① '.js-openModal-s9'をクリックしたら'.js-modalOverlay-s9'から'u-hide'クラスを削除し'is-show'クラスを追加して表示する。
// ② '.js-modalOverlay-s9'をクリックしたとき、クリックした場所が'.js-modal-s9'の外なら'is-show'クラスを削除し'u-hide'クラスを追加して非表示にする。
// ===================================
function setupModal() {
    const openModalBtn = document.querySelector(".js-openModal-s9");
    const modalOverlay = document.querySelector(".js-modalOverlay-s9");

    openModalBtn.addEventListener("click", function () {
        modalOverlay.classList.remove("u-hide");
        modalOverlay.classList.add("is-show");
    });

    modalOverlay.addEventListener("click", function (e) {
        if (e.target === modalOverlay) {
            modalOverlay.classList.remove("is-show");
            modalOverlay.classList.add("u-hide");
        }
    });
}
setupModal();

// ===================================
// L4-S9-4:
// ① '.js-accordionBtn-s9'をクリックしたとき、同じ'.js-accordion-s9'内にある'.js-accordionContent-s9'の'is-open'クラスをtoggleする。
// ② 'is-open'があれば内容を表示し、なければ非表示にする。
// ===================================
function setupAccordion() {
    const accordionBtns = document.querySelectorAll(".js-accordionBtn-s9");

    accordionBtns.forEach(function (btn) {
        btn.addEventListener("click", function () {
            const accordion = this.closest(".js-accordion-s9");
            const content = accordion.querySelector(".js-accordionContent-s9");

            content.classList.toggle("is-open");
        });
    });
}
setupAccordion();

// ===================================
// L4-S9-5:
// ① '.js-tabBtn-s9'をクリックしたとき、クリックしたボタンのdata-id属性の値を取得する。
// ② すべての'.js-tabBtn-s9'から'is-active'を削除し、クリックしたボタンに'is-active'を追加する。
// ③ すべての'.js-tabContent-s9'から'is-active'を削除し、data-contentが一致するコンテンツに'is-active'を追加する。
// ===================================
function setupTabs() {
    const tabBtns = document.querySelectorAll(".js-tabBtn-s9");

    tabBtns.forEach(function (btn) {
        btn.addEventListener("click", function () {
            //L4-S9-5-① クリックしたボタンのdata-id属性の値を取得:
            const tabId = this.getAttribute("data-id");

            // L4-S9-5-② すべてのタブボタンから'is-active'を削除
            tabBtns.forEach(function (tabBtn) {
                tabBtn.classList.remove("is-active");
            });
            // クリックしたボタンに'is-active'を追加
            this.classList.add("is-active");

            // L4-S9-5-③ すべての'.js-tabContent-s9'から'is-active'を削除
            const tabContents = document.querySelectorAll(".js-tabContent-s9");
            tabContents.forEach(function (content) {
                content.classList.remove("is-active");
            });
            // 対応するコンテンツに'is-active'を追加
            document
                .querySelector(`.js-tabContent-s9[data-content="${tabId}"]`)
                .classList.add("is-active");
        });
    });
}
setupTabs();
