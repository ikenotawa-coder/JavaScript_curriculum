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
    const isInStock = true;
    const isPurchasable = true;
    console.log(isInStock && isPurchasable);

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
// ===================================
function setupInputAndCheckEvents() {
    // L4-S3-1
    const input = document.querySelector(".js-input-s3");
    const button = document.querySelector(".js-btn-s3");
    input.addEventListener("blur", function () {
        if (input.value !== "") {
            button.disabled = false;
        } else {
            button.disabled = true;
        }
    });

    // L4-S3-2
    const check = document.querySelector(".js-check-s3");
    const checkResult = document.querySelector(".js-checkResult-s3");

    check.addEventListener("change", function () {
        if (check.checked) {
            checkResult.textContent = "認証しました。";
        }
    });
}
setupInputAndCheckEvents();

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
function setupLoginStatusEvents() {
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
setupLoginStatusEvents();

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
function setupSizeEvents() {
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
        if (size.value === "Sサイズ") {
            option.textContent = "在庫わずか";
        } else if (size.value === "Mサイズ") {
            option.textContent = "人気商品";
        } else if (size.value === "Lサイズ") {
            option.textContent = "送料無料対象";
        }
    });
}
setupSizeEvents();

// ===================================
// L4-S6-1:
// '.js-submitBtn-s6'をクリックしたとき、'.js-input-s6'の値を取得する。
// 値が空の場合は何もしない（ガード条件で処理を止める）。
// 値がある場合のみ'.js-result-s6'に入力内容を表示する。
//
// L4-S6-2:
// '.js-checkBtn-s6'をクリックしたとき、'.js-item-s6'要素を取得する。
// 要素が見つからない場合はコンソールに"要素なし"と表示して処理を止める。
// 要素が見つかった場合は'.js-checkResult-s6'に"要素が見つかりました"と表示する。
// ===================================
function L4_S6() {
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
            console.log(item);

            if (item.textContent == "") {
                console.log("要素なし");
                return;
            }
            document.querySelector(".js-checkResult-s6").textContent =
                "要素が見つかりました";
        });
}
L4_S6();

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
function L4_S7() {}
L4_S7();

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
function L4_S8() {}
L4_S8();

// ===================================
// L4-S9-1:
// ① '.js-submitBtn-s9'をクリックしたとき、'.js-input-s9'の値が空なら
// '.js-result-s9'に"エラー：入力してください"と表示する。
// ② 入力がある場合は"OK：送信しました"と表示する。
// ===================================
function L4_S9_1() {}
L4_S9_1();

// ===================================
// L4-S9-2:
// ① '.js-loginToggle-s9'をクリックするたびに、ログイン状態を切り替える。
// ② ログイン中なら'.js-logoutMenu-s9'を表示し'.js-loginMenu-s9'を非表示にして'.js-loginStatus-s9'に"ログイン中"と表示する。
// ③ 未ログインなら逆にする。
// ===================================
function L4_S9_2() {}
L4_S9_2();

// ===================================
// L4-S9-3:
// ① '.js-openModal-s9'をクリックしたら'.js-modalOverlay-s9'から'u-hide'クラスを削除し'is-show'クラスを追加して表示する。
// ② '.js-modalOverlay-s9'をクリックしたとき、クリックした場所が'.js-modal-s9'の外なら'is-show'クラスを削除し'u-hide'クラスを追加して非表示にする。
// ===================================
function L4_S9_3() {}
L4_S9_3();

// ===================================
// L4-S9-4:
// ① '.js-accordionBtn-s9'をクリックしたとき、同じ'.js-accordion-s9'内にある'.js-accordionContent-s9'の'is-open'クラスをtoggleする。
// ② 'is-open'があれば内容を表示し、なければ非表示にする。
// ===================================
function L4_S9_4() {}
L4_S9_4();

// ===================================
// L4-S9-5:
// ① '.js-tabBtn-s9'をクリックしたとき、クリックしたボタンのdata-id属性の値を取得する。
// ② すべての'.js-tabBtn-s9'から'is-active'を削除し、クリックしたボタンに'is-active'を追加する。
// ③ すべての'.js-tabContent-s9'から'is-active'を削除し、data-contentが一致するコンテンツに'is-active'を追加する。
// ===================================
function L4_S9_5() {}
L4_S9_5();
