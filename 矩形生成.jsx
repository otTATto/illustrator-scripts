// アートボード＋裁ち落としの大きさと同じ大きさの矩形を
// アートボードの中央に描画するスクリプト

// 定数
var MM_2_PT = 2.83464567;  // mm から pt への変換係数

function main(bleedMM) {
    // ドキュメント・アートボード・裁ち落としを取得
    var doc = app.activeDocument;
    var artboard = new Artboard(doc);
    var bleed = bleedMM * MM_2_PT; // pt に変換

    // 生成する矩形の幅・高さを計算
    var width = artboard.width + bleed * 2;
    var height = artboard.height + bleed * 2;

    // 矩形を描画
    var rect = createRect(doc, artboard, width, height, bleed);
    rect.filled = true;     // 塗りあり
    rect.stroked = false;   // 線なし
    rect.fillColor = color(143, 231, 185);  // 赤色
}

// color オブジェクトを生成
function color(r, g, b) {
    var color = new RGBColor();
    color.red = r;
    color.green = g;
    color.blue = b;
    return color;
}

// アートボード クラス
function Artboard(doc) {
    var board = doc.artboards[doc.artboards.getActiveArtboardIndex()].artboardRect;

    this.left = board[0];
    this.top = board[1];
    this.right = board[2];
    this.bottom = board[3];
    this.width = this.right - this.left;
    this.height = this.top - this.bottom;
    this.centerX = (this.left + this.right) / 2;
    this.centerY = (this.top + this.bottom) / 2;
}

// 裁ち落とし クラス
// なんか取得できない…😭
function Bleed(doc) {
    this.top = doc.documentBleedTopOffset;              // Undefined
    this.bottom = doc.documentBleedBottomOffset;        // Undefined
    this.left = doc.documentBleedInsideOrLeftOffset;    // Undefined
    this.right = doc.documentBleedOutsideOrRightOffset; // Undefined
    this.width = this.left + this.right;
    this.height = this.top + this.bottom;
}

// アートボードの中央に矩形を生成する関数
function createRect(doc, artboard, width, height, bleed) {
    // 矩形の位置を計算
    var posX = artboard.centerX - width / 2 + bleed * 2;
    var posY = artboard.centerY + height / 2 - bleed * 2;

    // 矩形を生成
    var rect = doc.pathItems.rectangle(posX, posY, width, height);
    return rect;
}

// UI を作成
function createUI() {
    var win = new Window("dialog", "矩形作成ツール");

    // レイアウト設定
    win.orientation = "column";
    win.alignChildren = "center";

    // 裁ち落としサイズの入力欄
    win.add("statictext", undefined, "裁ち落とし (mm):");
    var bleedInput = win.add("edittext", undefined, "3"); // 初期値 3mm
    bleedInput.characters = 5; // 入力欄の幅

    // ボタン
    var btn = win.add("button", undefined, "アートボードと同じサイズの矩形を作成");
    btn.onClick = function () {
        var bleedMM = parseFloat(bleedInput.text);
        if (isNaN(bleedMM) || bleedMM < 0) {
            alert("正しい数値を入力してください");
            return;
        }
        main(bleedMM);
        win.close();
    };

    win.show();
}

// 実行
createUI();