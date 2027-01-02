/* homepage-round54：指令面板也找得到頁內區塊與常用動作
   fx.js 的面板清單只有專案、分類頁與部落格文章；在本頁搜
   「設計原則」「工作流程」「全部專案」「只看教學」「深色模式」
   都沒有結果（相近結果也只挑作品卡與文章）。把首頁自己的
   區塊、作品牆篩選與主題切換補進同一個面板：只在搜尋字
   符合時出現並排在既有結果之後，不新增按鈕、不改版面；
   方向鍵/Home/End/PageUp/PageDown、滑過選取、Enter 與點擊
   都涵蓋補進的選項，結果數量朗讀（第 33 輪）自動計入。 */
(function () {
  "use strict";
  var root = document.documentElement;
  var SECTION_KW = {
    categories: "分類 用途 依用途探索 四個領域 fields category",
    workflow: "工作流程 流程 怎麼做 workflow 步驟",
    principles: "設計原則 原則 principles 理念",
    directory: "全部專案 所有專案 專案牆 目錄 directory 作品牆",
    blog: "部落格精選 精選文章 文章列表 blog"
  };

  function buildItems() {
    var items = [];
    ["categories", "workflow", "principles", "directory", "blog"].forEach(function (id) {
      var sec = document.getElementById(id);
      if (!sec) return;
      var h = sec.querySelector("h2");
      var title = h ? h.textContent.replace(/\s+/g, " ").trim() : id;
      items.push({
        title: title, sub: "首頁區塊", tag: "SECTION",
        href: "#" + id, action: "section",
        hay: (title + " 首頁區塊 " + (SECTION_KW[id] || "")).toLowerCase()
      });
    });
    items.push({
      title: "回到頁首", sub: "首頁區塊", tag: "SECTION",
      href: "#main", action: "top",
      hay: "回到頁首 頁首 頂部 回到上面 top"
    });
    document.querySelectorAll(".bento-filter button[data-filter]").forEach(function (btn) {
      var cat = btn.getAttribute("data-filter");
      var label = btn.textContent.replace(/\s+/g, " ").trim();
      if (!cat || !label) return;
      var title = cat === "all" ? "顯示全部專案" : "只看" + label + "專案";
      items.push({
        title: title, sub: "作品牆篩選", tag: "ACTION",
        href: "#directory", action: "filter:" + cat,
        hay: (title + " " + label + " 篩選 只看 filter " + cat).toLowerCase()
      });
    });
    if (document.querySelector('[data-act="theme"]')) {
      var light = root.getAttribute("data-theme") === "light";
      items.push({
        title: light ? "切換為深色主題" : "切換為淺色主題",
        sub: "外觀", tag: "ACTION", href: "#main", action: "theme",
        hay: "主題 深色 淺色 深色模式 淺色模式 夜間模式 外觀 dark light theme"
      });
    }
    /* homepage-round55：全螢幕投影也搜得到（動作由第 55 輪 script 提供；
       不支援全螢幕的裝置不補這一項，避免按了沒反應）。 */
    if (window.__homepage55FullscreenSupported &&
        window.__homepage55FullscreenSupported()) {
      var fsOn = !!(document.fullscreenElement ||
        document.webkitFullscreenElement);
      items.push({
        title: fsOn ? "離開全螢幕投影" : "全螢幕投影顯示",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "fullscreen",
        hay: "全螢幕 投影 教室 簡報 present presentation fullscreen alt+p"
      });
    }
    /* homepage-round57：投影雷射筆也搜得到（動作由第 57 輪 script 提供） */
    if (window.__homepage57ToggleLaser) {
      var laserOn = window.__homepage57LaserOn &&
        window.__homepage57LaserOn();
      items.push({
        title: laserOn ? "關閉投影雷射筆" : "開啟投影雷射筆",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "laser",
        hay: "雷射筆 投影 指標 紅點 laser pointer alt+l 講解"
      });
    }
    /* homepage-round59：收藏的專案也搜得到（動作由第 59 輪 script 提供；
       搜「收藏」列出全部收藏，尚無收藏時給白話說明不讓人撲空） */
    if (window.__homepage59Favorites) {
      var favs = window.__homepage59Favorites();
      if (!favs.length) {
        items.push({
          title: "尚無收藏專案（停在作品卡上按 Alt+F 收藏）",
          sub: "收藏", tag: "FAV", href: "#directory",
          action: "favorite-none",
          hay: "收藏 favorite star alt+f 書籤 釘選"
        });
      }
      favs.forEach(function (f) {
        items.push({
          title: f.title, sub: "已收藏專案", tag: "FAV",
          href: f.href, action: "favorite",
          hay: (f.title + " 收藏 favorite star alt+f 書籤 釘選").toLowerCase()
        });
      });
    }
    /* homepage-round60：截圖放大檢視也搜得到（動作由第 60 輪 script 提供） */
    if (window.__homepage60OpenScreenshot) {
      items.push({
        title: "放大檢視專案截圖",
        sub: "教室投影", tag: "ACTION", href: "#directory",
        action: "screenshot",
        hay: "截圖 放大 預覽 投影 圖片 screenshot preview zoom alt+z"
      });
    }
    /* homepage-round61：講解計時器也搜得到（動作由第 61 輪 script 提供） */
    if (window.__homepage61ToggleTimer) {
      items.push({
        title: "開啟講解計時器",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "timer",
        hay: "計時 倒數 講解 限時 碼錶 timer countdown alt+t"
      });
    }
    /* homepage-round62：隨機抽專案也搜得到（動作由第 62 輪 script 提供） */
    if (window.__homepage62RandomProject) {
      items.push({
        title: "隨機抽一個專案",
        sub: "探索", tag: "ACTION", href: "#directory",
        action: "random",
        hay: "隨機 抽籤 亂數 探索 驚喜 random shuffle alt+r"
      });
    }
    /* homepage-round63：未讀文章也搜得到（動作由第 63 輪 script 提供） */
    if (window.__homepage63UnreadCount) {
      var unreadN = window.__homepage63UnreadCount();
      items.push({
        title: unreadN > 0
          ? "跳到未讀文章（還有 " + unreadN + " 篇）"
          : "部落格文章已全部讀完",
        sub: "部落格精選", tag: "ACTION", href: "#blog",
        action: "unread",
        hay: "未讀 已讀 文章 部落格精選 閱讀進度 blog unread read alt+b"
      });
    }
    /* homepage-round64：分享清單也搜得到（動作由第 64 輪 script 提供） */
    if (window.__homepage64Counts) {
      var counts64 = window.__homepage64Counts();
      items.push({
        title: counts64.favorites > 0
          ? "複製收藏專案清單（" + counts64.favorites + " 個）"
          : "複製收藏專案清單（尚無收藏）",
        sub: "分享清單", tag: "ACTION", href: "#directory",
        action: "copy-favorites",
        hay: "分享清單 複製清單 收藏清單 收藏 專案清單 貼給學生 line copy list share alt+s"
      });
      items.push({
        title: counts64.unread > 0
          ? "複製未讀文章清單（" + counts64.unread + " 篇）"
          : "複製未讀文章清單（已全部讀完）",
        sub: "分享清單", tag: "ACTION", href: "#blog",
        action: "copy-unread",
        hay: "分享清單 複製清單 未讀清單 未讀 文章清單 貼給學生 line copy list share shift+alt+s"
      });
    }
    /* homepage-round65：依序講解巡覽也搜得到（動作由第 65 輪 script 提供） */
    if (window.__homepage65Tour) {
      var tour65 = window.__homepage65TourState ?
        window.__homepage65TourState() : null;
      items.push({
        title: tour65 && tour65.total
          ? "依序講解下一個專案（目前 " + tour65.index + "／" +
            tour65.total + "）"
          : "依序講解專案（從第一張開始）",
        sub: "教室投影", tag: "ACTION", href: "#directory",
        action: "tour-next",
        hay: "講解 巡覽 下一個 依序 順序 導覽 tour next alt+n 投影"
      });
    }
    /* homepage-round66：只看收藏檢視也搜得到（動作由第 66 輪 script 提供） */
    if (window.__homepage66ToggleFavOnly) {
      var favOnly66 = window.__homepage66FavOnlyState ?
        window.__homepage66FavOnlyState() : { on: false, count: 0 };
      items.push({
        title: favOnly66.on
          ? "顯示全部專案（離開只看收藏）"
          : favOnly66.count > 0
            ? "只看收藏的專案（" + favOnly66.count + " 個）"
            : "只看收藏的專案（尚無收藏）",
        sub: "收藏", tag: "ACTION", href: "#directory",
        action: "fav-only",
        hay: "只看收藏 收藏檢視 收藏專案 顯示全部 favorite only filter alt+o"
      });
    }
    /* homepage-round67：熱門排序也搜得到（動作由第 67 輪 script 提供） */
    if (window.__homepage67ToggleHotSort) {
      var hot67 = window.__homepage67HotSortState ?
        window.__homepage67HotSortState() : { on: false, ready: 0 };
      items.push({
        title: hot67.on
          ? "恢復作品牆原始順序"
          : hot67.ready > 1
            ? "依瀏覽熱門程度排序專案"
            : "依瀏覽熱門程度排序專案（統計載入中）",
        sub: "作品牆", tag: "ACTION", href: "#directory",
        action: "hot-sort",
        hay: "熱門 排序 瀏覽 人氣 最多 排行 順序 hot popular sort views rank alt+h"
      });
    }
    /* homepage-round68：備份搬移也搜得到（動作由第 68 輪 script 提供） */
    if (window.__homepage68BackupCounts) {
      var bk68 = window.__homepage68BackupCounts();
      items.push({
        title: "複製收藏／已讀備份（收藏 " + bk68.favorites +
          " 個、已讀 " + bk68.read + " 篇）",
        sub: "備份搬移", tag: "ACTION", href: "#directory",
        action: "backup-export",
        hay: "備份 搬移 換電腦 匯出 複製備份 收藏 已讀 最近開啟 backup export alt+d"
      });
      items.push({
        title: "貼上備份還原收藏／已讀（合併不覆蓋）",
        sub: "備份搬移", tag: "ACTION", href: "#directory",
        action: "backup-import",
        hay: "備份 還原 匯入 貼上 換電腦 收藏 已讀 最近開啟 backup import restore shift+alt+d"
      });
    }
    /* homepage-round69：清除本機記錄也搜得到（動作由第 69 輪 script 提供） */
    if (window.__homepage69ClearCounts) {
      var cl69 = window.__homepage69ClearCounts();
      items.push({
        title: "清除這台電腦的首頁記錄（收藏 " + cl69.favorites +
          " 個、已讀 " + cl69.read + " 篇、最近開啟 " + cl69.recent + " 個）",
        sub: "共用電腦", tag: "ACTION", href: "#directory",
        action: "clear-records",
        hay: "清除 刪除 記錄 收藏 已讀 最近開啟 共用電腦 隱私 clear delete records privacy alt+x"
      });
      items.push({
        title: "連設定一起清除首頁記錄（文字大小／主題／計時）",
        sub: "共用電腦", tag: "ACTION", href: "#directory",
        action: "clear-all",
        hay: "清除 刪除 全部 設定 重設 文字大小 主題 計時 共用電腦 clear all reset settings shift+alt+x"
      });
    }
    /* homepage-round70：朗讀目前專案也搜得到（動作由第 70 輪 script 提供） */
    if (window.__homepage70ReadState) {
      var read70 = window.__homepage70ReadState();
      items.push({
        title: read70.speaking
          ? "停止朗讀"
          : "朗讀目前停留或選取的專案",
        sub: "教室投影", tag: "ACTION", href: "#directory",
        action: "read-current",
        hay: "朗讀 念 語音 聽 讀出 目前專案 read aloud speak voice tts alt+a"
      });
      items.push({
        title: "朗讀目前可見的專案清單（" + read70.visible + " 個）",
        sub: "教室投影", tag: "ACTION", href: "#directory",
        action: "read-list",
        hay: "朗讀 念 語音 聽 讀出 清單 全部專案 read aloud list speak voice tts shift+alt+a"
      });
    }
    /* homepage-round71：複製目前專案連結也搜得到（動作由第 71 輪 script 提供） */
    if (window.__homepage71CopyState) {
      var copy71 = window.__homepage71CopyState();
      items.push({
        title: "複製目前停留或選取專案的連結（標題＋說明＋連結）",
        sub: "分享目前專案", tag: "ACTION", href: "#directory",
        action: "copy-current",
        hay: "複製連結 專案連結 複製 目前專案 分享 貼給學生 copy link current project share alt+c"
      });
      items.push({
        title: "複製目前可見專案清單（" + copy71.visible + " 個，標題＋連結）",
        sub: "分享目前專案", tag: "ACTION", href: "#directory",
        action: "copy-visible",
        hay: "複製連結 專案連結 複製清單 可見專案 目前清單 分享 貼給學生 copy link visible list share shift+alt+c"
      });
    }
    /* homepage-round72：作品清單檢視也搜得到（動作由第 72 輪 script 提供） */
    if (window.__homepage72ListState) {
      var list72 = window.__homepage72ListState();
      items.push({
        title: list72.list
          ? "回到作品卡片檢視（大截圖）"
          : "切換作品清單檢視（一覽全部專案）",
        sub: "作品牆檢視", tag: "ACTION", href: "#directory",
        action: "list-view",
        hay: "清單檢視 列表 一覽 全部專案 卡片檢視 密度 小螢幕 投影 list view compact density alt+m"
      });
    }
    /* homepage-round73：列印講義也搜得到（動作由第 73 輪 script 提供） */
    if (window.__homepage73PrintState) {
      var print73 = window.__homepage73PrintState();
      items.push({
        title: "列印目前可見專案講義（" + print73.visible + " 個）",
        sub: "紙本講義", tag: "ACTION", href: "#directory",
        action: "print-handout",
        hay: "列印 講義 紙本 印出 目前可見 專案清單 handout print visible alt+e"
      });
      items.push({
        title: "列印全部專案講義（" + print73.total + " 個）",
        sub: "紙本講義", tag: "ACTION", href: "#directory",
        action: "print-all",
        hay: "列印 講義 紙本 印出 全部專案 專案清單 handout print all shift+alt+e"
      });
    }
    /* homepage-round74：畫筆註記也搜得到（動作由第 74 輪 script 提供） */
    if (window.__homepage74DrawState) {
      var draw74 = window.__homepage74DrawState();
      items.push({
        title: draw74.active
          ? "結束畫筆註記（註記保留在畫面上）"
          : "開啟畫筆註記（在畫面上圈選寫字）",
        sub: "教室投影", tag: "ACTION", href: "#directory",
        action: "draw-toggle",
        hay: "畫筆 白板 註記 圈選 畫線 標記 投影 draw pen annotate whiteboard alt+w"
      });
      items.push({
        title: "清除全部畫筆註記（" + draw74.strokes + " 筆）",
        sub: "教室投影", tag: "ACTION", href: "#directory",
        action: "draw-clear",
        hay: "清除註記 擦掉全部 畫筆 白板 註記 clear annotate erase shift+alt+w"
      });
    }
    /* homepage-round75：聚光燈也搜得到（動作由第 75 輪 script 提供） */
    if (window.__homepage75SpotlightState) {
      var spot75 = window.__homepage75SpotlightState();
      items.push({
        title: spot75.active
          ? "結束聚光燈（恢復全部專案亮度）"
          : "開啟聚光燈（只亮目前專案，其他變暗）",
        sub: "教室投影", tag: "ACTION", href: "#directory",
        action: "spotlight-toggle",
        hay: "聚光燈 聚焦 只看目前 變暗 突出 投影 講解 spotlight focus dim highlight alt+g"
      });
      items.push({
        title: "聚光燈移到下一個專案（目前可見 " + spot75.visible + " 個）",
        sub: "教室投影", tag: "ACTION", href: "#directory",
        action: "spotlight-next",
        hay: "聚光燈 聚焦 下一個專案 突出 投影 講解 spotlight next focus shift+alt+g"
      });
    }
    /* homepage-round76：QR 碼分享也搜得到（動作由第 76 輪 script 提供） */
    if (window.__homepage76QrState) {
      var qr76 = window.__homepage76QrState();
      items.push({
        title: qr76.open
          ? "關閉 QR 碼"
          : (qr76.current
            ? "顯示「" + qr76.current + "」的 QR 碼（手機掃描開啟）"
            : "顯示首頁 QR 碼（手機掃描開啟）"),
        sub: "教室投影", tag: "ACTION", href: "#directory",
        action: "qr-current",
        hay: "qr 二維碼 條碼 掃描 手機 分享 投影 學生 qrcode scan share alt+q"
      });
      items.push({
        title: "顯示首頁 QR 碼（手機掃描開啟）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "qr-home",
        hay: "qr 二維碼 條碼 掃描 手機 首頁 分享 投影 學生 qrcode scan home shift+alt+q"
      });
    }
    /* homepage-round77：並排比較也搜得到（動作由第 77 輪 script 提供） */
    if (window.__homepage77CompareState) {
      var cmp77 = window.__homepage77CompareState();
      items.push({
        title: cmp77.current
          ? (cmp77.currentPicked
            ? "把「" + cmp77.current + "」移出比較（目前 " + cmp77.count + " 個）"
            : "把「" + cmp77.current + "」加入比較（目前 " + cmp77.count + " 個）")
          : "把目前專案加入比較（先停在作品卡上）",
        sub: "教室投影", tag: "ACTION", href: "#directory",
        action: "compare-toggle",
        hay: "比較 並排 對照 挑選 兩個專案 三個專案 compare side by side alt+j"
      });
      items.push({
        title: "並排比較已選專案（目前 " + cmp77.count + " 個）",
        sub: "教室投影", tag: "ACTION", href: "#directory",
        action: "compare-open",
        hay: "比較 並排 對照 已選專案 compare open shift+alt+j"
      });
      items.push({
        title: "清除全部比較（" + cmp77.count + " 個）",
        sub: "教室投影", tag: "ACTION", href: "#directory",
        action: "compare-clear",
        hay: "清除比較 全部移出 比較 clear compare"
      });
    }
    /* homepage-round78：下載專案清單檔案也搜得到（動作由第 78 輪 script 提供） */
    if (window.__homepage78DownloadState) {
      var dl78 = window.__homepage78DownloadState();
      items.push({
        title: "下載目前可見專案清單檔案（" + dl78.visible + " 個，純文字）",
        sub: "分享清單", tag: "ACTION", href: "#directory",
        action: "download-visible",
        hay: "下載 清單 檔案 純文字 txt 匯出 上傳 教學平台 專案清單 download list file export alt+u"
      });
      items.push({
        title: "下載全部專案清單檔案（" + dl78.total + " 個，純文字）",
        sub: "分享清單", tag: "ACTION", href: "#directory",
        action: "download-all",
        hay: "下載 清單 檔案 純文字 txt 匯出 全部專案 上傳 教學平台 download list file export all shift+alt+u"
      });
    }
    /* homepage-round79：下載／複製專案截圖也搜得到（動作由第 79 輪 script 提供） */
    if (window.__homepage79ShotState) {
      var shot79 = window.__homepage79ShotState();
      items.push({
        title: shot79.current
          ? "下載「" + shot79.current + "」截圖檔案（放進簡報）"
          : "下載目前專案截圖檔案（先停在作品卡上）",
        sub: "教室投影", tag: "ACTION", href: "#directory",
        action: "shot-download",
        hay: "截圖 圖片 下載 簡報 投影片 圖片檔 screenshot image download slide alt+i"
      });
      items.push({
        title: shot79.current
          ? "複製「" + shot79.current + "」截圖（直接貼到簡報）"
          : "複製目前專案截圖（先停在作品卡上）",
        sub: "教室投影", tag: "ACTION", href: "#directory",
        action: "shot-copy",
        hay: "截圖 圖片 複製 貼上 簡報 投影片 screenshot image copy paste slide shift+alt+i"
      });
    }
    /* homepage-round80：自動輪播簡報也搜得到（動作由第 80 輪 script 提供） */
    if (window.__homepage80ShowState) {
      var show80 = window.__homepage80ShowState();
      items.push({
        title: show80.open
          ? "停止自動輪播簡報（目前第 " + (show80.index + 1) + "／" +
            show80.count + " 張）"
          : "開始自動輪播目前可見專案（" + show80.visible +
            " 個，每 " + show80.seconds + " 秒換一張）",
        sub: "教室投影", tag: "ACTION", href: "#directory",
        action: "show-toggle",
        hay: "輪播 簡報 自動播放 投影片 展示 播放 slideshow slides auto play presentation alt+v"
      });
      items.push({
        title: "從第一張開始自動輪播可見專案（" + show80.visible + " 個）",
        sub: "教室投影", tag: "ACTION", href: "#directory",
        action: "show-first",
        hay: "輪播 簡報 自動播放 第一張 從頭 投影片 slideshow first restart shift+alt+v"
      });
    }
    /* homepage-round81：課堂計分板也搜得到（動作由第 81 輪 script 提供） */
    if (window.__homepage81ScoreState) {
      var score81 = window.__homepage81ScoreState();
      items.push({
        title: score81.open
          ? "關閉課堂計分板（目前" + score81.leader + "）"
          : "開啟課堂計分板（" + score81.count + " 組，目前" +
            score81.leader + "）",
        sub: "教室投影", tag: "ACTION", href: "#directory",
        action: "score-toggle",
        hay: "計分 分數 計分板 比賽 分組 得分 score scoreboard points teams alt+k"
      });
      items.push({
        title: "清除計分板分數（" + score81.count + " 組全部歸零）",
        sub: "教室投影", tag: "ACTION", href: "#directory",
        action: "score-reset",
        hay: "計分 分數 清除 歸零 重來 計分板 score reset clear shift+alt+k"
      });
    }
    /* homepage-round82：大字公告牌也搜得到（動作由第 82 輪 script 提供） */
    if (window.__homepage82BoardState) {
      var board82 = window.__homepage82BoardState();
      items.push({
        title: board82.open
          ? "關閉大字公告牌"
          : "開啟大字公告牌（打字放大給全班看" +
            (board82.text ? "，目前「" + board82.text + "」" : "") + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "board-toggle",
        hay: "公告 大字 公告牌 投影 打字 訊息 提醒 board message big text announce alt+y"
      });
      items.push({
        title: "清除大字公告牌文字",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "board-clear",
        hay: "公告 大字 清除 清空 公告牌 board clear erase shift+alt+y"
      });
    }
    /* homepage-round83：課堂隨機抽號也搜得到（動作由第 83 輪 script 提供） */
    if (window.__homepage83DrawState) {
      var draw83 = window.__homepage83DrawState();
      items.push({
        title: draw83.open
          ? "關閉課堂隨機抽號（已抽 " + draw83.drawn.length +
            "／" + draw83.max + "）"
          : "開啟課堂隨機抽號（共 " + draw83.max + " 人，已抽 " +
            draw83.drawn.length + " 個，抽過不重複）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "draw-toggle",
        hay: "抽號 抽籤 座號 隨機 點名 回答 抽人 draw lots seat random pick alt+1"
      });
      items.push({
        title: "隨機抽號重新開始（已抽 " + draw83.drawn.length +
          " 個全部清掉）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "draw-reset",
        hay: "抽號 抽籤 重新開始 清除 重洗 座號 draw reset reshuffle shift+alt+1"
      });
    }
    /* homepage-round84：課堂隨機分組也搜得到（動作由第 84 輪 script 提供） */
    if (window.__homepage84GroupState) {
      var grp84 = window.__homepage84GroupState();
      items.push({
        title: grp84.open
          ? "關閉課堂隨機分組（" + grp84.max + " 人分 " + grp84.groups + " 組）"
          : "開啟課堂隨機分組（" + grp84.max + " 人分 " + grp84.groups +
            " 組，每組人數平均）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "group-toggle",
        hay: "分組 隨機分組 分隊 小組 組別 座號 group groups teams shuffle alt+2"
      });
      items.push({
        title: "隨機分組重新洗牌（" + grp84.max + " 人重新分 " +
          grp84.groups + " 組）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "group-reshuffle",
        hay: "分組 重新洗牌 重分 小組 group reshuffle shift+alt+2"
      });
    }
    /* homepage-round85：課堂擲骰子也搜得到（動作由第 85 輪 script 提供） */
    if (window.__homepage85DiceState) {
      var dice85 = window.__homepage85DiceState();
      items.push({
        title: dice85.open
          ? "關閉課堂擲骰子（" + dice85.count + " 顆）"
          : "開啟課堂擲骰子（" + dice85.count + " 顆，顯示總和與紀錄）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "dice-toggle",
        hay: "骰子 擲骰 隨機 機率 數學 dice roll random alt+3"
      });
      items.push({
        title: "清除擲骰子紀錄（已擲 " + dice85.history.length + " 次）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "dice-clear",
        hay: "骰子 清除 紀錄 dice clear history shift+alt+3"
      });
    }
    /* homepage-round86：課堂時鐘也搜得到（動作由第 86 輪 script 提供） */
    if (window.__homepage86ClockState) {
      var clock86 = window.__homepage86ClockState();
      items.push({
        title: clock86.open
          ? "關閉課堂時鐘（現在 " + clock86.nowText + "）"
          : "開啟課堂時鐘（現在 " + clock86.nowText +
            (clock86.endText ? "，" + clock86.endText + " 下課" : "，可設下課倒數") + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "clock-toggle",
        hay: "時鐘 現在幾點 下課 倒數 時間 clock time bell alt+4"
      });
      items.push({
        title: clock86.endText
          ? "清除下課倒數（原定 " + clock86.endText + " 下課）"
          : "清除下課倒數（目前沒有設定）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "clock-clear",
        hay: "時鐘 清除 下課 倒數 clock clear bell shift+alt+4"
      });
    }
    /* homepage-round87：課堂碼表也搜得到（動作由第 87 輪 script 提供） */
    if (window.__homepage87WatchState) {
      var watch87 = window.__homepage87WatchState();
      items.push({
        title: watch87.open
          ? "關閉課堂碼表（目前 " + watch87.timeText + "）"
          : "開啟課堂碼表（量測經過時間，可記圈，目前 " +
            watch87.timeText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "watch-toggle",
        hay: "碼表 停表 計時 量測 圈速 體育 實驗 stopwatch lap timer alt+5"
      });
      items.push({
        title: "課堂碼表歸零（目前 " + watch87.timeText + "，已記 " +
          watch87.laps.length + " 圈）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "watch-reset",
        hay: "碼表 停表 歸零 清除 stopwatch reset clear shift+alt+5"
      });
    }
    /* homepage-round88：課堂節拍器也搜得到（動作由第 88 輪 script 提供） */
    if (window.__homepage88MetroState) {
      var metro88 = window.__homepage88MetroState();
      items.push({
        title: metro88.open
          ? "關閉課堂節拍器（" + metro88.bpm + " BPM，每小節 " +
            metro88.beats + " 拍）"
          : "開啟課堂節拍器（音樂課打拍子，目前 " + metro88.bpm +
            " BPM，每小節 " + metro88.beats + " 拍）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "metro-toggle",
        hay: "節拍器 拍子 音樂 節奏 bpm metronome beat tempo alt+6"
      });
      items.push({
        title: "重設課堂節拍器（回到 72 BPM、每小節 4 拍）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "metro-reset",
        hay: "節拍器 重設 回到預設 metronome reset shift+alt+6"
      });
    }
    /* homepage-round89：課堂紅綠燈也搜得到（動作由第 89 輪 script 提供） */
    if (window.__homepage89LightState) {
      var light89 = window.__homepage89LightState();
      items.push({
        title: light89.open
          ? "關閉課堂紅綠燈（目前" + light89.label + "）"
          : "開啟課堂紅綠燈（投影顯示安靜／討論／發言，目前" +
            light89.label + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "light-toggle",
        hay: "紅綠燈 安靜 討論 發言 音量 班級經營 traffic light quiet discuss alt+7"
      });
      items.push({
        title: "課堂紅綠燈切換下一個燈號（目前" + light89.label + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "light-next",
        hay: "紅綠燈 切換 下一個 燈號 traffic light next shift+alt+7"
      });
    }
    /* homepage-round90：課堂幸運轉盤也搜得到（動作由第 90 輪 script 提供） */
    if (window.__homepage90WheelState) {
      var wheel90 = window.__homepage90WheelState();
      items.push({
        title: wheel90.open
          ? "關閉課堂幸運轉盤（共 " + wheel90.options.length + " 個選項）"
          : "開啟課堂幸運轉盤（自訂選項抽一個，共 " +
            wheel90.options.length + " 個選項）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "wheel-toggle",
        hay: "轉盤 幸運 抽獎 獎勵 選項 wheel spinner prize alt+8"
      });
      items.push({
        title: "課堂幸運轉盤直接轉一次（共 " +
          wheel90.options.length + " 個選項）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "wheel-spin",
        hay: "轉盤 轉一次 抽獎 wheel spin shift+alt+8"
      });
    }
    /* homepage-round91：課堂任務清單也搜得到（動作由第 91 輪 script 提供） */
    if (window.__homepage91TaskState) {
      var task91 = window.__homepage91TaskState();
      items.push({
        title: task91.open
          ? "關閉課堂任務清單（完成 " + task91.done + "／" +
            task91.items.length + "）"
          : "開啟課堂任務清單（投影勾選進度，完成 " + task91.done +
            "／" + task91.items.length + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "task-toggle",
        hay: "任務 清單 待辦 勾選 進度 完成 checklist todo task alt+9"
      });
      items.push({
        title: "清除課堂任務清單已完成項目（已完成 " + task91.done + " 項）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "task-clear-done",
        hay: "任務 清除 已完成 checklist clear done shift+alt+9"
      });
    }
    /* homepage-round92：課堂投票也搜得到（動作由第 92 輪 script 提供） */
    if (window.__homepage92VoteState) {
      var vote92 = window.__homepage92VoteState();
      items.push({
        title: vote92.open
          ? "關閉課堂投票（共 " + vote92.total + " 票）"
          : "開啟課堂投票（舉手計票，共 " + vote92.count +
            " 個選項、" + vote92.total + " 票）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "vote-toggle",
        hay: "投票 舉手 統計 表決 選項 票數 vote poll alt+`"
      });
      items.push({
        title: "清除課堂投票票數（共 " + vote92.total + " 票）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "vote-clear",
        hay: "投票 清除 票數 vote clear shift+alt+`"
      });
    }
    /* homepage-round93：課堂點名也搜得到（動作由第 93 輪 script 提供） */
    if (window.__homepage93RollState) {
      var roll93 = window.__homepage93RollState();
      items.push({
        title: roll93.open
          ? "關閉課堂點名（已到 " + roll93.present + "、缺席 " +
            roll93.absent + "）"
          : "開啟課堂點名（座號格點選到／缺，共 " + roll93.count +
            " 人、已到 " + roll93.present + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "roll-toggle",
        hay: "點名 出席 缺席 到齊 座號 全班 roll call attendance alt+;"
      });
      items.push({
        title: "清除課堂點名（已到 " + roll93.present + "、缺席 " +
          roll93.absent + "、未點 " + roll93.unmarked + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "roll-clear",
        hay: "點名 清除 出席 缺席 roll clear shift+alt+;"
      });
    }
    /* homepage-round94：課堂大字計算機也搜得到（動作由第 94 輪 script 提供） */
    if (window.__homepage94CalcState) {
      var calc94 = window.__homepage94CalcState();
      items.push({
        title: calc94.open
          ? "關閉課堂大字計算機（目前算式 " + (calc94.expr || "空白") + "）"
          : "開啟課堂大字計算機（投影計算，紀錄 " + calc94.history.length + " 筆）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "calc-toggle",
        hay: "計算機 計算 算式 數學 加減乘除 calculator math alt+'"
      });
      items.push({
        title: "清除課堂大字計算機紀錄（共 " + calc94.history.length + " 筆）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "calc-clear",
        hay: "計算機 清除 紀錄 calculator clear history shift+alt+'"
      });
    }
    /* homepage-round95：課堂單位換算也搜得到（動作由第 95 輪 script 提供） */
    if (window.__homepage95UnitState) {
      var unit95 = window.__homepage95UnitState();
      items.push({
        title: unit95.open
          ? "關閉課堂單位換算（目前 " + unit95.resultText + "）"
          : "開啟課堂單位換算（長度／重量／容量／面積／時間／溫度，紀錄 " +
            unit95.history.length + " 筆）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "unit-toggle",
        hay: "單位 換算 公分 公尺 公斤 台斤 坪 溫度 攝氏 華氏 unit convert alt+."
      });
      items.push({
        title: "清除課堂單位換算紀錄（共 " + unit95.history.length + " 筆）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "unit-clear",
        hay: "單位 換算 清除 紀錄 unit convert clear shift+alt+."
      });
    }
    /* homepage-round96：課堂九九乘法表也搜得到（動作由第 96 輪 script 提供） */
    if (window.__homepage96MultiplyState) {
      var mul96 = window.__homepage96MultiplyState();
      items.push({
        title: mul96.open
          ? "關閉課堂九九乘法表（目前 " + mul96.equationText + "）"
          : "開啟課堂九九乘法表（背誦與出題練習，" + mul96.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "multiply-toggle",
        hay: "乘法 九九乘法表 數學 練習 背誦 multiplication times table alt+,"
      });
      items.push({
        title: "清除九九乘法表練習成績（" + mul96.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "multiply-clear",
        hay: "乘法 清除 成績 練習 multiplication clear score shift+alt+,"
      });
    }
    /* homepage-round97：課堂分數圖也搜得到（動作由第 97 輪 script 提供） */
    if (window.__homepage97FractionState) {
      var frac97 = window.__homepage97FractionState();
      items.push({
        title: frac97.open
          ? "關閉課堂分數圖（目前 " + frac97.fractionText + "）"
          : "開啟課堂分數圖（塗色長條看分數， " + frac97.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "fraction-toggle",
        hay: "分數 分數圖 約分 等值分數 百分比 數學 fraction alt+]"
      });
      items.push({
        title: "清除分數圖練習成績（" + frac97.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "fraction-clear",
        hay: "分數 清除 成績 練習 fraction clear score shift+alt+]"
      });
    }
    /* homepage-round98：課堂時鐘指針也搜得到（動作由第 98 輪 script 提供） */
    if (window.__homepage98ClockState) {
      var clock98 = window.__homepage98ClockState();
      items.push({
        title: clock98.open
          ? "關閉課堂時鐘指針（目前 " + clock98.clockText + "）"
          : "開啟課堂時鐘指針（大鐘面讀幾點幾分，目前 " +
            clock98.clockText + "，" + clock98.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "clockhands-toggle",
        hay: "時鐘 指針 時針 分針 讀時間 幾點 幾分 認識時鐘 clock analog alt+["
      });
      items.push({
        title: "清除時鐘指針練習成績（" + clock98.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "clockhands-clear",
        hay: "時鐘 指針 清除 成績 練習 clock clear score shift+alt+["
      });
    }
    /* homepage-round99：課堂錢幣找零也搜得到（動作由第 99 輪 script 提供） */
    if (window.__homepage99MoneyState) {
      var money99 = window.__homepage99MoneyState();
      items.push({
        title: money99.open
          ? "關閉課堂錢幣找零（目前 " + money99.moneyText + "）"
          : "開啟課堂錢幣找零（鈔票硬幣組合，目前 " +
            money99.moneyText + "，" + money99.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "money-toggle",
        hay: "錢幣 找零 付錢 價錢 硬幣 鈔票 認識錢幣 數學 money change alt+\\"
      });
      items.push({
        title: "清除錢幣找零練習成績（" + money99.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "money-clear",
        hay: "錢幣 找零 清除 成績 練習 money clear score shift+alt+\\"
      });
    }
    /* homepage-round100：課堂月曆日期也搜得到（動作由第 100 輪 script 提供） */
    if (window.__homepage100CalendarState) {
      var cal100 = window.__homepage100CalendarState();
      items.push({
        title: cal100.open
          ? "關閉課堂月曆日期（目前 " + cal100.dateText + "）"
          : "開啟課堂月曆日期（大月曆讀星期幾，目前 " +
            cal100.dateText + "，" + cal100.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "calendar-toggle",
        hay: "月曆 日期 星期 日曆 幾月幾日 今天 calendar date weekday alt+home"
      });
      items.push({
        title: "清除月曆日期練習成績（" + cal100.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "calendar-clear",
        hay: "月曆 日期 清除 成績 練習 calendar clear score shift+alt+home"
      });
    }
    /* homepage-round101：課堂百數表也搜得到（動作由第 101 輪 script 提供） */
    if (window.__homepage101HundredState) {
      var hun101 = window.__homepage101HundredState();
      items.push({
        title: hun101.open
          ? "關閉課堂百數表（目前 " + hun101.numberText + "）"
          : "開啟課堂百數表（1 到 100 找規律，目前 " +
            hun101.numberText + "，" + hun101.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "hundred-toggle",
        hay: "百數表 數字表 一百 數數 十位 個位 倍數 數學 hundred chart alt+end"
      });
      items.push({
        title: "清除百數表練習成績（" + hun101.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "hundred-clear",
        hay: "百數表 清除 成績 練習 hundred clear score shift+alt+end"
      });
    }
    /* homepage-round102：課堂數線也搜得到（動作由第 102 輪 script 提供） */
    if (window.__homepage102NumberLineState) {
      var line102 = window.__homepage102NumberLineState();
      items.push({
        title: line102.open
          ? "關閉課堂數線（目前 " + line102.numberText + "）"
          : "開啟課堂數線（0 到 20 跳格加減，目前 " +
            line102.numberText + "，" + line102.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "numberline-toggle",
        hay: "數線 數字線 跳格 加減 往右 往左 數學 number line alt+pageup"
      });
      items.push({
        title: "清除數線練習成績（" + line102.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "numberline-clear",
        hay: "數線 清除 成績 練習 number line clear score shift+alt+pageup"
      });
    }
    /* homepage-round103：課堂圖形認識也搜得到（動作由第 103 輪 script 提供） */
    if (window.__homepage103ShapesState) {
      var shape103 = window.__homepage103ShapesState();
      items.push({
        title: shape103.open
          ? "關閉課堂圖形認識（目前 " + shape103.numberText + "）"
          : "開啟課堂圖形認識（圓形到六邊形看邊和角，目前 " +
            shape103.numberText + "，" + shape103.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "shapes-toggle",
        hay: "圖形 形狀 圓形 三角形 正方形 長方形 菱形 梯形 五邊形 六邊形 邊 角 數學 shapes alt+pagedown"
      });
      items.push({
        title: "清除圖形認識練習成績（" + shape103.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "shapes-clear",
        hay: "圖形 清除 成績 練習 shapes clear score shift+alt+pagedown"
      });
    }
    /* homepage-round104：課堂方向認識也搜得到（動作由第 104 輪 script 提供） */
    if (window.__homepage104CompassState) {
      var comp104 = window.__homepage104CompassState();
      items.push({
        title: comp104.open
          ? "關閉課堂方向認識（目前 " + comp104.numberText + "）"
          : "開啟課堂方向認識（大羅盤看東南西北，目前 " +
            comp104.numberText + "，" + comp104.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "compass-toggle",
        hay: "方向 羅盤 東南西北 北 東 南 西 左轉 右轉 轉身 生活 數學 compass direction alt+insert"
      });
      items.push({
        title: "清除方向認識練習成績（" + comp104.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "compass-clear",
        hay: "方向 羅盤 清除 成績 練習 compass clear score shift+alt+insert"
      });
    }
    /* homepage-round105：課堂位值積木也搜得到（動作由第 105 輪 script 提供） */
    if (window.__homepage105PlaceValueState) {
      var place105 = window.__homepage105PlaceValueState();
      items.push({
        title: place105.open
          ? "關閉課堂位值積木（目前 " + place105.numberText + "）"
          : "開啟課堂位值積木（百格板、十條、個塊看百位十位個位，目前 " +
            place105.numberText + "，" + place105.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "placevalue-toggle",
        hay: "位值 百位 十位 個位 積木 百格板 十條 個塊 拆數 數字 數學 place value alt+delete"
      });
      items.push({
        title: "清除位值積木練習成績（" + place105.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "placevalue-clear",
        hay: "位值 積木 清除 成績 練習 place value clear score shift+alt+delete"
      });
    }
    /* homepage-round106：課堂長度量測也搜得到（動作由第 106 輪 script 提供） */
    if (window.__homepage106RulerState) {
      var ruler106 = window.__homepage106RulerState();
      items.push({
        title: ruler106.open
          ? "關閉課堂長度量測（目前 " + ruler106.numberText + "）"
          : "開啟課堂長度量測（大尺看公分與毫米，目前 " +
            ruler106.numberText + "，" + ruler106.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "ruler-toggle",
        hay: "長度 量測 尺 公分 毫米 厘米 直尺 數學 ruler length cm mm alt+enter"
      });
      items.push({
        title: "清除長度量測練習成績（" + ruler106.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "ruler-clear",
        hay: "長度 量測 尺 清除 成績 練習 ruler clear score shift+alt+enter"
      });
    }
    /* homepage-round107：課堂角度認識也搜得到（動作由第 107 輪 script 提供） */
    if (window.__homepage107AngleState) {
      var angle107 = window.__homepage107AngleState();
      items.push({
        title: angle107.open
          ? "關閉課堂角度認識（目前 " + angle107.numberText + "）"
          : "開啟課堂角度認識（量角器看銳角直角鈍角，目前 " +
            angle107.numberText + "，" + angle107.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "angle-toggle",
        hay: "角度 量角器 銳角 直角 鈍角 平角 度 數學 angle protractor alt+backspace"
      });
      items.push({
        title: "清除角度認識練習成績（" + angle107.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "angle-clear",
        hay: "角度 量角器 清除 成績 練習 angle clear score shift+alt+backspace"
      });
    }
    /* homepage-round108：課堂溫度計也搜得到（動作由第 108 輪 script 提供） */
    if (window.__homepage108ThermoState) {
      var thermo108 = window.__homepage108ThermoState();
      items.push({
        title: thermo108.open
          ? "關閉課堂溫度計（目前 " + thermo108.numberText + "）"
          : "開啟課堂溫度計（大溫度計看攝氏幾度、冷熱感覺，目前 " +
            thermo108.numberText + "，" + thermo108.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "thermo-toggle",
        hay: "溫度 溫度計 攝氏 冷熱 結冰 沸騰 自然 數學 thermometer temperature alt+arrowup"
      });
      items.push({
        title: "清除溫度計練習成績（" + thermo108.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "thermo-clear",
        hay: "溫度 溫度計 清除 成績 練習 thermometer clear score shift+alt+arrowup"
      });
    }
    /* homepage-round109：課堂重量天平也搜得到（動作由第 109 輪 script 提供） */
    if (window.__homepage109ScaleState) {
      var scale109 = window.__homepage109ScaleState();
      items.push({
        title: scale109.open
          ? "關閉課堂重量天平（目前 " + scale109.numberText + "）"
          : "開啟課堂重量天平（大天平看公斤與公克、砝碼，目前 " +
            scale109.numberText + "，" + scale109.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "scale-toggle",
        hay: "重量 天平 公斤 公克 磅秤 砝碼 台斤 數學 scale weight kg gram alt+arrowdown"
      });
      items.push({
        title: "清除重量天平練習成績（" + scale109.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "scale-clear",
        hay: "重量 天平 公斤 公克 清除 成績 練習 scale clear score shift+alt+arrowdown"
      });
    }
    /* homepage-round110：課堂容量量杯也搜得到（動作由第 110 輪 script 提供） */
    if (window.__homepage110CupState) {
      var cup110 = window.__homepage110CupState();
      items.push({
        title: cup110.open
          ? "關閉課堂容量量杯（目前 " + cup110.numberText + "）"
          : "開啟課堂容量量杯（大量杯看公升與毫升、水位刻度，目前 " +
            cup110.numberText + "，" + cup110.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "cup-toggle",
        hay: "容量 量杯 公升 毫升 水 倒水 數學 measuring cup liter ml alt+arrowleft"
      });
      items.push({
        title: "清除容量量杯練習成績（" + cup110.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "cup-clear",
        hay: "容量 量杯 公升 毫升 清除 成績 練習 cup clear score shift+alt+arrowleft"
      });
    }
    /* homepage-round111：課堂面積方格也搜得到（動作由第 111 輪 script 提供） */
    if (window.__homepage111AreaState) {
      var area111 = window.__homepage111AreaState();
      items.push({
        title: area111.open
          ? "關閉課堂面積方格（目前 " + area111.numberText + "）"
          : "開啟課堂面積方格（大方格看長方形面積與周長，目前 " +
            area111.numberText + "，" + area111.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "area-toggle",
        hay: "面積 方格 長方形 正方形 平方公分 周長 長 寬 數學 area rectangle perimeter alt+arrowright"
      });
      items.push({
        title: "清除面積方格練習成績（" + area111.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "area-clear",
        hay: "面積 方格 平方公分 清除 成績 練習 area clear score shift+alt+arrowright"
      });
    }
    /* homepage-round112：課堂體積積木也搜得到（動作由第 112 輪 script 提供） */
    if (window.__homepage112VolumeState) {
      var volume112 = window.__homepage112VolumeState();
      items.push({
        title: volume112.open
          ? "關閉課堂體積積木（目前 " + volume112.numberText + "）"
          : "開啟課堂體積積木（大積木數立方公分、看一層幾塊共幾層，目前 " +
            volume112.numberText + "，" + volume112.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "volume-toggle",
        hay: "體積 積木 長方體 正方體 立方公分 毫升 長 寬 高 層 數學 volume cuboid alt+f2"
      });
      items.push({
        title: "清除體積積木練習成績（" + volume112.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "volume-clear",
        hay: "體積 積木 立方公分 清除 成績 練習 volume clear score shift+alt+f2"
      });
    }
    /* homepage-round113：課堂長條圖也搜得到（動作由第 113 輪 script 提供） */
    if (window.__homepage113ChartState) {
      var chart113 = window.__homepage113ChartState();
      items.push({
        title: chart113.open
          ? "關閉課堂長條圖（目前 " + chart113.numberText + "）"
          : "開啟課堂長條圖（大長條圖看哪種水果最多最少、共幾顆，目前 " +
            chart113.numberText + "，" + chart113.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "chart-toggle",
        hay: "長條圖 統計圖表 水果 蘋果 香蕉 橘子 葡萄 最多 最少 數學 chart bar alt+f3"
      });
      items.push({
        title: "清除長條圖練習成績（" + chart113.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "chart-clear",
        hay: "長條圖 統計圖表 清除 成績 練習 chart clear score shift+alt+f3"
      });
    }
    /* homepage-round114：課堂圓形圖也搜得到（動作由第 114 輪 script 提供） */
    if (window.__homepage114PieState) {
      var pie114 = window.__homepage114PieState();
      items.push({
        title: pie114.open
          ? "關閉課堂圓形圖（目前 " + pie114.numberText + "）"
          : "開啟課堂圓形圖（大圓形圖看每一種運動占百分之幾，目前 " +
            pie114.numberText + "，" + pie114.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "pie-toggle",
        hay: "圓形圖 圓餅圖 統計圖表 百分率 百分之 扇形 運動 足球 籃球 游泳 跑步 數學 pie chart percent alt+f4"
      });
      items.push({
        title: "清除圓形圖練習成績（" + pie114.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "pie-clear",
        hay: "圓形圖 圓餅圖 百分率 清除 成績 練習 pie clear score shift+alt+f4"
      });
    }
    /* homepage-round115：課堂折線圖也搜得到（動作由第 115 輪 script 提供） */
    if (window.__homepage115LineState) {
      var line115 = window.__homepage115LineState();
      items.push({
        title: line115.open
          ? "關閉課堂折線圖（目前 " + line115.numberText + "）"
          : "開啟課堂折線圖（大折線圖看一週氣溫最高最低與升降，目前 " +
            line115.numberText + "，" + line115.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "line-toggle",
        hay: "折線圖 統計圖表 氣溫 溫度 一週 最高 最低 上升 下降 數學 line chart alt+f5"
      });
      items.push({
        title: "清除折線圖練習成績（" + line115.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "line-clear",
        hay: "折線圖 統計圖表 清除 成績 練習 line clear score shift+alt+f5"
      });
    }
    /* homepage-round116：課堂平均數也搜得到（動作由第 116 輪 script 提供） */
    if (window.__homepage116AvgState) {
      var avg116 = window.__homepage116AvgState();
      items.push({
        title: avg116.open
          ? "關閉課堂平均數（目前 " + avg116.numberText + "）"
          : "開啟課堂平均數（大長條看四人分數與平均線，目前 " +
            avg116.numberText + "，" + avg116.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "avg-toggle",
        hay: "平均數 平均 總和 除法 分數 統計 數學 average mean alt+f6"
      });
      items.push({
        title: "清除平均數練習成績（" + avg116.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "avg-clear",
        hay: "平均數 平均 清除 成績 練習 average clear score shift+alt+f6"
      });
    }
    /* homepage-round117：課堂座標平面也搜得到（動作由第 117 輪 script 提供） */
    if (window.__homepage117CoordState) {
      var coord117 = window.__homepage117CoordState();
      items.push({
        title: coord117.open
          ? "關閉課堂座標平面（目前 " + coord117.numberText + "）"
          : "開啟課堂座標平面（大格子看點 P 的座標，目前 " +
            coord117.numberText + "，" + coord117.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "coord-toggle",
        hay: "座標平面 座標 橫軸 縱軸 原點 點 位置 數學 coordinate plane alt+f7"
      });
      items.push({
        title: "清除座標平面練習成績（" + coord117.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "coord-clear",
        hay: "座標平面 座標 清除 成績 練習 coordinate clear score shift+alt+f7"
      });
    }
    /* homepage-round118：課堂圓周率也搜得到（動作由第 118 輪 script 提供） */
    if (window.__homepage118CircleState) {
      var circle118 = window.__homepage118CircleState();
      items.push({
        title: circle118.open
          ? "關閉課堂圓周率（目前 " + circle118.numberText + "）"
          : "開啟課堂圓周率（大圓看半徑、直徑、周長與面積，目前 " +
            circle118.numberText + "，" + circle118.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "circle-toggle",
        hay: "圓周率 圓 半徑 直徑 周長 面積 pi 3.14 數學 circle alt+f8"
      });
      items.push({
        title: "清除圓周率練習成績（" + circle118.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "circle-clear",
        hay: "圓周率 圓 清除 成績 練習 circle clear score shift+alt+f8"
      });
    }
    /* homepage-round119：課堂速率也搜得到（動作由第 119 輪 script 提供） */
    if (window.__homepage119RateState) {
      var rate119 = window.__homepage119RateState();
      items.push({
        title: rate119.open
          ? "關閉課堂速率（目前 " + rate119.numberText + "）"
          : "開啟課堂速率（大路程圖看速率、時間與距離，目前 " +
            rate119.numberText + "，" + rate119.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "rate-toggle",
        hay: "速率 速度 距離 時間 公里 每小時 數學 rate speed distance time alt+f9"
      });
      items.push({
        title: "清除速率練習成績（" + rate119.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "rate-clear",
        hay: "速率 速度 清除 成績 練習 rate clear score shift+alt+f9"
      });
    }
    /* homepage-round120：課堂總價也搜得到（動作由第 120 輪 script 提供） */
    if (window.__homepage120PriceState) {
      var price120 = window.__homepage120PriceState();
      items.push({
        title: price120.open
          ? "關閉課堂總價（目前 " + price120.numberText + "）"
          : "開啟課堂總價（大購物圖看單價、數量與總價，目前 " +
            price120.numberText + "，" + price120.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "price-toggle",
        hay: "總價 單價 數量 購物 元 數學 price total count alt+f10"
      });
      items.push({
        title: "清除總價練習成績（" + price120.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "price-clear",
        hay: "總價 單價 清除 成績 練習 price clear score shift+alt+f10"
      });
    }
    /* homepage-round121：課堂打折也搜得到（動作由第 121 輪 script 提供） */
    if (window.__homepage121DiscountState) {
      var discount121 = window.__homepage121DiscountState();
      items.push({
        title: discount121.open
          ? "關閉課堂打折（目前 " + discount121.numberText + "）"
          : "開啟課堂打折（大價格條看原價、折扣、售價與省下，目前 " +
            discount121.numberText + "，" + discount121.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "discount-toggle",
        hay: "打折 折扣 原價 售價 省下 半價 數學 discount sale alt+f11"
      });
      items.push({
        title: "清除打折練習成績（" + discount121.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "discount-clear",
        hay: "打折 折扣 清除 成績 練習 discount clear score shift+alt+f11"
      });
    }
    /* homepage-round122：課堂比例尺也搜得到（動作由第 122 輪 script 提供） */
    if (window.__homepage122ScaleState) {
      var scale122 = window.__homepage122ScaleState();
      items.push({
        title: scale122.open
          ? "關閉課堂比例尺（目前 " + scale122.numberText + "）"
          : "開啟課堂比例尺（大比例尺圖看圖上長度、每公分代表與實際距離，目前 " +
            scale122.numberText + "，" + scale122.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "mapscale-toggle",
        hay: "比例尺 地圖 圖上長度 實際距離 公分 公尺 公里 數學 scale map alt+f12"
      });
      items.push({
        title: "清除比例尺練習成績（" + scale122.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "mapscale-clear",
        hay: "比例尺 地圖 清除 成績 練習 scale clear score shift+alt+f12"
      });
    }
    /* homepage-round123：課堂利息也搜得到（動作由第 123 輪 script 提供） */
    if (window.__homepage123InterestState) {
      var interest123 = window.__homepage123InterestState();
      items.push({
        title: interest123.open
          ? "關閉課堂利息（目前 " + interest123.numberText + "）"
          : "開啟課堂利息（大存錢圖看本金、年利率、一年利息與本利和，目前 " +
            interest123.numberText + "，" + interest123.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "interest-toggle",
        hay: "利息 本金 年利率 本利和 存錢 銀行 百分率 數學 interest alt+f1"
      });
      items.push({
        title: "清除利息練習成績（" + interest123.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "interest-clear",
        hay: "利息 本金 清除 成績 練習 interest clear score shift+alt+f1"
      });
    }
    /* homepage-round124：課堂比與比值也搜得到（動作由第 124 輪 script 提供） */
    if (window.__homepage124RatioState) {
      var ratio124 = window.__homepage124RatioState();
      items.push({
        title: ratio124.open
          ? "關閉課堂比與比值（目前 " + ratio124.numberText + "）"
          : "開啟課堂比與比值（大雙長條看前項、後項、比值與最簡整數比，目前 " +
            ratio124.numberText + "，" + ratio124.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "ratio-toggle",
        hay: "比 比值 前項 後項 最簡整數比 等值比 比例 數學 ratio alt+pause"
      });
      items.push({
        title: "清除比與比值練習成績（" + ratio124.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "ratio-clear",
        hay: "比 比值 清除 成績 練習 ratio clear score shift+alt+pause"
      });
    }
    /* homepage-round125：課堂濃度也搜得到（動作由第 125 輪 script 提供） */
    if (window.__homepage125ConcentrationState) {
      var conc125 = window.__homepage125ConcentrationState();
      items.push({
        title: conc125.open
          ? "關閉課堂濃度（目前 " + conc125.numberText + "）"
          : "開啟課堂濃度（大溶液條看鹽、水、溶液與濃度，目前 " +
            conc125.numberText + "， " + conc125.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "concentration-toggle",
        hay: "濃度 食鹽水 鹽 水 溶液 百分率 數學 concentration alt+scrolllock"
      });
      items.push({
        title: "清除濃度練習成績（" + conc125.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "concentration-clear",
        hay: "濃度 食鹽水 清除 成績 練習 concentration clear score shift+alt+scrolllock"
      });
    }
    /* homepage-round126：課堂因數與倍數也搜得到（動作由第 126 輪 script 提供） */
    if (window.__homepage126FactorState) {
      var factor126 = window.__homepage126FactorState();
      items.push({
        title: factor126.open
          ? "關閉課堂因數與倍數（目前 " + factor126.numberText + "）"
          : "開啟課堂因數與倍數（大圖看兩個數的因數、公因數、倍數與公倍數，目前 " +
            factor126.numberText + "， " + factor126.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "factor-toggle",
        hay: "因數 倍數 公因數 公倍數 最大公因數 最小公倍數 數學 factor multiple gcd lcm alt+numlock"
      });
      items.push({
        title: "清除因數與倍數練習成績（" + factor126.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "factor-clear",
        hay: "因數 倍數 清除 成績 練習 factor clear score shift+alt+numlock"
      });
    }
    /* homepage-round127：課堂未知數也搜得到（動作由第 127 輪 script 提供） */
    if (window.__homepage127EquationState) {
      var eq127 = window.__homepage127EquationState();
      items.push({
        title: eq127.open
          ? "關閉課堂未知數（目前 " + eq127.numberText + "）"
          : "開啟課堂未知數（大圖看等式兩邊、相反運算與代回去檢查，目前 " +
            eq127.numberText + "， " + eq127.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "equation-toggle",
        hay: "未知數 等式 方程式 代數 x 求x 相反運算 數學 equation algebra ctrl+alt+x"
      });
      items.push({
        title: "清除未知數練習成績（" + eq127.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "equation-clear",
        hay: "未知數 等式 清除 成績 練習 equation clear score shift+ctrl+alt+x"
      });
    }
    /* homepage-round128：課堂正負數也搜得到（動作由第 128 輪 script 提供） */
    if (window.__homepage128SignedState) {
      var signed128 = window.__homepage128SignedState();
      items.push({
        title: signed128.open
          ? "關閉課堂正負數（目前 " + signed128.numberText + "）"
          : "開啟課堂正負數（大數線看加法、減法與比大小，目前 " +
            signed128.numberText + "， " + signed128.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "signed-toggle",
        hay: "正負數 負數 正數 數線 絕對值 相反數 比大小 溫度 海拔 數學 signed negative integer ctrl+alt+n"
      });
      items.push({
        title: "清除正負數練習成績（" + signed128.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "signed-clear",
        hay: "正負數 負數 清除 成績 練習 signed clear score shift+ctrl+alt+n"
      });
    }
    /* homepage-round129：課堂質數與合數也搜得到（動作由第 129 輪 script 提供） */
    if (window.__homepage129PrimeState) {
      var prime129 = window.__homepage129PrimeState();
      items.push({
        title: prime129.open
          ? "關閉課堂質數與合數（目前 " + prime129.numberText + "）"
          : "開啟課堂質數與合數（大篩法格看質數、合數與因數，目前 " +
            prime129.numberText + "， " + prime129.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "prime-toggle",
        hay: "質數 合數 質因數 篩法 因數 偶質數 數學 prime composite ctrl+alt+p"
      });
      items.push({
        title: "清除質數與合數練習成績（" + prime129.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "prime-clear",
        hay: "質數 合數 清除 成績 練習 prime clear score shift+ctrl+alt+p"
      });
    }
    /* homepage-round130：課堂質因數分解也搜得到（動作由第 130 輪 script 提供） */
    if (window.__homepage130FactorizeState) {
      var factorize130 = window.__homepage130FactorizeState();
      items.push({
        title: factorize130.open
          ? "關閉課堂質因數分解（目前 " + factorize130.numberText + "）"
          : "開啟課堂質因數分解（大短除法階梯看質因數與標準分解式，目前 " +
            factorize130.numberText + "， " + factorize130.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "factorize-toggle",
        hay: "質因數分解 短除法 標準分解式 質因數 分解 數學 factorize prime factorization ctrl+alt+f"
      });
      items.push({
        title: "清除質因數分解練習成績（" + factorize130.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "factorize-clear",
        hay: "質因數分解 短除法 清除 成績 練習 factorize clear score shift+ctrl+alt+f"
      });
    }
    /* homepage-round131：課堂等差數列也搜得到（動作由第 131 輪 script 提供） */
    if (window.__homepage131SequenceState) {
      var sequence131 = window.__homepage131SequenceState();
      items.push({
        title: sequence131.open
          ? "關閉課堂等差數列（目前 " + sequence131.numberText + "）"
          : "開啟課堂等差數列（大格子看每一項、公差、第 n 項與前 n 項和，目前 " +
            sequence131.numberText + "， " + sequence131.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "sequence-toggle",
        hay: "等差數列 首項 公差 第n項 前n項和 數列 數學 sequence arithmetic progression ctrl+alt+a"
      });
      items.push({
        title: "清除等差數列練習成績（" + sequence131.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "sequence-clear",
        hay: "等差數列 公差 清除 成績 練習 sequence clear score shift+ctrl+alt+a"
      });
    }

    /* homepage-round132：課堂等比數列也搜得到（動作由第 132 輪 script 提供） */
    if (window.__homepage132GeometricState) {
      var geometric132 = window.__homepage132GeometricState();
      items.push({
        title: geometric132.open
          ? "關閉課堂等比數列（目前 " + geometric132.numberText + "）"
          : "開啟課堂等比數列（大格子看每一項、公比、第 n 項與前 n 項和，目前 " +
            geometric132.numberText + "， " + geometric132.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "geometric-toggle",
        hay: "等比數列 首項 公比 第n項 前n項和 數列 數學 geometric progression ctrl+alt+g"
      });
      items.push({
        title: "清除等比數列練習成績（" + geometric132.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "geometric-clear",
        hay: "等比數列 公比 清除 成績 練習 geometric clear score shift+ctrl+alt+g"
      });
    }
    /* homepage-round133：課堂費氏數列也搜得到（動作由第 133 輪 script 提供） */
    if (window.__homepage133FibonacciState) {
      var fibonacci133 = window.__homepage133FibonacciState();
      items.push({
        title: fibonacci133.open
          ? "關閉課堂費氏數列（目前 " + fibonacci133.numberText + "）"
          : "開啟課堂費氏數列（大格子看每一項是前兩項相加、下一項與前 n 項和，目前 " +
            fibonacci133.numberText + "， " + fibonacci133.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "fibonacci-toggle",
        hay: "費氏數列 斐波那契 前兩項相加 下一項 前n項和 數列 數學 fibonacci ctrl+alt+b"
      });
      items.push({
        title: "清除費氏數列練習成績（" + fibonacci133.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "fibonacci-clear",
        hay: "費氏數列 清除 成績 練習 fibonacci clear score shift+ctrl+alt+b"
      });
    }
    /* homepage-round134：課堂三角形內角和也搜得到（動作由第 134 輪 script 提供） */
    if (window.__homepage134TriangleState) {
      var triangle134 = window.__homepage134TriangleState();
      items.push({
        title: triangle134.open
          ? "關閉課堂三角形內角和（目前 " + triangle134.numberText + "）"
          : "開啟課堂三角形內角和（大三角形與角度條看三個內角加起來 180 度、第三個角與外角，目前 " +
            triangle134.numberText + "， " + triangle134.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "triangle-toggle",
        hay: "三角形 內角和 內角 第三個角 外角 銳角 直角 鈍角 數學 triangle angles ctrl+alt+t"
      });
      items.push({
        title: "清除三角形內角和練習成績（" + triangle134.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "triangle-clear",
        hay: "三角形 內角和 清除 成績 練習 triangle clear score shift+ctrl+alt+t"
      });
    }
    /* homepage-round135：課堂排列與組合也搜得到（動作由第 135 輪 script 提供） */
    if (window.__homepage135PermCombState) {
      var permcomb135 = window.__homepage135PermCombState();
      items.push({
        title: permcomb135.open
          ? "關閉課堂排列與組合（目前 " + permcomb135.numberText + "）"
          : "開啟課堂排列與組合（大圓圈與格子看排順序的排列與不排順序的組合，目前 " +
            permcomb135.numberText + "， " + permcomb135.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "permcomb-toggle",
        hay: "排列 組合 排列組合 階乘 排順序 不排順序 數學 permcomb permutation combination ctrl+alt+c"
      });
      items.push({
        title: "清除排列與組合練習成績（" + permcomb135.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "permcomb-clear",
        hay: "排列 組合 清除 成績 練習 permcomb clear score shift+ctrl+alt+c"
      });
    }
    /* homepage-round136：課堂機率也搜得到（動作由第 136 輪 script 提供） */
    if (window.__homepage136ProbabilityState) {
      var probability136 = window.__homepage136ProbabilityState();
      items.push({
        title: probability136.open
          ? "關閉課堂機率（目前 " + probability136.numberText + "）"
          : "開啟課堂機率（大球與比例條看袋中抽球、抽到紅球與藍球的機率，目前 " +
            probability136.numberText + "， " + probability136.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "probability-toggle",
        hay: "機率 抽球 紅球 藍球 百分比 隨機 數學 probability random ctrl+alt+r"
      });
      items.push({
        title: "清除機率練習成績（" + probability136.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "probability-clear",
        hay: "機率 清除 成績 練習 probability clear score shift+ctrl+alt+r"
      });
    }
    /* homepage-round137：課堂畢氏定理也搜得到（動作由第 137 輪 script 提供） */
    if (window.__homepage137PythagorasState) {
      var pythagoras137 = window.__homepage137PythagorasState();
      items.push({
        title: pythagoras137.open
          ? "關閉課堂畢氏定理（目前 " + pythagoras137.numberText + "）"
          : "開啟課堂畢氏定理（大三角形看兩股平方相加等於斜邊平方，目前 " +
            pythagoras137.numberText + "， " + pythagoras137.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "pythagoras-toggle",
        hay: "畢氏定理 勾股定理 直角三角形 斜邊 兩股 平方 數學 pythagoras hypotenuse ctrl+alt+h"
      });
      items.push({
        title: "清除畢氏定理練習成績（" + pythagoras137.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "pythagoras-clear",
        hay: "畢氏定理 清除 成績 練習 pythagoras clear score shift+ctrl+alt+h"
      });
    }
    /* homepage-round138：課堂一元二次方程式也搜得到（動作由第 138 輪 script 提供） */
    if (window.__homepage138QuadraticState) {
      var quadratic138 = window.__homepage138QuadraticState();
      items.push({
        title: quadratic138.open
          ? "關閉課堂一元二次方程式（目前 " + quadratic138.numberText + "）"
          : "開啟課堂一元二次方程式（大拋物線看判別式、實根個數、兩根和與積，目前 " +
            quadratic138.numberText + "， " + quadratic138.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "quadratic-toggle",
        hay: "一元二次 二次方程式 判別式 實根 重根 兩根和 兩根積 拋物線 數學 quadratic discriminant ctrl+alt+q"
      });
      items.push({
        title: "清除一元二次方程式練習成績（" + quadratic138.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "quadratic-clear",
        hay: "一元二次 清除 成績 練習 quadratic clear score shift+ctrl+alt+q"
      });
    }
    /* homepage-round139：課堂直線方程式也搜得到（動作由第 139 輪 script 提供） */
    if (window.__homepage139StraightLineState) {
      var straight139 = window.__homepage139StraightLineState();
      items.push({
        title: straight139.open
          ? "關閉課堂直線方程式（目前 " + straight139.numberText + "）"
          : "開啟課堂直線方程式（大座標圖看斜率、y 截距與上升下降，目前 " +
            straight139.numberText + "，" + straight139.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "straightline-toggle",
        hay: "直線方程式 斜率 截距 y截距 上升 下降 水平線 座標 數學 straight line slope intercept ctrl+alt+s"
      });
      items.push({
        title: "清除直線方程式練習成績（" + straight139.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "straightline-clear",
        hay: "直線方程式 清除 成績 練習 straightline clear score shift+ctrl+alt+s"
      });
    }
    /* homepage-round140：課堂三角函數也搜得到（動作由第 140 輪 script 提供） */
    if (window.__homepage140TrigState) {
      var trig140 = window.__homepage140TrigState();
      items.push({
        title: trig140.open
          ? "關閉課堂三角函數（目前 " + trig140.numberText + "）"
          : "開啟課堂三角函數（大直角三角形看 sin、cos、tan 與特殊角，目前 " +
            trig140.numberText + "，" + trig140.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "trig-toggle",
        hay: "三角函數 sin cos tan 正弦 餘弦 正切 特殊角 對邊 鄰邊 斜邊 數學 trigonometry ctrl+alt+j"
      });
      items.push({
        title: "清除三角函數練習成績（" + trig140.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "trig-clear",
        hay: "三角函數 清除 成績 練習 trig clear score shift+ctrl+alt+j"
      });
    }
    /* homepage-round141：課堂對數也搜得到（動作由第 141 輪 script 提供） */
    if (window.__homepage141LogarithmState) {
      var logarithm141 = window.__homepage141LogarithmState();
      items.push({
        title: logarithm141.open
          ? "關閉課堂對數（目前 " + logarithm141.numberText + "）"
          : "開啟課堂對數（大圖看底數、指數、真數與 log，目前 " +
            logarithm141.numberText + "，" + logarithm141.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "logarithm-toggle",
        hay: "對數 log 底數 真數 指數 換底 數學 logarithm ctrl+alt+l"
      });
      items.push({
        title: "清除對數練習成績（" + logarithm141.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "logarithm-clear",
        hay: "對數 清除 成績 練習 logarithm clear score shift+ctrl+alt+l"
      });
    }
    /* homepage-round142：課堂指數律也搜得到（動作由第 142 輪 script 提供） */
    if (window.__homepage142ExponentState) {
      var exponent142 = window.__homepage142ExponentState();
      items.push({
        title: exponent142.open
          ? "關閉課堂指數律（目前 " + exponent142.numberText + "）"
          : "開啟課堂指數律（大圖看同底數相乘、相除與冪的冪，目前 " +
            exponent142.numberText + "，" + exponent142.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "exponent-toggle",
        hay: "指數律 指數 底數 同底數 相乘 相除 冪 零次方 負指數 數學 exponent ctrl+alt+e"
      });
      items.push({
        title: "清除指數律練習成績（" + exponent142.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "exponent-clear",
        hay: "指數律 清除 成績 練習 exponent clear score shift+ctrl+alt+e"
      });
    }
    /* homepage-round143：課堂向量也搜得到（動作由第 143 輪 script 提供） */
    if (window.__homepage143VectorState) {
      var vector143 = window.__homepage143VectorState();
      items.push({
        title: vector143.open
          ? "關閉課堂向量（目前 " + vector143.numberText + "）"
          : "開啟課堂向量（大圖看向量加減、內積與長度，目前 " +
            vector143.numberText + "，" + vector143.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "vector-toggle",
        hay: "向量 內積 長度 分量 方向 加法 減法 數學 vector ctrl+alt+v"
      });
      items.push({
        title: "清除向量練習成績（" + vector143.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "vector-clear",
        hay: "向量 清除 成績 練習 vector clear score shift+ctrl+alt+v"
      });
    }
    /* homepage-round144：課堂矩陣也搜得到（動作由第 144 輪 script 提供） */
    if (window.__homepage144MatrixState) {
      var matrix144 = window.__homepage144MatrixState();
      items.push({
        title: matrix144.open
          ? "關閉課堂矩陣（目前 " + matrix144.numberText + "）"
          : "開啟課堂矩陣（大圖看矩陣乘法、行列式與轉置，目前 " +
            matrix144.numberText + "，" + matrix144.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "matrix-toggle",
        hay: "矩陣 乘法 行列式 轉置 元素 列 行 數學 matrix determinant transpose ctrl+alt+m"
      });
      items.push({
        title: "清除矩陣練習成績（" + matrix144.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "matrix-clear",
        hay: "矩陣 清除 成績 練習 matrix clear score shift+ctrl+alt+m"
      });
    }
    /* homepage-round145：課堂微分也搜得到（動作由第 145 輪 script 提供） */
    if (window.__homepage145DerivativeState) {
      var derivative145 = window.__homepage145DerivativeState();
      items.push({
        title: derivative145.open
          ? "關閉課堂微分（目前 " + derivative145.numberText + "）"
          : "開啟課堂微分（大圖看冪次法則、切線斜率與二階導函數，目前 " +
            derivative145.numberText + "，" + derivative145.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "derivative-toggle",
        hay: "微分 導函數 冪次法則 切線 斜率 二階 常數 數學 derivative ctrl+alt+d"
      });
      items.push({
        title: "清除微分練習成績（" + derivative145.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "derivative-clear",
        hay: "微分 清除 成績 練習 derivative clear score shift+ctrl+alt+d"
      });
    }
    /* homepage-round146：課堂積分也搜得到（動作由第 146 輪 script 提供） */
    if (window.__homepage146IntegralState) {
      var integral146 = window.__homepage146IntegralState();
      items.push({
        title: integral146.open
          ? "關閉課堂積分（目前 " + integral146.numberText + "）"
          : "開啟課堂積分（大圖看反導函數、定積分與積分常數 C，目前 " +
            integral146.numberText + "，" + integral146.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "integral-toggle",
        hay: "積分 反導函數 定積分 不定積分 面積 常數 數學 integral antiderivative ctrl+alt+i"
      });
      items.push({
        title: "清除積分練習成績（" + integral146.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "integral-clear",
        hay: "積分 清除 成績 練習 integral clear score shift+ctrl+alt+i"
      });
    }
    /* homepage-round147：課堂複數也搜得到（動作由第 147 輪 script 提供） */
    if (window.__homepage147ComplexState) {
      var complex147 = window.__homepage147ComplexState();
      items.push({
        title: complex147.open
          ? "關閉課堂複數（目前 " + complex147.numberText + "）"
          : "開啟課堂複數（大圖看實部、虛部、共軛與模長，目前 " +
            complex147.numberText + "，" + complex147.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "complex-toggle",
        hay: "複數 實部 虛部 共軛 模長 i 數學 complex conjugate modulus ctrl+alt+z"
      });
      items.push({
        title: "清除複數練習成績（" + complex147.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "complex-clear",
        hay: "複數 清除 成績 練習 complex clear score shift+ctrl+alt+z"
      });
    }
    /* homepage-round148：課堂集合也搜得到（動作由第 148 輪 script 提供） */
    if (window.__homepage148SetsState) {
      var sets148 = window.__homepage148SetsState();
      items.push({
        title: sets148.open
          ? "關閉課堂集合（目前 " + sets148.numberText + "）"
          : "開啟課堂集合（大圖看聯集、交集、差集與元素個數，目前 " +
            sets148.numberText + "，" + sets148.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "sets-toggle",
        hay: "集合 聯集 交集 差集 元素 個數 數學 sets union intersection ctrl+alt+u"
      });
      items.push({
        title: "清除集合練習成績（" + sets148.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "sets-clear",
        hay: "集合 清除 成績 練習 sets clear score shift+ctrl+alt+u"
      });
    }
    /* homepage-round149：課堂不等式也搜得到（動作由第 149 輪 script 提供） */
    if (window.__homepage149InequalityState) {
      var ineq149 = window.__homepage149InequalityState();
      items.push({
        title: ineq149.open
          ? "關閉課堂不等式（目前 " + ineq149.numberText + "）"
          : "開啟課堂不等式（大圖看移項、除以負數變號與整數解，目前 " +
            ineq149.numberText + "，" + ineq149.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "inequality-toggle",
        hay: "不等式 移項 變號 整數解 大於 小於 數學 inequality ctrl+alt+k"
      });
      items.push({
        title: "清除不等式練習成績（" + ineq149.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "inequality-clear",
        hay: "不等式 清除 成績 練習 inequality clear score shift+ctrl+alt+k"
      });
    }
    /* homepage-round150：課堂中位數與眾數也搜得到（動作由第 150 輪 script 提供） */
    if (window.__homepage150StatsState) {
      var stats150 = window.__homepage150StatsState();
      items.push({
        title: stats150.open
          ? "關閉課堂中位數與眾數（目前 " + stats150.numberText + "）"
          : "開啟課堂中位數與眾數（大圖看先排序、偶數個取中間兩數平均與出現最多次，目前 " +
            stats150.numberText + "，" + stats150.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "stats-toggle",
        hay: "中位數 眾數 平均數 全距 統計 排序 數學 median mode ctrl+alt+o"
      });
      items.push({
        title: "清除中位數與眾數練習成績（" + stats150.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "stats-clear",
        hay: "中位數 眾數 清除 成績 練習 stats clear score shift+ctrl+alt+o"
      });
    }
    /* homepage-round151：課堂標準差與變異數也搜得到（動作由第 151 輪 script 提供） */
    if (window.__homepage151SpreadState) {
      var spread151 = window.__homepage151SpreadState();
      items.push({
        title: spread151.open
          ? "關閉課堂標準差與變異數（目前 " + spread151.numberText + "）"
          : "開啟課堂標準差與變異數（大圖看資料散不散、離均差平方與開根號，目前 " +
            spread151.numberText + "，" + spread151.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "spread-toggle",
        hay: "標準差 變異數 離均差 離散程度 統計 數學 standard deviation variance ctrl+alt+y"
      });
      items.push({
        title: "清除標準差與變異數練習成績（" + spread151.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "spread-clear",
        hay: "標準差 變異數 清除 成績 練習 spread clear score shift+ctrl+alt+y"
      });
    }

    /* homepage-round152：課堂加權平均也搜得到（動作由第 152 輪 script 提供） */
    if (window.__homepage152WeightedState) {
      var weighted152 = window.__homepage152WeightedState();
      items.push({
        title: weighted152.open
          ? "關閉課堂加權平均（目前 " + weighted152.numberText + "）"
          : "開啟課堂加權平均（大圖看分數乘權重、除以權重總和，目前 " +
            weighted152.numberText + "，" + weighted152.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "weighted-toggle",
        hay: "加權平均 權重 成績比重 統計 數學 weighted average ctrl+alt+w"
      });
      items.push({
        title: "清除加權平均練習成績（" + weighted152.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "weighted-clear",
        hay: "加權平均 權重 清除 成績 練習 weighted clear score shift+ctrl+alt+w"
      });
    }
    /* homepage-round153：課堂百分位數與四分位距也搜得到（動作由第 153 輪 script 提供） */
    if (window.__homepage153PercentileState) {
      var pct153 = window.__homepage153PercentileState();
      items.push({
        title: pct153.open
          ? "關閉課堂百分位數與四分位距（目前 " + pct153.numberText + "）"
          : "開啟課堂百分位數與四分位距（大圖看先排序、Q1、中位數、Q3 與四分位距，目前 " +
            pct153.numberText + "，" + pct153.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "percentile-toggle",
        hay: "百分位數 四分位數 四分位距 Q1 Q3 統計 數學 percentile quartile ctrl+alt+1"
      });
      items.push({
        title: "清除百分位數與四分位距練習成績（" + pct153.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "percentile-clear",
        hay: "百分位數 四分位距 清除 成績 練習 percentile clear score shift+ctrl+alt+1"
      });
    }
    /* homepage-round154：課堂全距與平均差也搜得到（動作由第 154 輪 script 提供） */
    if (window.__homepage154RangeMadState) {
      var mad154 = window.__homepage154RangeMadState();
      items.push({
        title: mad154.open
          ? "關閉課堂全距與平均差（目前 " + mad154.numberText + "）"
          : "開啟課堂全距與平均差（大圖看最大值減最小值、離均差絕對值平均，目前 " +
            mad154.numberText + "，" + mad154.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "range-mad-toggle",
        hay: "全距 平均差 離均差 絕對值 離散程度 統計 數學 range mean deviation ctrl+alt+2"
      });
      items.push({
        title: "清除全距與平均差練習成績（" + mad154.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "range-mad-clear",
        hay: "全距 平均差 清除 成績 練習 range mad clear score shift+ctrl+alt+2"
      });
    }
    /* homepage-round155：課堂標準分數也搜得到（動作由第 155 輪 script 提供） */
    if (window.__homepage155ZScoreState) {
      var z155 = window.__homepage155ZScoreState();
      items.push({
        title: z155.open
          ? "關閉課堂標準分數（目前 " + z155.numberText + "）"
          : "開啟課堂標準分數（大圖看最大值高於平均幾個標準差，目前 " +
            z155.numberText + "，" + z155.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "zscore-toggle",
        hay: "標準分數 z分數 z-score 標準差 平均數 統計 數學 zscore ctrl+alt+3"
      });
      items.push({
        title: "清除標準分數練習成績（" + z155.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "zscore-clear",
        hay: "標準分數 z分數 清除 成績 練習 zscore clear score shift+ctrl+alt+3"
      });
    }
    /* homepage-round156：課堂盒鬚圖也搜得到（動作由第 156 輪 script 提供） */
    if (window.__homepage156BoxPlotState) {
      var box156 = window.__homepage156BoxPlotState();
      items.push({
        title: box156.open
          ? "關閉課堂盒鬚圖（目前 " + box156.numberText + "）"
          : "開啟課堂盒鬚圖（大圖看最小值、Q1、中位數、Q3、最大值，目前 " +
            box156.numberText + "，" + box156.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "boxplot-toggle",
        hay: "盒鬚圖 箱形圖 五數概括 Q1 Q3 中位數 四分位距 統計 數學 boxplot box plot ctrl+alt+4"
      });
      items.push({
        title: "清除盒鬚圖練習成績（" + box156.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "boxplot-clear",
        hay: "盒鬚圖 箱形圖 清除 成績 練習 boxplot clear score shift+ctrl+alt+4"
      });
    }
    /* homepage-round157：課堂離群值也搜得到（動作由第 157 輪 script 提供） */
    if (window.__homepage157OutlierState) {
      var out157 = window.__homepage157OutlierState();
      items.push({
        title: out157.open
          ? "關閉課堂離群值（目前 " + out157.numberText + "）"
          : "開啟課堂離群值（大圖看下界與上界、界外就是離群值，目前 " +
            out157.numberText + "，" + out157.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "outlier-toggle",
        hay: "離群值 異常值 下界 上界 四分位距 統計 數學 outlier fence ctrl+alt+5"
      });
      items.push({
        title: "清除離群值練習成績（" + out157.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "outlier-clear",
        hay: "離群值 異常值 清除 成績 練習 outlier clear score shift+ctrl+alt+5"
      });
    }
    /* homepage-round158：課堂幾何平均數也搜得到（動作由第 158 輪 script 提供） */
    if (window.__homepage158GeoMeanState) {
      var geo158 = window.__homepage158GeoMeanState();
      items.push({
        title: geo158.open
          ? "關閉課堂幾何平均數（目前 " + geo158.numberText + "）"
          : "開啟課堂幾何平均數（大圖看幾何平均與算術平均，目前 " +
            geo158.numberText + "，" + geo158.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "geomean-toggle",
        hay: "幾何平均數 幾何平均 算術平均 連乘 開根號 統計 數學 geomean geometric ctrl+alt+6"
      });
      items.push({
        title: "清除幾何平均數練習成績（" + geo158.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "geomean-clear",
        hay: "幾何平均數 清除 成績 練習 geomean clear score shift+ctrl+alt+6"
      });
    }
    /* homepage-round159：課堂調和平均數也搜得到（動作由第 159 輪 script 提供） */
    if (window.__homepage159HarmMeanState) {
      var harm159 = window.__homepage159HarmMeanState();
      items.push({
        title: harm159.open
          ? "關閉課堂調和平均數（目前 " + harm159.numberText + "）"
          : "開啟課堂調和平均數（大圖看調和平均與算術平均，目前 " +
            harm159.numberText + "，" + harm159.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "harmmean-toggle",
        hay: "調和平均數 調和平均 算術平均 倒數 平均速率 統計 數學 harmmean harmonic ctrl+alt+7"
      });
      items.push({
        title: "清除調和平均數練習成績（" + harm159.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "harmmean-clear",
        hay: "調和平均數 清除 成績 練習 harmmean clear score shift+ctrl+alt+7"
      });
    }
    /* homepage-round160：課堂均方根也搜得到（動作由第 160 輪 script 提供） */
    if (window.__homepage160RmsState) {
      var rms160 = window.__homepage160RmsState();
      items.push({
        title: rms160.open
          ? "關閉課堂均方根（目前 " + rms160.numberText + "）"
          : "開啟課堂均方根（大圖看均方根與算術平均，目前 " +
            rms160.numberText + "，" + rms160.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "rms-toggle",
        hay: "均方根 平方平均 開根號 算術平均 統計 數學 rms quadratic ctrl+alt+8"
      });
      items.push({
        title: "清除均方根練習成績（" + rms160.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "rms-clear",
        hay: "均方根 清除 成績 練習 rms clear score shift+ctrl+alt+8"
      });
    }
    /* homepage-round161：課堂截尾平均數也搜得到（動作由第 161 輪 script 提供） */
    if (window.__homepage161TrimMeanState) {
      var trim161 = window.__homepage161TrimMeanState();
      items.push({
        title: trim161.open
          ? "關閉課堂截尾平均數（目前 " + trim161.numberText + "）"
          : "開啟課堂截尾平均數（大圖看截尾平均與算術平均，目前 " +
            trim161.numberText + "，" + trim161.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "trimmean-toggle",
        hay: "截尾平均數 去掉極端值 算術平均 統計 數學 trimmed mean ctrl+alt+9"
      });
      items.push({
        title: "清除截尾平均數練習成績（" + trim161.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "trimmean-clear",
        hay: "截尾平均數 清除 成績 練習 trimmed clear score shift+ctrl+alt+9"
      });
    }
    /* homepage-round162：課堂中程數也搜得到（動作由第 162 輪 script 提供） */
    if (window.__homepage162MidRangeState) {
      var mid162 = window.__homepage162MidRangeState();
      items.push({
        title: mid162.open
          ? "關閉課堂中程數（目前 " + mid162.numberText + "）"
          : "開啟課堂中程數（大圖看中程數與算術平均，目前 " +
            mid162.numberText + "，" + mid162.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "midrange-toggle",
        hay: "中程數 最小 最大 正中間 全距 算術平均 統計 數學 midrange ctrl+alt+0"
      });
      items.push({
        title: "清除中程數練習成績（" + mid162.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "midrange-clear",
        hay: "中程數 清除 成績 練習 midrange clear score shift+ctrl+alt+0"
      });
    }
    /* homepage-round163：課堂變異係數也搜得到（動作由第 163 輪 script 提供） */
    if (window.__homepage163CvState) {
      var cv163 = window.__homepage163CvState();
      items.push({
        title: cv163.open
          ? "關閉課堂變異係數（目前 " + cv163.numberText + "）"
          : "開啟課堂變異係數（大圖看平均加減標準差，目前 " +
            cv163.numberText + "，" + cv163.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "cv-toggle",
        hay: "變異係數 標準差 百分比 分散 算術平均 統計 數學 coefficient variation cv ctrl+alt+`"
      });
      items.push({
        title: "清除變異係數練習成績（" + cv163.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "cv-clear",
        hay: "變異係數 清除 成績 練習 cv clear score shift+ctrl+alt+`"
      });
    }
    /* homepage-round164：課堂偏態係數也搜得到（動作由第 164 輪 script 提供） */
    if (window.__homepage164SkewState) {
      var skew164 = window.__homepage164SkewState();
      items.push({
        title: skew164.open
          ? "關閉課堂偏態係數（目前 " + skew164.numberText + "）"
          : "開啟課堂偏態係數（大圖看資料往哪邊偏，目前 " +
            skew164.numberText + "，" + skew164.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "skew-toggle",
        hay: "偏態係數 左偏 右偏 對稱 中位數 算術平均 統計 數學 skewness skew ctrl+alt+;"
      });
      items.push({
        title: "清除偏態係數練習成績（" + skew164.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "skew-clear",
        hay: "偏態係數 清除 成績 練習 skew clear score shift+ctrl+alt+;"
      });
    }
    /* homepage-round165：課堂峰度也搜得到（動作由第 165 輪 script 提供） */
    if (window.__homepage165KurtState) {
      var kurt165 = window.__homepage165KurtState();
      items.push({
        title: kurt165.open
          ? "關閉課堂峰度（目前 " + kurt165.numberText + "）"
          : "開啟課堂峰度（大圖看資料是尖峰還是平坦，目前 " +
            kurt165.numberText + "，" + kurt165.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "kurt-toggle",
        hay: "峰度 超額峰度 尖峰 平坦 常態 標準差 統計 數學 kurtosis kurt ctrl+alt+'"
      });
      items.push({
        title: "清除峰度練習成績（" + kurt165.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "kurt-clear",
        hay: "峰度 清除 成績 練習 kurt clear score shift+ctrl+alt+'"
      });
    }
    /* homepage-round166：課堂四分位差係數也搜得到（動作由第 166 輪 script 提供） */
    if (window.__homepage166QcoefState) {
      var qcoef166 = window.__homepage166QcoefState();
      items.push({
        title: qcoef166.open
          ? "關閉課堂四分位差係數（目前 " + qcoef166.numberText + "）"
          : "開啟課堂四分位差係數（大圖看中間一半有多分散，目前 " +
            qcoef166.numberText + "，" + qcoef166.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "qcoef-toggle",
        hay: "四分位差係數 四分位距 Q1 Q3 中間一半 分散 統計 數學 quartile coefficient qcoef ctrl+alt+."
      });
      items.push({
        title: "清除四分位差係數練習成績（" + qcoef166.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "qcoef-clear",
        hay: "四分位差係數 清除 成績 練習 qcoef clear score shift+ctrl+alt+."
      });
    }
    /* homepage-round167：課堂中位數絕對偏差也搜得到（動作由第 167 輪 script 提供） */
    if (window.__homepage167MedMadState) {
      var medmad167 = window.__homepage167MedMadState();
      items.push({
        title: medmad167.open
          ? "關閉課堂中位數絕對偏差（目前 " + medmad167.numberText + "）"
          : "開啟課堂中位數絕對偏差（大圖看中間的數離中位數多遠，目前 " +
            medmad167.numberText + "，" + medmad167.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "medmad-toggle",
        hay: "中位數絕對偏差 中位數 平均差 分散 統計 數學 median absolute deviation medmad ctrl+alt+,"
      });
      items.push({
        title: "清除中位數絕對偏差練習成績（" + medmad167.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "medmad-clear",
        hay: "中位數絕對偏差 清除 成績 練習 medmad clear score shift+ctrl+alt+,"
      });
    }
    /* homepage-round168：課堂標準誤也搜得到（動作由第 168 輪 script 提供） */
    if (window.__homepage168SeState) {
      var se168 = window.__homepage168SeState();
      items.push({
        title: se168.open
          ? "關閉課堂標準誤（目前 " + se168.numberText + "）"
          : "開啟課堂標準誤（大圖看平均數有多穩，目前 " +
            se168.numberText + "，" + se168.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "se-toggle",
        hay: "標準誤 平均數 標準差 穩定 統計 數學 standard error se ctrl+alt+/"
      });
      items.push({
        title: "清除標準誤練習成績（" + se168.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "se-clear",
        hay: "標準誤 清除 成績 練習 se clear score shift+ctrl+alt+/"
      });
    }
    /* homepage-round169：課堂信賴區間也搜得到（動作由第 169 輪 script 提供） */
    if (window.__homepage169CiState) {
      var ci169 = window.__homepage169CiState();
      items.push({
        title: ci169.open
          ? "關閉課堂信賴區間（目前 " + ci169.numberText + "）"
          : "開啟課堂信賴區間（大圖看平均數的信賴區間，目前 " +
            ci169.numberText + "，" + ci169.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "ci-toggle",
        hay: "信賴區間 平均數 標準誤 誤差 統計 數學 confidence interval ci ctrl+alt+-"
      });
      items.push({
        title: "清除信賴區間練習成績（" + ci169.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "ci-clear",
        hay: "信賴區間 清除 成績 練習 ci clear score shift+ctrl+alt+-"
      });
    }
    /* homepage-round170：課堂檢定統計量也搜得到（動作由第 170 輪 script 提供） */
    if (window.__homepage170ZtestState) {
      var z170 = window.__homepage170ZtestState();
      items.push({
        title: z170.open
          ? "關閉課堂檢定統計量（目前 " + z170.numberText + "）"
          : "開啟課堂檢定統計量（大圖看平均數離假設平均幾個標準誤，目前 " +
            z170.numberText + "，" + z170.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "ztest-toggle",
        hay: "檢定統計量 假設平均 平均數 標準誤 統計 數學 z test ctrl+alt+="
      });
      items.push({
        title: "清除檢定統計量練習成績（" + z170.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "ztest-clear",
        hay: "檢定統計量 清除 成績 練習 ztest clear score shift+ctrl+alt+="
      });
    }
    /* homepage-round171：課堂 p 值也搜得到（動作由第 171 輪 script 提供） */
    if (window.__homepage171PvalueState) {
      var p171 = window.__homepage171PvalueState();
      items.push({
        title: p171.open
          ? "關閉課堂 p 值（目前 " + p171.numberText + "）"
          : "開啟課堂 p 值（大圖看平均數偏離假設平均的機率，目前 " +
            p171.numberText + "，" + p171.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "pvalue-toggle",
        hay: "p值 p value 機率 假設平均 檢定統計量 統計 數學 ctrl+alt+["
      });
      items.push({
        title: "清除 p 值練習成績（" + p171.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "pvalue-clear",
        hay: "p值 清除 成績 練習 pvalue clear score shift+ctrl+alt+["
      });
    }
    /* homepage-round172：課堂效果量也搜得到（動作由第 172 輪 script 提供） */
    if (window.__homepage172EffectState) {
      var e172 = window.__homepage172EffectState();
      items.push({
        title: e172.open
          ? "關閉課堂效果量（目前 " + e172.numberText + "）"
          : "開啟課堂效果量（大圖看平均數離假設平均幾個標準差，目前 " +
            e172.numberText + "，" + e172.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "effect-toggle",
        hay: "效果量 cohen d 假設平均 標準差 差距 統計 數學 ctrl+alt+]"
      });
      items.push({
        title: "清除效果量練習成績（" + e172.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "effect-clear",
        hay: "效果量 清除 成績 練習 effect clear score shift+ctrl+alt+]"
      });
    }
    /* homepage-round173：課堂檢定力也搜得到（動作由第 173 輪 script 提供） */
    if (window.__homepage173PowerState) {
      var e173 = window.__homepage173PowerState();
      items.push({
        title: e173.open
          ? "關閉課堂檢定力（目前 " + e173.numberText + "）"
          : "開啟課堂檢定力（大圖看真有效果時驗得出來的機會，目前 " +
            e173.numberText + "，" + e173.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "power-toggle",
        hay: "檢定力 power 機會 樣本數 效果 假設平均 統計 數學 ctrl+alt+\\"
      });
      items.push({
        title: "清除檢定力練習成績（" + e173.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "power-clear",
        hay: "檢定力 清除 成績 練習 power clear score shift+ctrl+alt+\\"
      });
    }
    /* homepage-round174：課堂所需樣本數也搜得到（動作由第 174 輪 script 提供） */
    if (window.__homepage174SampleState) {
      var e174 = window.__homepage174SampleState();
      items.push({
        title: e174.open
          ? "關閉課堂所需樣本數（目前 " + e174.numberText + "）"
          : "開啟課堂所需樣本數（大圖看要收幾個才驗得出來，目前 " +
            e174.numberText + "，" + e174.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "sample-toggle",
        hay: "所需樣本數 樣本數 sample size 個數 檢定力 效果量 統計 數學 ctrl+alt+enter"
      });
      items.push({
        title: "清除所需樣本數練習成績（" + e174.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "sample-clear",
        hay: "所需樣本數 清除 成績 練習 sample clear score shift+ctrl+alt+enter"
      });
    }
    /* homepage-round175：課堂預測區間也搜得到（動作由第 175 輪 script 提供） */
    if (window.__homepage175PredictState) {
      var e175 = window.__homepage175PredictState();
      items.push({
        title: e175.open
          ? "關閉課堂預測區間（目前 " + e175.numberText + "）"
          : "開啟課堂預測區間（大圖看下一個數字大概落在哪裡，目前 " +
            e175.numberText + "，" + e175.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "predict-toggle",
        hay: "預測區間 下一個 區間 信賴區間 平均數 標準差 統計 數學 ctrl+alt+backspace"
      });
      items.push({
        title: "清除預測區間練習成績（" + e175.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "predict-clear",
        hay: "預測區間 清除 成績 練習 predict clear score shift+ctrl+alt+backspace"
      });
    }
    /* homepage-round176：課堂樣本標準差也搜得到（動作由第 176 輪 script 提供） */
    if (window.__homepage176SampSdState) {
      var e176 = window.__homepage176SampSdState();
      items.push({
        title: e176.open
          ? "關閉課堂樣本標準差（目前 " + e176.numberText + "）"
          : "開啟課堂樣本標準差（大圖看除以個數減一的分散，目前 " +
            e176.numberText + "，" + e176.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "sampsd-toggle",
        hay: "樣本標準差 標準差 變異數 分散 母體 統計 數學 ctrl+alt+home"
      });
      items.push({
        title: "清除樣本標準差練習成績（" + e176.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "sampsd-clear",
        hay: "樣本標準差 清除 成績 練習 sampsd clear score shift+ctrl+alt+home"
      });
    }
    /* homepage-round177：課堂自由度也搜得到（動作由第 177 輪 script 提供） */
    if (window.__homepage177DfState) {
      var e177 = window.__homepage177DfState();
      items.push({
        title: e177.open
          ? "關閉課堂自由度（目前 " + e177.numberText + "）"
          : "開啟課堂自由度（大圖看個數減一是怎麼來的，目前 " +
            e177.numberText + "，" + e177.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "df-toggle",
        hay: "自由度 個數減一 樣本標準差 統計 數學 ctrl+alt+end"
      });
      items.push({
        title: "清除自由度練習成績（" + e177.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "df-clear",
        hay: "自由度 清除 成績 練習 df clear score shift+ctrl+alt+end"
      });
    }
    /* homepage-round178：課堂 t 臨界值也搜得到（動作由第 178 輪 script 提供） */
    if (window.__homepage178TcritState) {
      var e178 = window.__homepage178TcritState();
      items.push({
        title: e178.open
          ? "關閉課堂 t 臨界值（目前 " + e178.numberText + "）"
          : "開啟課堂 t 臨界值（大圖看小樣本門檻為什麼比 1.96 高，目前 " +
            e178.numberText + "，" + e178.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "tcrit-toggle",
        hay: "t 臨界值 門檻 自由度 小樣本 統計 數學 ctrl+alt+pageup"
      });
      items.push({
        title: "清除 t 臨界值練習成績（" + e178.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "tcrit-clear",
        hay: "t 臨界值 清除 成績 練習 tcrit clear score shift+ctrl+alt+pageup"
      });
    }
    /* homepage-round179：課堂邊際誤差也搜得到（動作由第 179 輪 script 提供） */
    if (window.__homepage179MarginState) {
      var e179 = window.__homepage179MarginState();
      items.push({
        title: e179.open
          ? "關閉課堂邊際誤差（目前 " + e179.numberText + "）"
          : "開啟課堂邊際誤差（大圖看平均數上下要留多寬，目前 " +
            e179.numberText + "，" + e179.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "margin-toggle",
        hay: "邊際誤差 誤差範圍 t 臨界值 標準誤 信賴區間 統計 數學 ctrl+alt+pagedown"
      });
      items.push({
        title: "清除邊際誤差練習成績（" + e179.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "margin-clear",
        hay: "邊際誤差 清除 成績 練習 margin clear score shift+ctrl+alt+pagedown"
      });
    }
    /* homepage-round180：課堂 t 信賴區間也搜得到（動作由第 180 輪 script 提供） */
    if (window.__homepage180TciState) {
      var e180 = window.__homepage180TciState();
      items.push({
        title: e180.open
          ? "關閉課堂 t 信賴區間（目前 " + e180.numberText + "）"
          : "開啟課堂 t 信賴區間（大圖看假設平均 5 是否落在區間裡，目前 " +
            e180.numberText + "，" + e180.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "tci-toggle",
        hay: "t 信賴區間 假設平均 區間寬度 邊際誤差 小樣本 統計 數學 ctrl+alt+insert"
      });
      items.push({
        title: "清除 t 信賴區間練習成績（" + e180.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "tci-clear",
        hay: "t 信賴區間 清除 成績 練習 tci clear score shift+ctrl+alt+insert"
      });
    }
    /* homepage-round181：課堂 t 檢定統計量也搜得到（動作由第 181 輪 script 提供） */
    if (window.__homepage181TtestState) {
      var e181 = window.__homepage181TtestState();
      items.push({
        title: e181.open
          ? "關閉課堂 t 檢定統計量（目前 " + e181.numberText + "）"
          : "開啟課堂 t 檢定統計量（大圖看平均數離假設平均 5 有幾個樣本標準誤，目前 " +
            e181.numberText + "，" + e181.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "ttest-toggle",
        hay: "t 檢定統計量 假設平均 樣本標準誤 t 臨界值 顯著 小樣本 統計 數學 ctrl+alt+arrowup"
      });
      items.push({
        title: "清除 t 檢定統計量練習成績（" + e181.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "ttest-clear",
        hay: "t 檢定統計量 清除 成績 練習 ttest clear score shift+ctrl+alt+arrowup"
      });
    }
    /* homepage-round182：課堂 t 檢定 p 值也搜得到（動作由第 182 輪 script 提供） */
    if (window.__homepage182TpState) {
      var e182 = window.__homepage182TpState();
      items.push({
        title: e182.open
          ? "關閉課堂 t 檢定 p 值（目前 " + e182.numberText + "）"
          : "開啟課堂 t 檢定 p 值（大圖看假設平均 5 為真時出現這麼極端平均數的機會，目前 " +
            e182.numberText + "，" + e182.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "tp-toggle",
        hay: "t 檢定 p 值 雙尾 顯著 自由度 假設平均 小樣本 統計 數學 ctrl+alt+arrowdown"
      });
      items.push({
        title: "清除 t 檢定 p 值練習成績（" + e182.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "tp-clear",
        hay: "t 檢定 p 值 清除 成績 練習 tp clear score shift+ctrl+alt+arrowdown"
      });
    }
    /* homepage-round183：課堂第一型錯誤 α 也搜得到（動作由第 183 輪 script 提供） */
    if (window.__homepage183AlphaState) {
      var e183 = window.__homepage183AlphaState();
      items.push({
        title: e183.open
          ? "關閉課堂第一型錯誤 α（目前 " + e183.numberText + "）"
          : "開啟課堂第一型錯誤 α（大圖看假設平均 5 成立時誤判顯著的機會，目前 " +
            e183.numberText + "，" + e183.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "alpha-toggle",
        hay: "第一型錯誤 alpha 顯著水準 假陽性 誤判 p 值 統計 數學 ctrl+alt+arrowleft"
      });
      items.push({
        title: "清除第一型錯誤 α 練習成績（" + e183.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "alpha-clear",
        hay: "第一型錯誤 alpha 清除 成績 練習 clear score shift+ctrl+alt+arrowleft"
      });
    }
    /* homepage-round184：課堂第二型錯誤 β 也搜得到（動作由第 184 輪 script 提供） */
    if (window.__homepage184BetaState) {
      var e184 = window.__homepage184BetaState();
      items.push({
        title: e184.open
          ? "關閉課堂第二型錯誤 β（目前 " + e184.numberText + "）"
          : "開啟課堂第二型錯誤 β（大圖看真的平均不等於 5 時檢定漏掉差異的機會，目前 " +
            e184.numberText + "，" + e184.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "beta-toggle",
        hay: "第二型錯誤 beta 檢定力 假陰性 漏掉 alpha 統計 數學 ctrl+alt+arrowright"
      });
      items.push({
        title: "清除第二型錯誤 β 練習成績（" + e184.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "beta-clear",
        hay: "第二型錯誤 beta 清除 成績 練習 clear score shift+ctrl+alt+arrowright"
      });
    }
    /* homepage-round185：課堂臨界平均數也搜得到（動作由第 185 輪 script 提供） */
    if (window.__homepage185CritMeanState) {
      var e185 = window.__homepage185CritMeanState();
      items.push({
        title: e185.open
          ? "關閉課堂臨界平均數（目前 " + e185.numberText + "）"
          : "開啟課堂臨界平均數（大圖看平均數要超過哪兩個門檻才判定顯著，目前 " +
            e185.numberText + "，" + e185.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "critmean-toggle",
        hay: "臨界平均數 門檻 拒絕區 顯著 t 檢定 統計 數學 ctrl+alt+space"
      });
      items.push({
        title: "清除臨界平均數練習成績（" + e185.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "critmean-clear",
        hay: "臨界平均數 清除 成績 練習 clear score shift+ctrl+alt+space"
      });
    }
    /* homepage-round186：課堂單尾檢定也搜得到（動作由第 186 輪 script 提供） */
    if (window.__homepage186OneTailState) {
      var e186 = window.__homepage186OneTailState();
      items.push({
        title: e186.open
          ? "關閉課堂單尾檢定（目前 " + e186.numberText + "）"
          : "開啟課堂單尾檢定（大圖看只問平均有沒有大於 5 時門檻為什麼比較低，目前 " +
            e186.numberText + "，" + e186.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "onetail-toggle",
        hay: "單尾檢定 單尾 雙尾 上尾 門檻 顯著 t 檢定 統計 數學 ctrl+alt+f1"
      });
      items.push({
        title: "清除單尾檢定練習成績（" + e186.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "onetail-clear",
        hay: "單尾檢定 清除 成績 練習 clear score shift+ctrl+alt+f1"
      });
    }
    /* homepage-round187：課堂相關係數也搜得到（動作由第 187 輪 script 提供） */
    if (window.__homepage187CorrState) {
      var e187 = window.__homepage187CorrState();
      items.push({
        title: e187.open
          ? "關閉課堂相關係數（目前 " + e187.numberText + "）"
          : "開啟課堂相關係數（大圖看兩組數字有沒有一起變大變小，目前 " +
            e187.numberText + "，" + e187.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "corr-toggle",
        hay: "相關係數 相關 正相關 負相關 共變異數 散布圖 趨勢線 統計 數學 ctrl+alt+f2"
      });
      items.push({
        title: "清除相關係數練習成績（" + e187.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "corr-clear",
        hay: "相關係數 清除 成績 練習 clear score shift+ctrl+alt+f2"
      });
    }
    /* homepage-round188：課堂迴歸預測也搜得到（動作由第 188 輪 script 提供） */
    if (window.__homepage188RegState) {
      var e188 = window.__homepage188RegState();
      items.push({
        title: e188.open
          ? "關閉課堂迴歸預測（目前 " + e188.numberText + "）"
          : "開啟課堂迴歸預測（大圖用迴歸線預測 x 是 10 時 y 約多少，目前 " +
            e188.numberText + "，" + e188.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "reg-toggle",
        hay: "迴歸預測 迴歸線 預測值 殘差 最小平方法 rmse 統計 數學 ctrl+alt+f3"
      });
      items.push({
        title: "清除迴歸預測練習成績（" + e188.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "reg-clear",
        hay: "迴歸預測 清除 成績 練習 clear score shift+ctrl+alt+f3"
      });
    }
    /* homepage-round189：課堂預測區間也搜得到（動作由第 189 輪 script 提供） */
    if (window.__homepage189PredIntState) {
      var e189 = window.__homepage189PredIntState();
      items.push({
        title: e189.open
          ? "關閉課堂預測區間（目前 " + e189.numberText + "）"
          : "開啟課堂預測區間（大圖看 x 是 10 時新的一個 y 大概落在哪個範圍，目前 " +
            e189.numberText + "，" + e189.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "predint-toggle",
        hay: "預測區間 新觀測值 平均信賴區間 迴歸 殘差標準差 統計 數學 ctrl+alt+f4"
      });
      items.push({
        title: "清除預測區間練習成績（" + e189.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "predint-clear",
        hay: "預測區間 清除 成績 練習 clear score shift+ctrl+alt+f4"
      });
    }
    /* homepage-round190：課堂斜率檢定也搜得到（動作由第 190 輪 script 提供） */
    if (window.__homepage190SlopeState) {
      var e190 = window.__homepage190SlopeState();
      items.push({
        title: e190.open
          ? "關閉課堂斜率檢定（目前 " + e190.numberText + "）"
          : "開啟課堂斜率檢定（大圖看迴歸線斜率算不算真的不為 0，目前 " +
            e190.numberText + "，" + e190.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "slope-toggle",
        hay: "斜率檢定 斜率 標準誤 t值 p值 迴歸 顯著 統計 數學 ctrl+alt+f5"
      });
      items.push({
        title: "清除斜率檢定練習成績（" + e190.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "slope-clear",
        hay: "斜率檢定 清除 成績 練習 clear score shift+ctrl+alt+f5"
      });
    }
    /* homepage-round191：課堂迴歸 F 檢定也搜得到（動作由第 191 輪 script 提供） */
    if (window.__homepage191FtestState) {
      var e191 = window.__homepage191FtestState();
      items.push({
        title: e191.open
          ? "關閉課堂迴歸 F 檢定（目前 " + e191.numberText + "）"
          : "開啟課堂迴歸 F 檢定（大圖看 y 的總變化有多少被迴歸線說明，目前 " +
            e191.numberText + "，" + e191.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "ftest-toggle",
        hay: "迴歸 F 檢定 F值 SSR SSE SST 變異數分析 迴歸 顯著 統計 數學 ctrl+alt+f6"
      });
      items.push({
        title: "清除迴歸 F 檢定練習成績（" + e191.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "ftest-clear",
        hay: "迴歸 F 檢定 清除 成績 練習 clear score shift+ctrl+alt+f6"
      });
    }
    /* homepage-round192：課堂決定係數 R² 也搜得到（動作由第 192 輪 script 提供） */
    if (window.__homepage192RsqState) {
      var e192 = window.__homepage192RsqState();
      items.push({
        title: e192.open
          ? "關閉課堂決定係數 R²（目前 " + e192.numberText + "）"
          : "開啟課堂決定係數 R²（大圖看迴歸線說明了 y 總變化的百分之幾，目前 " +
            e192.numberText + "，" + e192.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "rsq-toggle",
        hay: "決定係數 R² R平方 調整後 說明百分比 迴歸 統計 數學 ctrl+alt+f7"
      });
      items.push({
        title: "清除決定係數 R² 練習成績（" + e192.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "rsq-clear",
        hay: "決定係數 R² 清除 成績 練習 clear score shift+ctrl+alt+f7"
      });
    }
    /* homepage-round193：課堂殘差標準誤也搜得到（動作由第 193 輪 script 提供） */
    if (window.__homepage193RseState) {
      var e193 = window.__homepage193RseState();
      items.push({
        title: e193.open
          ? "關閉課堂殘差標準誤（目前 " + e193.numberText + "）"
          : "開啟課堂殘差標準誤（大圖看點離迴歸線的典型距離有多遠，目前 " +
            e193.numberText + "，" + e193.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "rse-toggle",
        hay: "殘差標準誤 殘差 標準誤 RMSE MSE SSE 迴歸 統計 數學 ctrl+alt+f8"
      });
      items.push({
        title: "清除殘差標準誤練習成績（" + e193.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "rse-clear",
        hay: "殘差標準誤 清除 成績 練習 clear score shift+ctrl+alt+f8"
      });
    }
    /* homepage-round194：課堂槓桿值也搜得到（動作由第 194 輪 script 提供） */
    if (window.__homepage194LevState) {
      var e194 = window.__homepage194LevState();
      items.push({
        title: e194.open
          ? "關閉課堂槓桿值（目前 " + e194.numberText + "）"
          : "開啟課堂槓桿值（大圖看哪個點的位置最能拉動迴歸線，目前 " +
            e194.numberText + "，" + e194.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "lev-toggle",
        hay: "槓桿值 槓桿 高槓桿 影響點 迴歸 統計 數學 ctrl+alt+f9"
      });
      items.push({
        title: "清除槓桿值練習成績（" + e194.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "lev-clear",
        hay: "槓桿值 清除 成績 練習 clear score shift+ctrl+alt+f9"
      });
    }
    /* homepage-round195：課堂庫克距離也搜得到（動作由第 195 輪 script 提供） */
    if (window.__homepage195CookState) {
      var e195 = window.__homepage195CookState();
      items.push({
        title: e195.open
          ? "關閉課堂庫克距離（目前 " + e195.numberText + "）"
          : "開啟課堂庫克距離（大圖看哪個點拿掉後迴歸線移動最多，目前 " +
            e195.numberText + "，" + e195.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "cook-toggle",
        hay: "庫克距離 庫克 影響點 槓桿 殘差 迴歸 統計 數學 ctrl+alt+f10"
      });
      items.push({
        title: "清除庫克距離練習成績（" + e195.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "cook-clear",
        hay: "庫克距離 清除 成績 練習 clear score shift+ctrl+alt+f10"
      });
    }
    /* homepage-round196：課堂學生化殘差也搜得到（動作由第 196 輪 script 提供） */
    if (window.__homepage196StudState) {
      var e196 = window.__homepage196StudState();
      items.push({
        title: e196.open
          ? "關閉課堂學生化殘差（目前 " + e196.numberText + "）"
          : "開啟課堂學生化殘差（大圖看哪個點離迴歸線異常地遠、把自己拿掉後還算不算離群，目前 " +
            e196.numberText + "，" + e196.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "stud-toggle",
        hay: "學生化殘差 學生化 殘差 離群點 離群 迴歸 統計 數學 ctrl+alt+f11"
      });
      items.push({
        title: "清除學生化殘差練習成績（" + e196.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "stud-clear",
        hay: "學生化殘差 清除 成績 練習 clear score shift+ctrl+alt+f11"
      });
    }
    /* homepage-round197：課堂 DFFITS 影響力也搜得到（動作由第 197 輪 script 提供） */
    if (window.__homepage197DffState) {
      var e197 = window.__homepage197DffState();
      items.push({
        title: e197.open
          ? "關閉課堂 DFFITS 影響力（目前 " + e197.numberText + "）"
          : "開啟課堂 DFFITS 影響力（大圖看拿掉哪個點後它自己的預測值移動最多，目前 " +
            e197.numberText + "，" + e197.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "dff-toggle",
        hay: "dffits 影響力 影響點 預測值 槓桿 學生化殘差 迴歸 統計 數學 ctrl+alt+f12"
      });
      items.push({
        title: "清除 DFFITS 影響力練習成績（" + e197.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "dff-clear",
        hay: "dffits 影響力 清除 成績 練習 clear score shift+ctrl+alt+f12"
      });
    }
    /* homepage-round198：課堂 DFBETAS 斜率影響也搜得到（動作由第 198 輪 script 提供） */
    if (window.__homepage198DfbState) {
      var e198 = window.__homepage198DfbState();
      items.push({
        title: e198.open
          ? "關閉課堂 DFBETAS 斜率影響（目前 " + e198.numberText + "）"
          : "開啟課堂 DFBETAS 斜率影響（大圖看拿掉哪個點後迴歸斜率改變最多，目前 " +
            e198.numberText + "，" + e198.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "dfb-toggle",
        hay: "dfbetas 斜率影響 斜率 影響點 槓桿 學生化殘差 迴歸 統計 數學 ctrl+alt+delete"
      });
      items.push({
        title: "清除 DFBETAS 斜率影響練習成績（" + e198.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "dfb-clear",
        hay: "dfbetas 斜率影響 清除 成績 練習 clear score shift+ctrl+alt+delete"
      });
    }
    /* homepage-round199：課堂 PRESS 與預測 R² 也搜得到（動作由第 199 輪 script 提供） */
    if (window.__homepage199PressState) {
      var e199 = window.__homepage199PressState();
      items.push({
        title: e199.open
          ? "關閉課堂 PRESS 與預測 R²（目前 " + e199.numberText + "）"
          : "開啟課堂 PRESS 與預測 R²（大圖看輪流拿掉每個點再預測它自己，目前 " +
            e199.numberText + "，" + e199.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "press-toggle",
        hay: "press 預測r2 預測 刪除殘差 交叉驗證 迴歸 統計 數學 ctrl+alt+pause"
      });
      items.push({
        title: "清除 PRESS 與預測 R² 練習成績（" + e199.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "press-clear",
        hay: "press 預測r2 清除 成績 練習 clear score shift+ctrl+alt+pause"
      });
    }
    /* homepage-round208：課堂 GCV 廣義交叉驗證模型選擇也搜得到（動作由第 208 輪 script 提供） */
    if (window.__homepage208GcvState) {
      var e208 = window.__homepage208GcvState();
      items.push({
        title: e208.open
          ? "關閉課堂 GCV 廣義交叉驗證模型選擇（目前 " + e208.numberText + "）"
          : "開啟課堂 GCV 廣義交叉驗證模型選擇（大圖比較直線和曲線模型、估計沒看過的新資料預測誤差，GCV 越小越好，目前 " +
            e208.numberText + "，" + e208.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "gcv-toggle",
        hay: "gcv 廣義交叉驗證 generalized cross validation 模型選擇 預測誤差 直線 曲線 迴歸 統計 數學 ctrl+alt+numpad1"
      });
      items.push({
        title: "清除 GCV 廣義交叉驗證模型選擇練習成績（" + e208.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "gcv-clear",
        hay: "gcv 廣義交叉驗證 模型選擇 清除 成績 練習 clear score shift+ctrl+alt+numpad1"
      });
    }
    /* homepage-round209：課堂 FPE 最終預測誤差模型選擇也搜得到（動作由第 209 輪 script 提供） */
    if (window.__homepage209FpeState) {
      var e209 = window.__homepage209FpeState();
      items.push({
        title: e209.open
          ? "關閉課堂 FPE 最終預測誤差模型選擇（目前 " + e209.numberText + "）"
          : "開啟課堂 FPE 最終預測誤差模型選擇（大圖比較直線和曲線模型、估計沒看過的新資料預測誤差，FPE 越小越好，目前 " +
            e209.numberText + "，" + e209.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "fpe-toggle",
        hay: "fpe 最終預測誤差 final prediction error 模型選擇 預測誤差 直線 曲線 迴歸 統計 數學 ctrl+alt+numpad2"
      });
      items.push({
        title: "清除 FPE 最終預測誤差模型選擇練習成績（" + e209.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "fpe-clear",
        hay: "fpe 最終預測誤差 模型選擇 清除 成績 練習 clear score shift+ctrl+alt+numpad2"
      });
    }
    /* homepage-round210：課堂 Hannan-Quinn HQ 模型選擇也搜得到（動作由第 210 輪 script 提供） */
    if (window.__homepage210HqState) {
      var e210 = window.__homepage210HqState();
      items.push({
        title: e210.open
          ? "關閉課堂 Hannan-Quinn HQ 模型選擇（目前 " + e210.numberText + "）"
          : "開啟課堂 Hannan-Quinn HQ 模型選擇（大圖比較直線和曲線模型、每個參數罰 2 ln ln（個數）分，HQ 越小越好，目前 " +
            e210.numberText + "，" + e210.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "hq-toggle",
        hay: "hq hannan quinn hannan-quinn 模型選擇 參數罰分 直線 曲線 迴歸 統計 數學 ctrl+alt+numpad3"
      });
      items.push({
        title: "清除 Hannan-Quinn HQ 模型選擇練習成績（" + e210.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "hq-clear",
        hay: "hq hannan quinn 模型選擇 清除 成績 練習 clear score shift+ctrl+alt+numpad3"
      });
    }
    /* homepage-round211：課堂 CAIC 一致性 AIC 模型選擇也搜得到（動作由第 211 輪 script 提供） */
    if (window.__homepage211CaicState) {
      var e211 = window.__homepage211CaicState();
      items.push({
        title: e211.open
          ? "關閉課堂 CAIC 一致性 AIC 模型選擇（目前 " + e211.numberText + "）"
          : "開啟課堂 CAIC 一致性 AIC 模型選擇（大圖比較直線和曲線模型、每個參數罰 ln（個數）+1 分、比 AIC 和 BIC 都重，CAIC 越小越好，目前 " +
            e211.numberText + "，" + e211.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "caic-toggle",
        hay: "caic 一致性 aic 模型選擇 參數罰分 直線 曲線 迴歸 統計 數學 ctrl+alt+numpad4"
      });
      items.push({
        title: "清除 CAIC 一致性 AIC 模型選擇練習成績（" + e211.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "caic-clear",
        hay: "caic 一致性 aic 模型選擇 清除 成績 練習 clear score shift+ctrl+alt+numpad4"
      });
    }
    /* homepage-round212：課堂 KIC Kullback 資訊準則模型選擇也搜得到（動作由第 212 輪 script 提供） */
    if (window.__homepage212KicState) {
      var e212 = window.__homepage212KicState();
      items.push({
        title: e212.open
          ? "關閉課堂 KIC Kullback 資訊準則模型選擇（目前 " + e212.numberText + "）"
          : "開啟課堂 KIC Kullback 資訊準則模型選擇（大圖比較直線和曲線模型、每個參數固定罰 3 分、比 AIC 的 2 分重，KIC 越小越好，目前 " +
            e212.numberText + "，" + e212.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "kic-toggle",
        hay: "kic kullback 資訊準則 模型選擇 參數罰分 直線 曲線 迴歸 統計 數學 ctrl+alt+numpad5"
      });
      items.push({
        title: "清除 KIC Kullback 資訊準則模型選擇練習成績（" + e212.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "kic-clear",
        hay: "kic kullback 資訊準則 模型選擇 清除 成績 練習 clear score shift+ctrl+alt+numpad5"
      });
    }
    /* homepage-round213：課堂 AICc 小樣本修正模型選擇也搜得到（動作由第 213 輪 script 提供） */
    if (window.__homepage213AiccState) {
      var e213 = window.__homepage213AiccState();
      items.push({
        title: e213.open
          ? "關閉課堂 AICc 小樣本修正模型選擇（目前 " + e213.numberText + "）"
          : "開啟課堂 AICc 小樣本修正模型選擇（大圖比較直線和曲線模型、資料很少時修正罰分特別重，AICc 越小越好，目前 " +
            e213.numberText + "，" + e213.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "aicc-toggle",
        hay: "aicc kullback 資訊準則 模型選擇 參數罰分 直線 曲線 迴歸 統計 數學 ctrl+alt+numpad6"
      });
      items.push({
        title: "清除 AICc 小樣本修正模型選擇練習成績（" + e213.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "aicc-clear",
        hay: "aicc kullback 資訊準則 模型選擇 清除 成績 練習 clear score shift+ctrl+alt+numpad6"
      });
    }
    /* homepage-round214：課堂 EBIC 擴展 BIC 模型選擇也搜得到（動作由第 214 輪 script 提供） */
    if (window.__homepage214EbicState) {
      var e214 = window.__homepage214EbicState();
      items.push({
        title: e214.open
          ? "關閉課堂 EBIC 擴展 BIC 模型選擇（目前 " + e214.numberText + "）"
          : "開啟課堂 EBIC 擴展 BIC 模型選擇（大圖比較直線和曲線模型、資料很少時修正罰分特別重，AICc 越小越好，目前 " +
            e214.numberText + "，" + e214.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "ebic-toggle",
        hay: "ebic extended bic 擴展 模型選擇 候選模型 組合罰分 參數罰分 直線 曲線 迴歸 統計 數學 ctrl+alt+numpad7"
      });
      items.push({
        title: "清除 EBIC 擴展 BIC 模型選擇練習成績（" + e214.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "ebic-clear",
        hay: "ebic extended bic 擴展 模型選擇 清除 成績 練習 clear score shift+ctrl+alt+numpad7"
      });
    }
    /* homepage-round215：課堂 MDL 最小描述長度模型選擇也搜得到（動作由第 215 輪 script 提供） */
    if (window.__homepage215MdlState) {
      var e215 = window.__homepage215MdlState();
      items.push({
        title: e215.open
          ? "關閉課堂 MDL 最小描述長度模型選擇（目前 " + e215.numberText + "）"
          : "開啟課堂 MDL 最小描述長度模型選擇（大圖比較直線和曲線模型、把模型和殘差一起編碼，總描述長度越短越好，MDL 越小越好，目前 " +
            e215.numberText + "，" + e215.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "mdl-toggle",
        hay: "mdl minimum description length 最小描述長度 壓縮 編碼 模型長度 殘差長度 參數罰分 直線 曲線 迴歸 統計 數學 ctrl+alt+numpad8"
      });
      items.push({
        title: "清除 MDL 最小描述長度模型選擇練習成績（" + e215.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "mdl-clear",
        hay: "mdl minimum description length 最小描述長度 壓縮 編碼 清除 成績 練習 clear score shift+ctrl+alt+numpad8"
      });
    }
    /* homepage-round216：課堂 s² 誤差變異估計模型選擇也搜得到（動作由第 216 輪 script 提供） */
    if (window.__homepage216S2State) {
      var e216 = window.__homepage216S2State();
      items.push({
        title: e216.open
          ? "關閉課堂 s² 誤差變異估計模型選擇（目前 " + e216.numberText + "）"
          : "開啟課堂 s² 誤差變異估計模型選擇（大圖比較直線和曲線模型、殘差平方和除以自由度，s² 越小越好，目前 " +
            e216.numberText + "，" + e216.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "s2-toggle",
        hay: "s2 s² 誤差變異 殘差均方 自由度 模型選擇 直線 曲線 迴歸 統計 數學 ctrl+alt+numpadadd"
      });
      items.push({
        title: "清除 s² 誤差變異估計模型選擇練習成績（" + e216.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "s2-clear",
        hay: "s2 s² 誤差變異 清除 成績 練習 clear score shift+ctrl+alt+numpadadd"
      });
    }
    /* homepage-round217：課堂巢狀模型 F 檢定也搜得到（動作由第 217 輪 script 提供） */
    if (window.__homepage217NfState) {
      var e217 = window.__homepage217NfState();
      items.push({
        title: e217.open
          ? "關閉課堂巢狀模型 F 檢定（目前 " + e217.numberText + "）"
          : "開啟課堂巢狀模型 F 檢定（大圖比較直線和曲線模型、多加彎曲降的殘差夠不夠大，F 超過臨界值才選曲線，目前 " +
            e217.numberText + "，" + e217.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "nf-toggle",
        hay: "nf nested f 巢狀 f檢定 顯著 p值 臨界值 模型選擇 直線 曲線 迴歸 統計 數學 ctrl+alt+numpad9"
      });
      items.push({
        title: "清除巢狀模型 F 檢定練習成績（" + e217.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "nf-clear",
        hay: "nf nested f 巢狀 f檢定 清除 成績 練習 clear score shift+ctrl+alt+numpad9"
      });
    }
    /* homepage-round218：課堂似然比檢定 LRT 也搜得到（動作由第 218 輪 script 提供） */
    if (window.__homepage218LrtState) {
      var e218 = window.__homepage218LrtState();
      items.push({
        title: e218.open
          ? "關閉課堂似然比檢定 LRT（目前 " + e218.numberText + "）"
          : "開啟課堂似然比檢定 LRT（大圖比較直線和曲線模型、曲線的似然贏直線夠不夠多，Λ 超過卡方臨界值 3.84 才選曲線，目前 " +
            e218.numberText + "，" + e218.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "lrt-toggle",
        hay: "lrt likelihood ratio 似然比 檢定 卡方 顯著 p值 臨界值 模型選擇 直線 曲線 迴歸 統計 數學 ctrl+alt+capslock"
      });
      items.push({
        title: "清除似然比檢定 LRT 練習成績（" + e218.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "lrt-clear",
        hay: "lrt likelihood ratio 似然比 檢定 清除 成績 練習 clear score shift+ctrl+alt+capslock"
      });
    }
    /* homepage-round219：課堂 Wald 檢定也搜得到（動作由第 219 輪 script 提供） */
    if (window.__homepage219WaldState) {
      var e219 = window.__homepage219WaldState();
      items.push({
        title: e219.open
          ? "關閉課堂 Wald 檢定（目前 " + e219.numberText + "）"
          : "開啟課堂 Wald 檢定（大圖比較直線和曲線模型、彎曲係數離 0 有幾個標準誤，W 超過卡方臨界值 3.84 才選曲線，目前 " +
            e219.numberText + "，" + e219.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "wald-toggle",
        hay: "wald 檢定 彎曲係數 標準誤 卡方 顯著 p值 臨界值 模型選擇 直線 曲線 迴歸 統計 數學 ctrl+alt+printscreen"
      });
      items.push({
        title: "清除 Wald 檢定練習成績（" + e219.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "wald-clear",
        hay: "wald 檢定 清除 成績 練習 clear score shift+ctrl+alt+printscreen"
      });
    }
    /* homepage-round220：課堂 Score 檢定也搜得到（動作由第 220 輪 script 提供） */
    if (window.__homepage220ScoreState) {
      var e220 = window.__homepage220ScoreState();
      items.push({
        title: e220.open
          ? "關閉課堂 Score 檢定（目前 " + e220.numberText + "）"
          : "開啟課堂 Score 檢定（大圖比較直線和曲線模型、只看直線殘差還藏不藏彎曲，S 超過卡方臨界值 3.84 才選曲線，目前 " +
            e220.numberText + "，" + e220.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "scoretest-toggle",
        hay: "score 檢定 分數檢定 拉格朗日 乘數 輔助迴歸 殘差 卡方 顯著 p值 臨界值 模型選擇 直線 曲線 迴歸 統計 數學 ctrl+alt+f13"
      });
      items.push({
        title: "清除 Score 檢定練習成績（" + e220.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "scoretest-clear",
        hay: "score 檢定 清除 成績 練習 clear shift+ctrl+alt+f13"
      });
    }
    /* homepage-round221：課堂 Chow 檢定也搜得到（動作由第 221 輪 script 提供） */
    if (window.__homepage221ChowState) {
      var e221 = window.__homepage221ChowState();
      items.push({
        title: e221.open
          ? "關閉課堂 Chow 檢定（目前 " + e221.numberText + "）"
          : "開啟課堂 Chow 檢定（大圖比較一條線和前後兩段線、前後關係有沒有變，F 超過 F 臨界值才說有變，目前 " +
            e221.numberText + "，" + e221.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "chow-toggle",
        hay: "chow 檢定 結構改變 前後兩段 切點 一條線 兩段線 殘差 顯著 p值 臨界值 迴歸 統計 數學 ctrl+alt+f14"
      });
      items.push({
        title: "清除 Chow 檢定練習成績（" + e221.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "chow-clear",
        hay: "chow 檢定 清除 成績 練習 clear shift+ctrl+alt+f14"
      });
    }
    /* homepage-round222：課堂 White 檢定也搜得到（動作由第 222 輪 script 提供） */
    if (window.__homepage222WhiteState) {
      var e222 = window.__homepage222WhiteState();
      items.push({
        title: e222.open
          ? "關閉課堂 White 檢定（目前 " + e222.numberText + "）"
          : "開啟課堂 White 檢定（大圖看殘差大小會不會隨 x 改變、異質變異，LM 超過卡方臨界值 5.99 才說散布忽大忽小，目前 " +
            e222.numberText + "，" + e222.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "white-toggle",
        hay: "white 檢定 異質變異 同質變異 殘差平方 輔助迴歸 卡方 顯著 p值 臨界值 迴歸 統計 數學 ctrl+alt+f15"
      });
      items.push({
        title: "清除 White 檢定練習成績（" + e222.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "white-clear",
        hay: "white 檢定 清除 成績 練習 clear shift+ctrl+alt+f15"
      });
    }
    /* homepage-round223：課堂 Breusch-Godfrey 檢定也搜得到（動作由第 223 輪 script 提供） */
    if (window.__homepage223BgState) {
      var e223 = window.__homepage223BgState();
      items.push({
        title: e223.open
          ? "關閉課堂 Breusch-Godfrey 檢定（目前 " + e223.numberText + "）"
          : "開啟課堂 Breusch-Godfrey 檢定（大圖看殘差會不會跟上一個殘差有關、自我相關，LM 超過卡方臨界值 3.84 才說有關，目前 " +
            e223.numberText + "，" + e223.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "bg-toggle",
        hay: "breusch godfrey bg 檢定 自我相關 殘差 上一個 輔助迴歸 卡方 顯著 p值 臨界值 迴歸 統計 數學 ctrl+alt+f16"
      });
      items.push({
        title: "清除 Breusch-Godfrey 檢定練習成績（" + e223.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "bg-clear",
        hay: "breusch godfrey bg 檢定 清除 成績 練習 clear shift+ctrl+alt+f16"
      });
    }
    /* homepage-round224：課堂 Ljung-Box 檢定也搜得到（動作由第 224 輪 script 提供） */
    if (window.__homepage224LbState) {
      var e224 = window.__homepage224LbState();
      items.push({
        title: e224.open
          ? "關閉課堂 Ljung-Box 檢定（目前 " + e224.numberText + "）"
          : "開啟課堂 Ljung-Box 檢定（大圖一次看前兩個落後期、殘差整體有沒有自我相關，Q 超過卡方臨界值 5.99 才說有關，目前 " +
            e224.numberText + "，" + e224.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "lb-toggle",
        hay: "ljung box lb 檢定 自我相關 殘差 落後期 r1 r2 卡方 顯著 p值 臨界值 迴歸 統計 數學 ctrl+alt+f17"
      });
      items.push({
        title: "清除 Ljung-Box 檢定練習成績（" + e224.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "lb-clear",
        hay: "ljung box lb 檢定 清除 成績 練習 clear shift+ctrl+alt+f17"
      });
    }
    /* homepage-round225：課堂 Box-Pierce 檢定也搜得到（動作由第 225 輪 script 提供） */
    if (window.__homepage225BpState) {
      var e225 = window.__homepage225BpState();
      items.push({
        title: e225.open
          ? "關閉課堂 Box-Pierce 檢定（目前 " + e225.numberText + "）"
          : "開啟課堂 Box-Pierce 檢定（大圖一次看前兩個落後期、殘差整體有沒有自我相關，Q 不做小樣本加權、超過卡方臨界值 5.99 才說有關，目前 " +
            e225.numberText + "，" + e225.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "bxp-toggle",
        hay: "box pierce bp 檢定 自我相關 殘差 落後期 r1 r2 卡方 顯著 p值 臨界值 迴歸 統計 數學 ctrl+alt+f18"
      });
      items.push({
        title: "清除 Box-Pierce 檢定練習成績（" + e225.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "bxp-clear",
        hay: "box pierce bp 檢定 清除 成績 練習 clear shift+ctrl+alt+f18"
      });
    }
    /* homepage-round226：課堂 ARCH 檢定也搜得到（動作由第 226 輪 script 提供） */
    if (window.__homepage226ArchState) {
      var e226 = window.__homepage226ArchState();
      items.push({
        title: e226.open
          ? "關閉課堂 ARCH 檢定（目前 " + e226.numberText + "）"
          : "開啟課堂 ARCH 檢定（大圖看殘差大小會不會跟上一個殘差大小有關、波動群聚，殘差平方對上一個殘差平方做輔助迴歸，LM 超過卡方臨界值 3.84 才說有關，目前 " +
            e226.numberText + "，" + e226.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "arch-toggle",
        hay: "arch 檢定 波動群聚 殘差平方 上一個 輔助迴歸 卡方 顯著 p值 臨界值 迴歸 統計 數學 ctrl+alt+f19"
      });
      items.push({
        title: "清除 ARCH 檢定練習成績（" + e226.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "arch-clear",
        hay: "arch 檢定 清除 成績 練習 clear shift+ctrl+alt+f19"
      });
    }
    /* homepage-round291：課堂二十分位距比也搜得到（動作由第 291 輪 script 提供） */
    if (window.__homepage291VdcState) {
      var e290 = window.__homepage291VdcState();
      items.push({
        title: e290.open
          ? "關閉課堂二十分位距比（目前 " + e290.numberText + "）"
          : "開啟課堂二十分位距比（大圖依 x 分低半與高半，各算二十分位距散布（組內殘差排好後 P95 減 P5，只看中間二十分之十八），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e290.numberText + "，" + e290.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "vdc-toggle",
        hay: "vdc vigintile range 二十分位距 P5 P95 中間二十分之十八 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f84"
      });
      items.push({
        title: "清除二十分位距比練習成績（" + e290.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "vdc-clear",
        hay: "vdc vigintile range 二十分位距 P5 P95 組內 清除 成績 練習 clear shift+ctrl+alt+f84"
      });
    }
    /* homepage-round294：課堂二十三分位距比也搜得到（動作由第 294 輪 script 提供） */
    if (window.__homepage294TvdcState) {
      var e293 = window.__homepage294TvdcState();
      items.push({
        title: e293.open
          ? "關閉課堂二十三分位距比（目前 " + e293.numberText + "）"
          : "開啟課堂二十三分位距比（大圖依 x 分低半與高半，各算二十三分位距散布（組內殘差排好後 P95.7 減 P4.3，只看中間二十三分之二十一），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e293.numberText + "，" + e293.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "tvdc-toggle",
        hay: "tvdc trevigintile range 二十三分位距 P4.3 P95.7 中間二十三分之二十一 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f87"
      });
      items.push({
        title: "清除二十三分位距比練習成績（" + e293.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "tvdc-clear",
        hay: "tvdc trevigintile range 二十三分位距 P4.3 P95.7 組內 清除 成績 練習 clear shift+ctrl+alt+f87"
      });
    }
    /* homepage-round295：課堂二十四分位距比也搜得到（動作由第 295 輪 script 提供） */
    if (window.__homepage295QvdcState) {
      var e294 = window.__homepage295QvdcState();
      items.push({
        title: e294.open
          ? "關閉課堂二十四分位距比（目前 " + e294.numberText + "）"
          : "開啟課堂二十四分位距比（大圖依 x 分低半與高半，各算二十四分位距散布（組內殘差排好後 P95.8 減 P4.2，只看中間二十四分之二十二），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e294.numberText + "，" + e294.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "qvdc-toggle",
        hay: "qvdc quattuorvigintile range 二十四分位距 P4.2 P95.8 中間二十四分之二十二 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f88"
      });
      items.push({
        title: "清除二十四分位距比練習成績（" + e294.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "qvdc-clear",
        hay: "qvdc quattuorvigintile range 二十四分位距 P4.2 P95.8 組內 清除 成績 練習 clear shift+ctrl+alt+f88"
      });
    }
    /* homepage-round298：課堂二十七分位距比也搜得到（動作由第 297 輪 script 提供） */
    if (window.__homepage298SpvdcState) {
      var e297 = window.__homepage298SpvdcState();
      items.push({
        title: e297.open
          ? "關閉課堂二十七分位距比（目前 " + e297.numberText + "）"
          : "開啟課堂二十七分位距比（大圖依 x 分低半與高半，各算二十七分位距散布（組內殘差排好後 P96.3 減 P3.7，只看中間二十七分之二十五），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e297.numberText + "，" + e297.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "spvdc-toggle",
        hay: "spvdc septemvigintile range 二十七分位距 P3.7 P96.3 中間二十七分之二十五 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f90"
      });
      items.push({
        title: "清除二十七分位距比練習成績（" + e297.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "spvdc-clear",
        hay: "spvdc septemvigintile range 二十七分位距 P3.7 P96.3 組內 清除 成績 練習 clear shift+ctrl+alt+f90"
      });
    }
    /* homepage-round299：課堂二十八分位距比也搜得到（動作由第 298 輪 script 提供） */
    if (window.__homepage299OvdcState) {
      var e298 = window.__homepage299OvdcState();
      items.push({
        title: e298.open
          ? "關閉課堂二十八分位距比（目前 " + e298.numberText + "）"
          : "開啟課堂二十八分位距比（大圖依 x 分低半與高半，各算二十八分位距散布（組內殘差排好後 P96.4 減 P3.6，只看中間二十八分之二十六），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e298.numberText + "，" + e298.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "ovdc-toggle",
        hay: "ovdc octovigintile range 二十八分位距 P3.6 P96.4 中間二十八分之二十六 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f92"
      });
      items.push({
        title: "清除二十八分位距比練習成績（" + e298.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "ovdc-clear",
        hay: "ovdc octovigintile range 二十八分位距 P3.6 P96.4 組內 清除 成績 練習 clear shift+ctrl+alt+f92"
      });
    }
    /* homepage-round300：課堂二十九分位距比也搜得到（動作由第 300 輪 script 提供） */
    if (window.__homepage300NvdcState) {
      var e299 = window.__homepage300NvdcState();
      items.push({
        title: e299.open
          ? "關閉課堂二十九分位距比（目前 " + e299.numberText + "）"
          : "開啟課堂二十九分位距比（大圖依 x 分低半與高半，各算二十九分位距散布（組內殘差排好後 P96.6 減 P3.4，只看中間二十九分之二十七），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e299.numberText + "，" + e299.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "nvdc-toggle",
        hay: "nvdc novemvigintile range 二十九分位距 P3.4 P96.6 中間二十九分之二十七 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f93"
      });
      items.push({
        title: "清除二十九分位距比練習成績（" + e299.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "nvdc-clear",
        hay: "nvdc novemvigintile range 二十九分位距 P3.4 P96.6 組內 清除 成績 練習 clear shift+ctrl+alt+f93"
      });
    }
    /* homepage-round301：課堂三十分位距比也搜得到（動作由第 301 輪 script 提供） */
    if (window.__homepage301TrigvdcState) {
      var e300 = window.__homepage301TrigvdcState();
      items.push({
        title: e300.open
          ? "關閉課堂三十分位距比（目前 " + e300.numberText + "）"
          : "開啟課堂三十分位距比（大圖依 x 分低半與高半，各算三十分位距散布（組內殘差排好後 P96.7 減 P3.3，只看中間三十分之二十八），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e300.numberText + "，" + e300.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "trigvdc-toggle",
        hay: "trigvdc trigintile range 三十分位距 P3.3 P96.7 中間三十分之二十八 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f93"
      });
      items.push({
        title: "清除三十分位距比練習成績（" + e300.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "trigvdc-clear",
        hay: "trigvdc trigintile range 三十分位距 P3.3 P96.7 組內 清除 成績 練習 clear shift+ctrl+alt+f93"
      });
    }
    /* homepage-round302：課堂三十一分位距比也搜得到（動作由第 302 輪 script 提供） */
    if (window.__homepage302UtrigvdcState) {
      var e301 = window.__homepage302UtrigvdcState();
      items.push({
        title: e301.open
          ? "關閉課堂三十一分位距比（目前 " + e301.numberText + "）"
          : "開啟課堂三十一分位距比（大圖依 x 分低半與高半，各算三十一分位距散布（組內殘差排好後 P96.8 減 P3.2，只看中間三十一分之二十九），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e301.numberText + "，" + e301.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "utrigvdc-toggle",
        hay: "utrigvdc untrigintile range 三十一分位距 P3.2 P96.8 中間三十一分之二十九 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f95"
      });
      items.push({
        title: "清除三十一分位距比練習成績（" + e301.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "utrigvdc-clear",
        hay: "utrigvdc untrigintile range 三十一分位距 P3.2 P96.8 組內 清除 成績 練習 clear shift+ctrl+alt+f95"
      });
    }
    /* homepage-round303：課堂三十二分位距比也搜得到（動作由第 303 輪 script 提供） */
    if (window.__homepage303DtrigvdcState) {
      var e302 = window.__homepage303DtrigvdcState();
      items.push({
        title: e302.open
          ? "關閉課堂三十二分位距比（目前 " + e302.numberText + "）"
          : "開啟課堂三十二分位距比（大圖依 x 分低半與高半，各算三十二分位距散布（組內殘差排好後 P96.9 減 P3.1，只看中間三十二分之三十），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e302.numberText + "，" + e302.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "dtrigvdc-toggle",
        hay: "dtrigvdc duotrigintile range 三十二分位距 P3.1 P96.9 中間三十二分之三十 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f96"
      });
      items.push({
        title: "清除三十二分位距比練習成績（" + e302.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "dtrigvdc-clear",
        hay: "dtrigvdc duotrigintile range 三十二分位距 P3.1 P96.9 組內 清除 成績 練習 clear shift+ctrl+alt+f96"
      });
    }
    /* homepage-round304：課堂三十三分位距比也搜得到（動作由第 304 輪 script 提供） */
    if (window.__homepage304TtrigvdcState) {
      var e303 = window.__homepage304TtrigvdcState();
      items.push({
        title: e303.open
          ? "關閉課堂三十三分位距比（目前 " + e303.numberText + "）"
          : "開啟課堂三十三分位距比（大圖依 x 分低半與高半，各算三十三分位距散布（組內殘差排好後 P97.0 減 P3.0，只看中間三十三分之三十一），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e303.numberText + "，" + e303.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "ttrigvdc-toggle",
        hay: "ttrigvdc tritrigintile range 三十三分位距 P3.0 P97.0 中間三十三分之三十一 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f97"
      });
      items.push({
        title: "清除三十三分位距比練習成績（" + e303.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "ttrigvdc-clear",
        hay: "ttrigvdc tritrigintile range 三十三分位距 P3.0 P97.0 組內 清除 成績 練習 clear shift+ctrl+alt+f97"
      });
    }
    /* homepage-round305：課堂三十四分位距比也搜得到（動作由第 305 輪 script 提供） */
    if (window.__homepage305QtrigvdcState) {
      var e304 = window.__homepage305QtrigvdcState();
      items.push({
        title: e304.open
          ? "關閉課堂三十四分位距比（目前 " + e304.numberText + "）"
          : "開啟課堂三十四分位距比（大圖依 x 分低半與高半，各算三十四分位距散布（組內殘差排好後 P97.1 減 P2.9，只看中間三十四分之三十二），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e304.numberText + "，" + e304.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "qtrigvdc-toggle",
        hay: "qtrigvdc quadritrigintile range 三十四分位距 P2.9 P97.1 中間三十四分之三十二 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f98"
      });
      items.push({
        title: "清除三十四分位距比練習成績（" + e304.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "qtrigvdc-clear",
        hay: "qtrigvdc quadritrigintile range 三十四分位距 P2.9 P97.1 組內 清除 成績 練習 clear shift+ctrl+alt+f98"
      });
    }
    /* homepage-round306：課堂三十五分位距比也搜得到（動作由第 306 輪 script 提供） */
    if (window.__homepage306QntrigvdcState) {
      var e305 = window.__homepage306QntrigvdcState();
      items.push({
        title: e305.open
          ? "關閉課堂三十五分位距比（目前 " + e305.numberText + "）"
          : "開啟課堂三十五分位距比（大圖依 x 分低半與高半，各算三十五分位距散布（組內殘差排好後 P97.1 減 P2.9，只看中間三十五分之三十三），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e305.numberText + "，" + e305.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "qntrigvdc-toggle",
        hay: "qntrigvdc quintrigintile range 三十五分位距 P2.9 P97.1 中間三十五分之三十三 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f99"
      });
      items.push({
        title: "清除三十五分位距比練習成績（" + e305.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "qntrigvdc-clear",
        hay: "qntrigvdc quintrigintile range 三十五分位距 P2.9 P97.1 組內 清除 成績 練習 clear shift+ctrl+alt+f99"
      });
    }
    /* homepage-round307：課堂三十六分位距比也搜得到（動作由第 307 輪 script 提供） */
    if (window.__homepage307SxtrigvdcState) {
      var e306 = window.__homepage307SxtrigvdcState();
      items.push({
        title: e306.open
          ? "關閉課堂三十六分位距比（目前 " + e306.numberText + "）"
          : "開啟課堂三十六分位距比（大圖依 x 分低半與高半，各算三十六分位距散布（組內殘差排好後 P97.2 減 P2.8，只看中間三十六分之三十四），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e306.numberText + "，" + e306.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "sxtrigvdc-toggle",
        hay: "sxtrigvdc sextrigintile range 三十六分位距 P2.8 P97.2 中間三十六分之三十四 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f100"
      });
      items.push({
        title: "清除三十六分位距比練習成績（" + e306.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "sxtrigvdc-clear",
        hay: "sxtrigvdc sextrigintile range 三十六分位距 P2.8 P97.2 組內 清除 成績 練習 clear shift+ctrl+alt+f100"
      });
    }
    /* homepage-round308：課堂三十七分位距比也搜得到（動作由第 308 輪 script 提供） */
    if (window.__homepage308SptrigvdcState) {
      var e307 = window.__homepage308SptrigvdcState();
      items.push({
        title: e307.open
          ? "關閉課堂三十七分位距比（目前 " + e307.numberText + "）"
          : "開啟課堂三十七分位距比（大圖依 x 分低半與高半，各算三十七分位距散布（組內殘差排好後 P97.3 減 P2.7，只看中間三十七分之三十五），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e307.numberText + "，" + e307.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "sptrigvdc-toggle",
        hay: "sptrigvdc septentrigintile range 三十七分位距 P2.7 P97.3 中間三十七分之三十五 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f101"
      });
      items.push({
        title: "清除三十七分位距比練習成績（" + e307.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "sptrigvdc-clear",
        hay: "sptrigvdc septentrigintile range 三十七分位距 P2.7 P97.3 組內 清除 成績 練習 clear shift+ctrl+alt+f101"
      });
    }
    /* homepage-round309：課堂三十八分位距比也搜得到（動作由第 309 輪 script 提供） */
    if (window.__homepage309OttrigvdcState) {
      var e308 = window.__homepage309OttrigvdcState();
      items.push({
        title: e308.open
          ? "關閉課堂三十八分位距比（目前 " + e308.numberText + "）"
          : "開啟課堂三十八分位距比（大圖依 x 分低半與高半，各算三十八分位距散布（組內殘差排好後 P97.4 減 P2.6，只看中間三十八分之三十六），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e308.numberText + "，" + e308.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "ottrigvdc-toggle",
        hay: "ottrigvdc octotrigintile range 三十八分位距 P2.6 P97.4 中間三十八分之三十六 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f102"
      });
      items.push({
        title: "清除三十八分位距比練習成績（" + e308.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "ottrigvdc-clear",
        hay: "ottrigvdc octotrigintile range 三十八分位距 P2.6 P97.4 組內 清除 成績 練習 clear shift+ctrl+alt+f102"
      });
    }
    /* homepage-round310：課堂三十九分位距比也搜得到（動作由第 310 輪 script 提供） */
    if (window.__homepage310NvtrigvdcState) {
      var e309 = window.__homepage310NvtrigvdcState();
      items.push({
        title: e309.open
          ? "關閉課堂三十九分位距比（目前 " + e309.numberText + "）"
          : "開啟課堂三十九分位距比（大圖依 x 分低半與高半，各算三十九分位距散布（組內殘差排好後 P97.4 減 P2.6，只看中間三十九分之三十七），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e309.numberText + "，" + e309.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "nvtrigvdc-toggle",
        hay: "nvtrigvdc novemtrigintile range 三十九分位距 P2.6 P97.4 中間三十九分之三十七 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f103"
      });
      items.push({
        title: "清除三十九分位距比練習成績（" + e309.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "nvtrigvdc-clear",
        hay: "nvtrigvdc novemtrigintile range 三十九分位距 P2.6 P97.4 組內 清除 成績 練習 clear shift+ctrl+alt+f103"
      });
    }
    /* homepage-round311：課堂四十分位距比也搜得到（動作由第 310 輪 script 提供） */
    if (window.__homepage311QdtrigvdcState) {
      var e310 = window.__homepage311QdtrigvdcState();
      items.push({
        title: e310.open
          ? "關閉課堂四十分位距比（目前 " + e310.numberText + "）"
          : "開啟課堂四十分位距比（大圖依 x 分低半與高半，各算四十分位距散布（組內殘差排好後 P97.5 減 P2.5，只看中間四十分之三十八），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e310.numberText + "，" + e310.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "qdtrigvdc-toggle",
        hay: "qdtrigvdc quadragintile range 四十分位距 P2.5 P97.5 中間四十分之三十八 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f104"
      });
      items.push({
        title: "清除四十分位距比練習成績（" + e310.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "qdtrigvdc-clear",
        hay: "qdtrigvdc quadragintile range 四十分位距 P2.5 P97.5 組內 清除 成績 練習 clear shift+ctrl+alt+f104"
      });
    }
    /* homepage-round312：課堂四十一分位距比也搜得到（動作由第 311 輪 script 提供） */
    if (window.__homepage312UqdtrigvdcState) {
      var e311 = window.__homepage312UqdtrigvdcState();
      items.push({
        title: e311.open
          ? "關閉課堂四十一分位距比（目前 " + e311.numberText + "）"
          : "開啟課堂四十一分位距比（大圖依 x 分低半與高半，各算四十一分位距散布（組內殘差排好後 P97.6 減 P2.4，只看中間四十一分之三十九），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e311.numberText + "，" + e311.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "uqdtrigvdc-toggle",
        hay: "uqdtrigvdc unquadragintile range 四十一分位距 P2.4 P97.6 中間四十一分之三十九 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f105"
      });
      items.push({
        title: "清除四十一分位距比練習成績（" + e311.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "uqdtrigvdc-clear",
        hay: "uqdtrigvdc unquadragintile range 四十一分位距 P2.4 P97.6 組內 清除 成績 練習 clear shift+ctrl+alt+f105"
      });
    }
    /* homepage-round313：課堂四十二分位距比也搜得到（動作由第 312 輪 script 提供） */
    if (window.__homepage313DqdtrigvdcState) {
      var e312 = window.__homepage313DqdtrigvdcState();
      items.push({
        title: e312.open
          ? "關閉課堂四十二分位距比（目前 " + e312.numberText + "）"
          : "開啟課堂四十二分位距比（大圖依 x 分低半與高半，各算四十二分位距散布（組內殘差排好後 P97.6 減 P2.4，只看中間四十二分之四十），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e312.numberText + "，" + e312.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "dqdtrigvdc-toggle",
        hay: "dqdtrigvdc duoquadragintile range 四十二分位距 P2.4 P97.6 中間四十二分之四十 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f106"
      });
      items.push({
        title: "清除四十二分位距比練習成績（" + e312.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "dqdtrigvdc-clear",
        hay: "dqdtrigvdc duoquadragintile range 四十二分位距 P2.4 P97.6 組內 清除 成績 練習 clear shift+ctrl+alt+f106"
      });
    }
    /* homepage-round314：課堂四十三分位距比也搜得到（動作由第 313 輪 script 提供） */
    if (window.__homepage314TqdtrigvdcState) {
      var e313 = window.__homepage314TqdtrigvdcState();
      items.push({
        title: e313.open
          ? "關閉課堂四十三分位距比（目前 " + e313.numberText + "）"
          : "開啟課堂四十三分位距比（大圖依 x 分低半與高半，各算四十三分位距散布（組內殘差排好後 P97.7 減 P2.3，只看中間四十三分之四十一），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e313.numberText + "，" + e313.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "tqdtrigvdc-toggle",
        hay: "tqdtrigvdc trequadragintile range 四十三分位距 P2.3 P97.7 中間四十三分之四十一 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f107"
      });
      items.push({
        title: "清除四十三分位距比練習成績（" + e313.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "tqdtrigvdc-clear",
        hay: "tqdtrigvdc trequadragintile range 四十三分位距 P2.3 P97.7 組內 清除 成績 練習 clear shift+ctrl+alt+f107"
      });
    }
    /* homepage-round315：課堂四十四分位距比也搜得到（動作由第 314 輪 script 提供） */
    if (window.__homepage315QqdtrigvdcState) {
      var e314 = window.__homepage315QqdtrigvdcState();
      items.push({
        title: e314.open
          ? "關閉課堂四十四分位距比（目前 " + e314.numberText + "）"
          : "開啟課堂四十四分位距比（大圖依 x 分低半與高半，各算四十四分位距散布（組內殘差排好後 P97.7 減 P2.3，只看中間四十四分之四十二），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e314.numberText + "，" + e314.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "qqdtrigvdc-toggle",
        hay: "qqdtrigvdc quattuorquadragintile range 四十四分位距 P2.3 P97.7 中間四十四分之四十二 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f108"
      });
      items.push({
        title: "清除四十四分位距比練習成績（" + e314.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "qqdtrigvdc-clear",
        hay: "qqdtrigvdc quattuorquadragintile range 四十四分位距 P2.3 P97.7 組內 清除 成績 練習 clear shift+ctrl+alt+f108"
      });
    }
    /* homepage-round316：課堂四十五分位距比也搜得到（動作由第 315 輪 script 提供） */
    if (window.__homepage316QnqdtrigvdcState) {
      var e315 = window.__homepage316QnqdtrigvdcState();
      items.push({
        title: e315.open
          ? "關閉課堂四十五分位距比（目前 " + e315.numberText + "）"
          : "開啟課堂四十五分位距比（大圖依 x 分低半與高半，各算四十五分位距散布（組內殘差排好後 P97.8 減 P2.2，只看中間四十五分之四十三），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e315.numberText + "，" + e315.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "qnqdtrigvdc-toggle",
        hay: "qnqdtrigvdc quinquequadragintile range 四十五分位距 P2.2 P97.8 中間四十五分之四十三 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f109"
      });
      items.push({
        title: "清除四十五分位距比練習成績（" + e315.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "qnqdtrigvdc-clear",
        hay: "qnqdtrigvdc quinquequadragintile range 四十五分位距 P2.2 P97.8 組內 清除 成績 練習 clear shift+ctrl+alt+f109"
      });
    }
    /* homepage-round317：課堂四十六分位距比也搜得到（動作由第 316 輪 script 提供） */
    if (window.__homepage317XqdtrigvdcState) {
      var e316 = window.__homepage317XqdtrigvdcState();
      items.push({
        title: e316.open
          ? "關閉課堂四十六分位距比（目前 " + e316.numberText + "）"
          : "開啟課堂四十六分位距比（大圖依 x 分低半與高半，各算四十六分位距散布（組內殘差排好後 P97.83 減 P2.17，只看中間四十六分之四十四），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e316.numberText + "，" + e316.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "xqdtrigvdc-toggle",
        hay: "xqdtrigvdc sexquadragintile range 四十六分位距 P2.17 P97.83 中間四十六分之四十四 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f110"
      });
      items.push({
        title: "清除四十六分位距比練習成績（" + e316.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "xqdtrigvdc-clear",
        hay: "xqdtrigvdc sexquadragintile range 四十六分位距 P2.17 P97.83 組內 清除 成績 練習 clear shift+ctrl+alt+f110"
      });
    }
    /* homepage-round318：課堂四十七分位距比也搜得到（動作由第 317 輪 script 提供） */
    if (window.__homepage318SptqdtrigvdcState) {
      var e317 = window.__homepage318SptqdtrigvdcState();
      items.push({
        title: e317.open
          ? "關閉課堂四十七分位距比（目前 " + e317.numberText + "）"
          : "開啟課堂四十七分位距比（大圖依 x 分低半與高半，各算四十七分位距散布（組內殘差排好後 P97.87 減 P2.13，只看中間四十七分之四十六），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e317.numberText + "，" + e317.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "sptqdtrigvdc-toggle",
        hay: "sptqdtrigvdc septemquadragintile range 四十七分位距 P2.13 P97.87 中間四十七分之四十六 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f111"
      });
      items.push({
        title: "清除四十七分位距比練習成績（" + e317.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "sptqdtrigvdc-clear",
        hay: "sptqdtrigvdc septemquadragintile range 四十七分位距 P2.13 P97.87 組內 清除 成績 練習 clear shift+ctrl+alt+f111"
      });
    }
    /* homepage-round319：課堂四十八分位距比也搜得到（動作由第 318 輪 script 提供） */
    if (window.__homepage319OqdtrigvdcState) {
      var e318 = window.__homepage319OqdtrigvdcState();
      items.push({
        title: e318.open
          ? "關閉課堂四十八分位距比（目前 " + e318.numberText + "）"
          : "開啟課堂四十八分位距比（大圖依 x 分低半與高半，各算四十八分位距散布（組內殘差排好後 P97.92 減 P2.08，只看中間四十八分之四十六），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e318.numberText + "，" + e318.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "oqdtrigvdc-toggle",
        hay: "oqdtrigvdc octoquadragintile range 四十八分位距 P2.08 P97.92 中間四十八分之四十六 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f111"
      });
      items.push({
        title: "清除四十八分位距比練習成績（" + e318.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "oqdtrigvdc-clear",
        hay: "oqdtrigvdc octoquadragintile range 四十八分位距 P2.08 P97.92 組內 清除 成績 練習 clear shift+ctrl+alt+f111"
      });
    }
    /* homepage-round320：課堂四十九分位距比也搜得到（動作由第 319 輪 script 提供） */
    if (window.__homepage320NqdtrigvdcState) {
      var e319 = window.__homepage320NqdtrigvdcState();
      items.push({
        title: e319.open
          ? "關閉課堂四十九分位距比（目前 " + e319.numberText + "）"
          : "開啟課堂四十九分位距比（大圖依 x 分低半與高半，各算四十九分位距散布（組內殘差排好後 P97.96 減 P2.04，只看中間四十九分之四十七），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e319.numberText + "，" + e319.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "nqdtrigvdc-toggle",
        hay: "nqdtrigvdc novemquadragintile range 四十九分位距 P2.04 P97.96 中間四十九分之四十七 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f113"
      });
      items.push({
        title: "清除四十九分位距比練習成績（" + e319.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "nqdtrigvdc-clear",
        hay: "nqdtrigvdc novemquadragintile range 四十九分位距 P2.04 P97.96 組內 清除 成績 練習 clear shift+ctrl+alt+f113"
      });
    }
    /* homepage-round321：課堂五十分位距比也搜得到（動作由第 320 輪 script 提供） */
    if (window.__homepage321FqdtrigvdcState) {
      var e320 = window.__homepage321FqdtrigvdcState();
      items.push({
        title: e320.open
          ? "關閉課堂五十分位距比（目前 " + e320.numberText + "）"
          : "開啟課堂五十分位距比（大圖依 x 分低半與高半，各算五十分位距散布（組內殘差排好後 P98 減 P2，只看中間五十分之四十八），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e320.numberText + "，" + e320.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "fqdtrigvdc-toggle",
        hay: "fqdtrigvdc quinquagintile range 五十分位距 P2 P98 中間五十分之四十八 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f114"
      });
      items.push({
        title: "清除五十分位距比練習成績（" + e320.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "fqdtrigvdc-clear",
        hay: "fqdtrigvdc quinquagintile range 五十分位距 P2 P98 組內 清除 成績 練習 clear shift+ctrl+alt+f114"
      });
    }
    /* homepage-round322：課堂五十一分位距比也搜得到（動作由第 321 輪 script 提供） */
    if (window.__homepage322UfqdtrigvdcState) {
      var e321 = window.__homepage322UfqdtrigvdcState();
      items.push({
        title: e321.open
          ? "關閉課堂五十一分位距比（目前 " + e321.numberText + "）"
          : "開啟課堂五十一分位距比（大圖依 x 分低半與高半，各算五十一分位距散布（組內殘差排好後 P98.04 減 P1.96，只看中間五十一分之四十九），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e321.numberText + "，" + e321.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "ufqdtrigvdc-toggle",
        hay: "ufqdtrigvdc unquinquagintile range 五十一分位距 P1.96 P98.04 中間五十一分之四十九 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f115"
      });
      items.push({
        title: "清除五十一分位距比練習成績（" + e321.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "ufqdtrigvdc-clear",
        hay: "ufqdtrigvdc unquinquagintile range 五十一分位距 P1.96 P98.04 組內 清除 成績 練習 clear shift+ctrl+alt+f115"
      });
    }
    /* homepage-round323：課堂五十二分位距比也搜得到（動作由第 322 輪 script 提供） */
    if (window.__homepage323DdufqdtrigvdcState) {
      var e322 = window.__homepage323DdufqdtrigvdcState();
      items.push({
        title: e322.open
          ? "關閉課堂五十二分位距比（目前 " + e322.numberText + "）"
          : "開啟課堂五十二分位距比（大圖依 x 分低半與高半，各算五十二分位距散布（組內殘差排好後 P98.08 減 P1.92，只看中間五十二分之五十），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e322.numberText + "，" + e322.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "dufqdtrigvdc-toggle",
        hay: "dufqdtrigvdc duquinquagintile range 五十二分位距 P1.92 P98.08 中間五十二分之五十 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f116"
      });
      items.push({
        title: "清除五十二分位距比練習成績（" + e322.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "dufqdtrigvdc-clear",
        hay: "dufqdtrigvdc duquinquagintile range 五十二分位距 P1.92 P98.08 組內 清除 成績 練習 clear shift+ctrl+alt+f116"
      });
    }
    /* homepage-round324：課堂五十三分位距比也搜得到（動作由第 323 輪 script 提供） */
    if (window.__homepage324TtrfqdtrigvdcState) {
      var e323 = window.__homepage324TtrfqdtrigvdcState();
      items.push({
        title: e323.open
          ? "關閉課堂五十三分位距比（目前 " + e323.numberText + "）"
          : "開啟課堂五十三分位距比（大圖依 x 分低半與高半，各算五十三分位距散布（組內殘差排好後 P98.11 減 P1.89，只看中間五十三分之五十一），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e323.numberText + "，" + e323.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "trfqdtrigvdc-toggle",
        hay: "trfqdtrigvdc triquinquagintile range 五十三分位距 P1.89 P98.11 中間五十三分之五十一 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f117"
      });
      items.push({
        title: "清除五十三分位距比練習成績（" + e323.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "trfqdtrigvdc-clear",
        hay: "trfqdtrigvdc triquinquagintile range 五十三分位距 P1.89 P98.11 組內 清除 成績 練習 clear shift+ctrl+alt+f117"
      });
    }
    /* homepage-round325：課堂五十四分位距比也搜得到（動作由第 324 輪 script 提供） */
    if (window.__homepage325QqfqdtrigvdcState) {
      var e324 = window.__homepage325QqfqdtrigvdcState();
      items.push({
        title: e324.open
          ? "關閉課堂五十四分位距比（目前 " + e324.numberText + "）"
          : "開啟課堂五十四分位距比（大圖依 x 分低半與高半，各算五十四分位距散布（組內殘差排好後 P98.15 減 P1.85，只看中間五十四分之五十二），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e324.numberText + "，" + e324.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "qfqdtrigvdc-toggle",
        hay: "qfqdtrigvdc quattuorquinquagintile range 五十四分位距 P1.85 P98.15 中間五十四分之五十二 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f118"
      });
      items.push({
        title: "清除五十四分位距比練習成績（" + e324.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "qfqdtrigvdc-clear",
        hay: "qfqdtrigvdc quattuorquinquagintile range 五十四分位距 P1.85 P98.15 組內 清除 成績 練習 clear shift+ctrl+alt+f118"
      });
    }
    /* homepage-round326：課堂五十五分位距比也搜得到（動作由第 325 輪 script 提供） */
    if (window.__homepage326QiqfqdtrigvdcState) {
      var e325 = window.__homepage326QiqfqdtrigvdcState();
      items.push({
        title: e325.open
          ? "關閉課堂五十五分位距比（目前 " + e325.numberText + "）"
          : "開啟課堂五十五分位距比（大圖依 x 分低半與高半，各算五十五分位距散布（組內殘差排好後 P98.18 減 P1.82，只看中間五十五分之五十三），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e325.numberText + "，" + e325.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "qiqfqdtrigvdc-toggle",
        hay: "qiqfqdtrigvdc quinquinquagintile range 五十五分位距 P1.82 P98.18 中間五十五分之五十三 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f119"
      });
      items.push({
        title: "清除五十五分位距比練習成績（" + e325.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "qiqfqdtrigvdc-clear",
        hay: "qiqfqdtrigvdc quinquinquagintile range 五十五分位距 P1.82 P98.18 組內 清除 成績 練習 clear shift+ctrl+alt+f119"
      });
    }
    /* homepage-round327：課堂五十六分位距比也搜得到（動作由第 326 輪 script 提供） */
    if (window.__homepage327SxqfqdtrigvdcState) {
      var e326 = window.__homepage327SxqfqdtrigvdcState();
      items.push({
        title: e326.open
          ? "關閉課堂五十六分位距比（目前 " + e326.numberText + "）"
          : "開啟課堂五十六分位距比（大圖依 x 分低半與高半，各算五十六分位距散布（組內殘差排好後 P98.21 減 P1.79，只看中間五十六分之五十四），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e326.numberText + "，" + e326.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "sxqfqdtrigvdc-toggle",
        hay: "sxqfqdtrigvdc sexquinquagintile range 五十六分位距 P1.79 P98.21 中間五十六分之五十四 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f120"
      });
      items.push({
        title: "清除五十六分位距比練習成績（" + e326.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "sxqfqdtrigvdc-clear",
        hay: "sxqfqdtrigvdc sexquinquagintile range 五十六分位距 P1.79 P98.21 組內 清除 成績 練習 clear shift+ctrl+alt+f120"
      });
    }
    /* homepage-round328：課堂五十七分位距比也搜得到（動作由第 327 輪 script 提供） */
    if (window.__homepage328SptqfqdtrigvdcState) {
      var e327 = window.__homepage328SptqfqdtrigvdcState();
      items.push({
        title: e327.open
          ? "關閉課堂五十七分位距比（目前 " + e327.numberText + "）"
          : "開啟課堂五十七分位距比（大圖依 x 分低半與高半，各算五十七分位距散布（組內殘差排好後 P98.25 減 P1.75，只看中間五十七分之五十五），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e327.numberText + "，" + e327.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "sptqfqdtrigvdc-toggle",
        hay: "sptqfqdtrigvdc septenquinquagintile range 五十七分位距 P1.75 P98.25 中間五十七分之五十五 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f121"
      });
      items.push({
        title: "清除五十七分位距比練習成績（" + e327.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "sptqfqdtrigvdc-clear",
        hay: "sptqfqdtrigvdc septenquinquagintile range 五十七分位距 P1.75 P98.25 組內 清除 成績 練習 clear shift+ctrl+alt+f121"
      });
    }
    /* homepage-round329：課堂五十八分位距比也搜得到（動作由第 328 輪 script 提供） */
    if (window.__homepage329OcqfqdtrigvdcState) {
      var e328 = window.__homepage329OcqfqdtrigvdcState();
      items.push({
        title: e328.open
          ? "關閉課堂五十八分位距比（目前 " + e328.numberText + "）"
          : "開啟課堂五十八分位距比（大圖依 x 分低半與高半，各算五十八分位距散布（組內殘差排好後 P98.28 減 P1.72，只看中間五十八分之五十六），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e328.numberText + "，" + e328.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "ocqfqdtrigvdc-toggle",
        hay: "ocqfqdtrigvdc octoquinquagintile range 五十八分位距 P1.72 P98.28 中間五十八分之五十六 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f122"
      });
      items.push({
        title: "清除五十八分位距比練習成績（" + e328.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "ocqfqdtrigvdc-clear",
        hay: "ocqfqdtrigvdc octoquinquagintile range 五十八分位距 P1.72 P98.28 組內 清除 成績 練習 clear shift+ctrl+alt+f122"
      });
    }
    /* homepage-round330：課堂五十九分位距比也搜得到（動作由第 329 輪 script 提供） */
    if (window.__homepage330NvqfqdtrigvdcState) {
      var e329 = window.__homepage330NvqfqdtrigvdcState();
      items.push({
        title: e329.open
          ? "關閉課堂五十九分位距比（目前 " + e329.numberText + "）"
          : "開啟課堂五十九分位距比（大圖依 x 分低半與高半，各算五十九分位距散布（組內殘差排好後 P98.31 減 P1.69，只看中間五十九分之五十七），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e329.numberText + "，" + e329.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "nvqfqdtrigvdc-toggle",
        hay: "nvqfqdtrigvdc novemquinquagintile range 五十九分位距 P1.69 P98.31 中間五十九分之五十七 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f123"
      });
      items.push({
        title: "清除五十九分位距比練習成績（" + e329.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "nvqfqdtrigvdc-clear",
        hay: "nvqfqdtrigvdc novemquinquagintile range 五十九分位距 P1.69 P98.31 組內 清除 成績 練習 clear shift+ctrl+alt+f123"
      });
    }
    /* homepage-round331：課堂六十分位距比也搜得到（動作由第 330 輪 script 提供） */
    if (window.__homepage331SxgtrigvdcState) {
      var e330 = window.__homepage331SxgtrigvdcState();
      items.push({
        title: e330.open
          ? "關閉課堂六十分位距比（目前 " + e330.numberText + "）"
          : "開啟課堂六十分位距比（大圖依 x 分低半與高半，各算六十分位距散布（組內殘差排好後 P98.33 減 P1.67，只看中間六十分之五十八），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e330.numberText + "，" + e330.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "sxgtrigvdc-toggle",
        hay: "sxgtrigvdc sexagintile range 六十分位距 P1.67 P98.33 中間六十分之五十八 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f124"
      });
      items.push({
        title: "清除六十分位距比練習成績（" + e330.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "sxgtrigvdc-clear",
        hay: "sxgtrigvdc sexagintile range 六十分位距 P1.67 P98.33 組內 清除 成績 練習 clear shift+ctrl+alt+f124"
      });
    }
    /* homepage-round332：課堂六十一分位距比也搜得到（動作由第 331 輪 script 提供） */
    if (window.__homepage332UsxgtrigvdcState) {
      var e331 = window.__homepage332UsxgtrigvdcState();
      items.push({
        title: e331.open
          ? "關閉課堂六十一分位距比（目前 " + e331.numberText + "）"
          : "開啟課堂六十一分位距比（大圖依 x 分低半與高半，各算六十一分位距散布（組內殘差排好後 P98.36 減 P1.64，只看中間六十一分之五十九），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e331.numberText + "，" + e331.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "usxgtrigvdc-toggle",
        hay: "usxgtrigvdc unsexagintile range 六十一分位距 P1.64 P98.36 中間六十一分之五十九 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f125"
      });
      items.push({
        title: "清除六十一分位距比練習成績（" + e331.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "usxgtrigvdc-clear",
        hay: "usxgtrigvdc unsexagintile range 六十一分位距 P1.64 P98.36 組內 清除 成績 練習 clear shift+ctrl+alt+f125"
      });
    }
    /* homepage-round333：課堂六十二分位距比也搜得到（動作由第 332 輪 script 提供） */
    if (window.__homepage333DusxgtrigvdcState) {
      var e332 = window.__homepage333DusxgtrigvdcState();
      items.push({
        title: e332.open
          ? "關閉課堂六十二分位距比（目前 " + e332.numberText + "）"
          : "開啟課堂六十二分位距比（大圖依 x 分低半與高半，各算六十二分位距散布（組內殘差排好後 P98.39 減 P1.61，只看中間六十二分之六十），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e332.numberText + "，" + e332.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "dusxgtrigvdc-toggle",
        hay: "dusxgtrigvdc duosexagintile range 六十二分位距 P1.61 P98.39 中間六十二分之六十 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f126"
      });
      items.push({
        title: "清除六十二分位距比練習成績（" + e332.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "dusxgtrigvdc-clear",
        hay: "dusxgtrigvdc duosexagintile range 六十二分位距 P1.61 P98.39 組內 清除 成績 練習 clear shift+ctrl+alt+f126"
      });
    }
    /* homepage-round334：課堂六十三分位距比也搜得到（動作由第 333 輪 script 提供） */
    if (window.__homepage334TrsxgtrigvdcState) {
      var e333 = window.__homepage334TrsxgtrigvdcState();
      items.push({
        title: e333.open
          ? "關閉課堂六十三分位距比（目前 " + e333.numberText + "）"
          : "開啟課堂六十三分位距比（大圖依 x 分低半與高半，各算六十三分位距散布（組內殘差排好後 P98.41 減 P1.59，只看中間六十三分之六十一），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e333.numberText + "，" + e333.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "trsxgtrigvdc-toggle",
        hay: "trsxgtrigvdc tresexagintile range 六十三分位距 P1.59 P98.41 中間六十三分之六十一 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f127"
      });
      items.push({
        title: "清除六十三分位距比練習成績（" + e333.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "trsxgtrigvdc-clear",
        hay: "trsxgtrigvdc tresexagintile range 六十三分位距 P1.59 P98.41 組內 清除 成績 練習 clear shift+ctrl+alt+f127"
      });
    }
    /* homepage-round335：課堂六十四分位距比也搜得到（動作由第 334 輪 script 提供） */
    if (window.__homepage335QtsxgtrigvdcState) {
      var e334 = window.__homepage335QtsxgtrigvdcState();
      items.push({
        title: e334.open
          ? "關閉課堂六十四分位距比（目前 " + e334.numberText + "）"
          : "開啟課堂六十四分位距比（大圖依 x 分低半與高半，各算六十四分位距散布（組內殘差排好後 P98.44 減 P1.56，只看中間六十四分之六十二），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e334.numberText + "，" + e334.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "qtsxgtrigvdc-toggle",
        hay: "qtsxgtrigvdc quattuorsexagintile range 六十四分位距 P1.56 P98.44 中間六十四分之六十二 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f128"
      });
      items.push({
        title: "清除六十四分位距比練習成績（" + e334.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "qtsxgtrigvdc-clear",
        hay: "qtsxgtrigvdc quattuorsexagintile range 六十四分位距 P1.56 P98.44 組內 清除 成績 練習 clear shift+ctrl+alt+f128"
      });
    }
    /* homepage-round336：課堂六十五分位距比也搜得到（動作由第 335 輪 script 提供） */
    if (window.__homepage336QnqsxgtrigvdcState) {
      var e335 = window.__homepage336QnqsxgtrigvdcState();
      items.push({
        title: e335.open
          ? "關閉課堂六十五分位距比（目前 " + e335.numberText + "）"
          : "開啟課堂六十五分位距比（大圖依 x 分低半與高半，各算六十五分位距散布（組內殘差排好後 P98.46 減 P1.54，只看中間六十五分之六十三），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e335.numberText + "，" + e335.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "qnqsxgtrigvdc-toggle",
        hay: "qnqsxgtrigvdc quinquesexagintile range 六十五分位距 P1.54 P98.46 中間六十五分之六十三 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f129"
      });
      items.push({
        title: "清除六十五分位距比練習成績（" + e335.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "qnqsxgtrigvdc-clear",
        hay: "qnqsxgtrigvdc quinquesexagintile range 六十五分位距 P1.54 P98.46 組內 清除 成績 練習 clear shift+ctrl+alt+f129"
      });
    }
    /* homepage-round337：課堂六十六分位距比也搜得到（動作由第 337 輪 script 提供） */
    if (window.__homepage337SxqsxgtrigvdcState) {
      var e336 = window.__homepage337SxqsxgtrigvdcState();
      items.push({
        title: e336.open
          ? "關閉課堂六十六分位距比（目前 " + e336.numberText + "）"
          : "開啟課堂六十六分位距比（大圖依 x 分低半與高半，各算六十六分位距散布（組內殘差排好後 P98.48 減 P1.52，只看中間六十六分之六十四），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e336.numberText + "，" + e336.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "sxqsxgtrigvdc-toggle",
        hay: "sxqsxgtrigvdc sexsexagintile range 六十六分位距 P1.52 P98.48 中間六十六分之六十四 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f130"
      });
      items.push({
        title: "清除六十六分位距比練習成績（" + e336.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "sxqsxgtrigvdc-clear",
        hay: "sxqsxgtrigvdc sexsexagintile range 六十六分位距 P1.52 P98.48 組內 清除 成績 練習 clear shift+ctrl+alt+f130"
      });
    }
    /* homepage-round338：課堂六十七分位距比也搜得到（動作由第 338 輪 script 提供） */
    if (window.__homepage338SptsxgtrigvdcState) {
      var e337 = window.__homepage338SptsxgtrigvdcState();
      items.push({
        title: e337.open
          ? "關閉課堂六十七分位距比（目前 " + e337.numberText + "）"
          : "開啟課堂六十七分位距比（大圖依 x 分低半與高半，各算六十七分位距散布（組內殘差排好後 P98.51 減 P1.49，只看中間六十七分之六十五），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e337.numberText + "，" + e337.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "sptsxgtrigvdc-toggle",
        hay: "sptsxgtrigvdc septsexagintile range 六十七分位距 P1.49 P98.51 中間六十七分之六十五 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f131"
      });
      items.push({
        title: "清除六十七分位距比練習成績（" + e337.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "sptsxgtrigvdc-clear",
        hay: "sptsxgtrigvdc septsexagintile range 六十七分位距 P1.49 P98.51 組內 清除 成績 練習 clear shift+ctrl+alt+f131"
      });
    }
    /* homepage-round339：課堂六十八分位距比也搜得到（動作由第 339 輪 script 提供） */
    if (window.__homepage339OctxgtrigvdcState) {
      var e338 = window.__homepage339OctxgtrigvdcState();
      items.push({
        title: e338.open
          ? "關閉課堂六十八分位距比（目前 " + e338.numberText + "）"
          : "開啟課堂六十八分位距比（大圖依 x 分低半與高半，各算六十八分位距散布（組內殘差排好後 P98.53 減 P1.47，只看中間六十八分之六十六），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e338.numberText + "，" + e338.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "octxgtrigvdc-toggle",
        hay: "octxgtrigvdc octosexagintile range 六十八分位距 P1.47 P98.53 中間六十八分之六十六 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f132"
      });
      items.push({
        title: "清除六十八分位距比練習成績（" + e338.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "octxgtrigvdc-clear",
        hay: "octxgtrigvdc octosexagintile range 六十八分位距 P1.47 P98.53 組內 清除 成績 練習 clear shift+ctrl+alt+f132"
      });
    }
    /* homepage-round340：課堂六十九分位距比也搜得到（動作由第 340 輪 script 提供） */
    if (window.__homepage340NvsxgtrigvdcState) {
      var e339 = window.__homepage340NvsxgtrigvdcState();
      items.push({
        title: e339.open
          ? "關閉課堂六十九分位距比（目前 " + e339.numberText + "）"
          : "開啟課堂六十九分位距比（大圖依 x 分低半與高半，各算六十九分位距散布（組內殘差排好後 P98.55 減 P1.45，只看中間六十九分之六十七），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e339.numberText + "，" + e339.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "nvsxgtrigvdc-toggle",
        hay: "nvsxgtrigvdc novemsexagintile range 六十九分位距 P1.45 P98.55 中間六十九分之六十七 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f133"
      });
      items.push({
        title: "清除六十九分位距比練習成績（" + e339.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "nvsxgtrigvdc-clear",
        hay: "nvsxgtrigvdc novemsexagintile range 六十九分位距 P1.45 P98.55 組內 清除 成績 練習 clear shift+ctrl+alt+f133"
      });
    }
    /* homepage-round341：課堂七十分位距比也搜得到（動作由第 341 輪 script 提供） */
    if (window.__homepage341SptgtrigvdcState) {
      var e340 = window.__homepage341SptgtrigvdcState();
      items.push({
        title: e340.open
          ? "關閉課堂七十分位距比（目前 " + e340.numberText + "）"
          : "開啟課堂七十分位距比（大圖依 x 分低半與高半，各算七十分位距散布（組內殘差排好後 P98.57 減 P1.43，只看中間七十分之六十八），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e340.numberText + "，" + e340.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "sptgtrigvdc-toggle",
        hay: "sptgtrigvdc septuagintile range 七十分位距 P1.43 P98.57 中間七十分之六十八 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f134"
      });
      items.push({
        title: "清除七十分位距比練習成績（" + e340.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "sptgtrigvdc-clear",
        hay: "sptgtrigvdc septuagintile range 七十分位距 P1.43 P98.57 組內 清除 成績 練習 clear shift+ctrl+alt+f134"
      });
    }
    /* homepage-round342：課堂七十一分位距比也搜得到（動作由第 341 輪 script 提供） */
    if (window.__homepage342UusptgtrigvdcState) {
      var e341 = window.__homepage342UusptgtrigvdcState();
      items.push({
        title: e341.open
          ? "關閉課堂七十一分位距比（目前 " + e341.numberText + "）"
          : "開啟課堂七十一分位距比（大圖依 x 分低半與高半，各算七十一分位距散布（組內殘差排好後 P98.59 減 P1.41，只看中間七十一一分之六十九），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e341.numberText + "，" + e341.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "usptgtrigvdc-toggle",
        hay: "usptgtrigvdc unseptuagintile range 七十一分位距 P1.41 P98.59 中間七十一一分之六十九 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f135"
      });
      items.push({
        title: "清除七十一分位距比練習成績（" + e341.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "usptgtrigvdc-clear",
        hay: "usptgtrigvdc unseptuagintile range 七十一分位距 P1.41 P98.59 組內 清除 成績 練習 clear shift+ctrl+alt+f135"
      });
    }
    /* homepage-round343：課堂七十二分位距比也搜得到（動作由第 342 輪 script 提供） */
    if (window.__homepage343DdsptgtrigvdcState) {
      var e342 = window.__homepage343DdsptgtrigvdcState();
      items.push({
        title: e342.open
          ? "關閉課堂七十二分位距比（目前 " + e342.numberText + "）"
          : "開啟課堂七十二分位距比（大圖依 x 分低半與高半，各算七十二分位距散布（組內殘差排好後 P98.61 減 P1.39，只看中間七十二分之七十），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e342.numberText + "，" + e342.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "dsptgtrigvdc-toggle",
        hay: "dsptgtrigvdc duoseptuagintile range 七十二分位距 P1.39 P98.61 中間七十二分之七十 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f136"
      });
      items.push({
        title: "清除七十二分位距比練習成績（" + e342.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "dsptgtrigvdc-clear",
        hay: "dsptgtrigvdc duoseptuagintile range 七十二分位距 P1.39 P98.61 組內 清除 成績 練習 clear shift+ctrl+alt+f136"
      });
    }
    /* homepage-round344：課堂七十三分位距比也搜得到（動作由第 343 輪 script 提供） */
    if (window.__homepage344TtsptgtrigvdcState) {
      var e343 = window.__homepage344TtsptgtrigvdcState();
      items.push({
        title: e343.open
          ? "關閉課堂七十三分位距比（目前 " + e343.numberText + "）"
          : "開啟課堂七十三分位距比（大圖依 x 分低半與高半，各算七十三分位距散布（組內殘差排好後 P98.63 減 P1.37，只看中間七十三分之七十一），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e343.numberText + "，" + e343.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "tsptgtrigvdc-toggle",
        hay: "tsptgtrigvdc treseptuagintile range 七十三分位距 P1.37 P98.63 中間七十三分之七十一 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f137"
      });
      items.push({
        title: "清除七十三分位距比練習成績（" + e343.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "tsptgtrigvdc-clear",
        hay: "tsptgtrigvdc treseptuagintile range 七十三分位距 P1.37 P98.63 組內 清除 成績 練習 clear shift+ctrl+alt+f137"
      });
    }
    /* homepage-round345：課堂七十四分位距比也搜得到（動作由第 344 輪 script 提供） */
    if (window.__homepage345QqsptgtrigvdcState) {
      var e344 = window.__homepage345QqsptgtrigvdcState();
      items.push({
        title: e344.open
          ? "關閉課堂七十四分位距比（目前 " + e344.numberText + "）"
          : "開啟課堂七十四分位距比（大圖依 x 分低半與高半，各算七十四分位距散布（組內殘差排好後 P98.65 減 P1.35，只看中間七十四分之七十二），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e344.numberText + "，" + e344.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "qsptgtrigvdc-toggle",
        hay: "qsptgtrigvdc quattuorseptuagintile range 七十四分位距 P1.35 P98.65 中間七十四分之七十二 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f138"
      });
      items.push({
        title: "清除七十四分位距比練習成績（" + e344.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "qsptgtrigvdc-clear",
        hay: "qsptgtrigvdc quattuorseptuagintile range 七十四分位距 P1.35 P98.65 組內 清除 成績 練習 clear shift+ctrl+alt+f138"
      });
    }
    /* homepage-round346：課堂七十五分位距比也搜得到（動作由第 345 輪 script 提供） */
    if (window.__homepage346QqnsptgtrigvdcState) {
      var e345 = window.__homepage346QqnsptgtrigvdcState();
      items.push({
        title: e345.open
          ? "關閉課堂七十五分位距比（目前 " + e345.numberText + "）"
          : "開啟課堂七十五分位距比（大圖依 x 分低半與高半，各算七十五分位距散布（組內殘差排好後 P98.67 減 P1.33，只看中間七十五分之七十三），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e345.numberText + "，" + e345.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "qnsptgtrigvdc-toggle",
        hay: "qnsptgtrigvdc quinqueseptuagintile range 七十五分位距 P1.33 P98.67 中間七十五分之七十三 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f139"
      });
      items.push({
        title: "清除七十五分位距比練習成績（" + e345.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "qnsptgtrigvdc-clear",
        hay: "qnsptgtrigvdc quinqueseptuagintile range 七十五分位距 P1.33 P98.67 組內 清除 成績 練習 clear shift+ctrl+alt+f139"
      });
    }
    /* homepage-round347：課堂七十六分位距比也搜得到（動作由第 346 輪 script 提供） */
    if (window.__homepage347QssptgtrigvdcState) {
      var e346 = window.__homepage347QssptgtrigvdcState();
      items.push({
        title: e346.open
          ? "關閉課堂七十六分位距比（目前 " + e346.numberText + "）"
          : "開啟課堂七十六分位距比（大圖依 x 分低半與高半，各算七十六分位距散布（組內殘差排好後 P98.68 減 P1.32，只看中間七十六分之七十四），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e346.numberText + "，" + e346.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "ssptgtrigvdc-toggle",
        hay: "ssptgtrigvdc sexseptuagintile range 七十六分位距 P1.32 P98.68 中間七十六分之七十四 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f140"
      });
      items.push({
        title: "清除七十六分位距比練習成績（" + e346.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "ssptgtrigvdc-clear",
        hay: "ssptgtrigvdc sexseptuagintile range 七十六分位距 P1.32 P98.68 組內 清除 成績 練習 clear shift+ctrl+alt+f140"
      });
    }
    /* homepage-round348：課堂七十七分位距比也搜得到（動作由第 347 輪 script 提供） */
    if (window.__homepage348QseseptgtrigvdcState) {
      var e347 = window.__homepage348QseseptgtrigvdcState();
      items.push({
        title: e347.open
          ? "關閉課堂七十七分位距比（目前 " + e347.numberText + "）"
          : "開啟課堂七十七分位距比（大圖依 x 分低半與高半，各算七十七分位距散布（組內殘差排好後 P98.70 減 P1.30，只看中間七十七分之七十五），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e347.numberText + "，" + e347.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "seseptgtrigvdc-toggle",
        hay: "seseptgtrigvdc septenseptuagintile range 七十七分位距 P1.30 P98.70 中間七十七分之七十五 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f141"
      });
      items.push({
        title: "清除七十七分位距比練習成績（" + e347.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "seseptgtrigvdc-clear",
        hay: "seseptgtrigvdc septenseptuagintile range 七十七分位距 P1.30 P98.70 組內 清除 成績 練習 clear shift+ctrl+alt+f141"
      });
    }
    /* homepage-round349：課堂七十八分位距比也搜得到（動作由第 349 輪 script 提供） */
    if (window.__homepage349QseetgtrigvdcState) {
      var e348 = window.__homepage349QseetgtrigvdcState();
      items.push({
        title: e348.open
          ? "關閉課堂七十八分位距比（目前 " + e348.numberText + "）"
          : "開啟課堂七十八分位距比（大圖依 x 分低半與高半，各算七十八分位距散布（組內殘差排好後 P98.72 減 P1.28，只看中間七十八分之七十六），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e348.numberText + "，" + e348.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "seetgtrigvdc-toggle",
        hay: "seetgtrigvdc octoseptuagintile range 七十八分位距 P1.28 P98.72 中間七十八分之七十六 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f142"
      });
      items.push({
        title: "清除七十八分位距比練習成績（" + e348.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "seetgtrigvdc-clear",
        hay: "seetgtrigvdc octoseptuagintile range 七十八分位距 P1.28 P98.72 組內 清除 成績 練習 clear shift+ctrl+alt+f142"
      });
    }
    /* homepage-round350：課堂七十九分位距比也搜得到（動作由第 350 輪 script 提供） */
    if (window.__homepage350QneseptgtrigvdcState) {
      var e349 = window.__homepage350QneseptgtrigvdcState();
      items.push({
        title: e349.open
          ? "關閉課堂七十九分位距比（目前 " + e349.numberText + "）"
          : "開啟課堂七十九分位距比（大圖依 x 分低半與高半，各算七十九分位距散布（組內殘差排好後 P98.73 減 P1.27，只看中間七十九分之七十七），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e349.numberText + "，" + e349.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "neseptgtrigvdc-toggle",
        hay: "neseptgtrigvdc novemseptuagintile range 七十九分位距 P1.27 P98.73 中間七十九分之七十七 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f143"
      });
      items.push({
        title: "清除七十九分位距比練習成績（" + e349.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "neseptgtrigvdc-clear",
        hay: "neseptgtrigvdc novemseptuagintile range 七十九分位距 P1.27 P98.73 組內 清除 成績 練習 clear shift+ctrl+alt+f143"
      });
    }
    /* homepage-round351：課堂八十分位距比也搜得到（動作由第 351 輪 script 提供） */
    if (window.__homepage351QoctgtrigvdcState) {
      var e350 = window.__homepage351QoctgtrigvdcState();
      items.push({
        title: e350.open
          ? "關閉課堂八十分位距比（目前 " + e350.numberText + "）"
          : "開啟課堂八十分位距比（大圖依 x 分低半與高半，各算八十分位距散布（組內殘差排好後 P98.75 減 P1.25，只看中間八十分之七十八），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e350.numberText + "，" + e350.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "octgtrigvdc-toggle",
        hay: "octgtrigvdc octogintile range 八十分位距 P1.25 P98.75 中間八十分之七十八 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f144"
      });
      items.push({
        title: "清除八十分位距比練習成績（" + e350.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "octgtrigvdc-clear",
        hay: "octgtrigvdc octogintile range 八十分位距 P1.25 P98.75 組內 清除 成績 練習 clear shift+ctrl+alt+f144"
      });
    }
    /* homepage-round352：課堂八十一分位距比也搜得到（動作由第 351 輪 script 提供） */
    if (window.__homepage352QuoctgtrigvdcState) {
      var e351 = window.__homepage352QuoctgtrigvdcState();
      items.push({
        title: e351.open
          ? "關閉課堂八十一分位距比（目前 " + e351.numberText + "）"
          : "開啟課堂八十一分位距比（大圖依 x 分低半與高半，各算八十一分位距散布（組內殘差排好後 P98.77 減 P1.23，只看中間八十一分之七十九），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e351.numberText + "，" + e351.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "uoctgtrigvdc-toggle",
        hay: "uoctgtrigvdc unoctogintile range 八十一分位距 P1.23 P98.77 中間八十一分之七十九 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f145"
      });
      items.push({
        title: "清除八十一分位距比練習成績（" + e351.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "uoctgtrigvdc-clear",
        hay: "uoctgtrigvdc unoctogintile range 八十一分位距 P1.23 P98.77 組內 清除 成績 練習 clear shift+ctrl+alt+f145"
      });
    }
    /* homepage-round353：課堂八十二分位距比也搜得到（動作由第 352 輪 script 提供） */
    if (window.__homepage353QdoctgtrigvdcState) {
      var e352 = window.__homepage353QdoctgtrigvdcState();
      items.push({
        title: e352.open
          ? "關閉課堂八十二分位距比（目前 " + e352.numberText + "）"
          : "開啟課堂八十二分位距比（大圖依 x 分低半與高半，各算八十二分位距散布（組內殘差排好後 P98.78 減 P1.22，只看中間八十二分之八十），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e352.numberText + "，" + e352.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "doctgtrigvdc-toggle",
        hay: "doctgtrigvdc duooctogintile range 八十二分位距 P1.22 P98.78 中間八十二分之八十 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f146"
      });
      items.push({
        title: "清除八十二分位距比練習成績（" + e352.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "doctgtrigvdc-clear",
        hay: "doctgtrigvdc duooctogintile range 八十二分位距 P1.22 P98.78 組內 清除 成績 練習 clear shift+ctrl+alt+f146"
      });
    }
    /* homepage-round354：課堂八十三分位距比也搜得到（動作由第 353 輪 script 提供） */
    if (window.__homepage354QtoctgtrigvdcState) {
      var e353 = window.__homepage354QtoctgtrigvdcState();
      items.push({
        title: e353.open
          ? "關閉課堂八十三分位距比（目前 " + e353.numberText + "）"
          : "開啟課堂八十三分位距比（大圖依 x 分低半與高半，各算八十三分位距散布（組內殘差排好後 P98.80 減 P1.20，只看中間八十三分之八十一），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e353.numberText + "，" + e353.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "toctgtrigvdc-toggle",
        hay: "toctgtrigvdc trioctogintile range 八十三分位距 P1.20 P98.80 中間八十三分之八十一 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f147"
      });
      items.push({
        title: "清除八十三分位距比練習成績（" + e353.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "toctgtrigvdc-clear",
        hay: "toctgtrigvdc trioctogintile range 八十三分位距 P1.20 P98.80 組內 清除 成績 練習 clear shift+ctrl+alt+f147"
      });
    }
    /* homepage-round355：課堂八十四分位距比也搜得到（動作由第 354 輪 script 提供） */
    if (window.__homepage355QqoctgtrigvdcState) {
      var e354 = window.__homepage355QqoctgtrigvdcState();
      items.push({
        title: e354.open
          ? "關閉課堂八十四分位距比（目前 " + e354.numberText + "）"
          : "開啟課堂八十四分位距比（大圖依 x 分低半與高半，各算八十四分位距散布（組內殘差排好後 P98.81 減 P1.19，只看中間八十四分之八十二），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e354.numberText + "，" + e354.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "qoctgtrigvdc-toggle",
        hay: "qoctgtrigvdc quattuoroctogintile range 八十四分位距 P1.19 P98.81 中間八十四分之八十二 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f148"
      });
      items.push({
        title: "清除八十四分位距比練習成績（" + e354.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "qoctgtrigvdc-clear",
        hay: "qoctgtrigvdc quattuoroctogintile range 八十四分位距 P1.19 P98.81 組內 清除 成績 練習 clear shift+ctrl+alt+f148"
      });
    }
    /* homepage-round356：課堂八十五分位距比也搜得到（動作由第 355 輪 script 提供） */
    if (window.__homepage356QqnoctgtrigvdcState) {
      var e355 = window.__homepage356QqnoctgtrigvdcState();
      items.push({
        title: e355.open
          ? "關閉課堂八十五分位距比（目前 " + e355.numberText + "）"
          : "開啟課堂八十五分位距比（大圖依 x 分低半與高半，各算八十五分位距散布（組內殘差排好後 P98.82 減 P1.18，只看中間八十五分之八十三），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e355.numberText + "，" + e355.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "qnoctgtrigvdc-toggle",
        hay: "qnoctgtrigvdc quinoctogintile range 八十五分位距 P1.18 P98.82 中間八十五分之八十三 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f149"
      });
      items.push({
        title: "清除八十五分位距比練習成績（" + e355.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "qnoctgtrigvdc-clear",
        hay: "qnoctgtrigvdc quinoctogintile range 八十五分位距 P1.18 P98.82 組內 清除 成績 練習 clear shift+ctrl+alt+f149"
      });
    }
    /* homepage-round357：課堂八十六分位距比也搜得到（動作由第 356 輪 script 提供） */
    if (window.__homepage357QsoctgtrigvdcState) {
      var e356 = window.__homepage357QsoctgtrigvdcState();
      items.push({
        title: e356.open
          ? "關閉課堂八十六分位距比（目前 " + e356.numberText + "）"
          : "開啟課堂八十六分位距比（大圖依 x 分低半與高半，各算八十六分位距散布（組內殘差排好後 P98.84 減 P1.16，只看中間八十六分之八十四），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e356.numberText + "，" + e356.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "soctgtrigvdc-toggle",
        hay: "soctgtrigvdc sexoctogintile range 八十六分位距 P1.16 P98.84 中間八十六分之八十四 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f150"
      });
      items.push({
        title: "清除八十六分位距比練習成績（" + e356.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "soctgtrigvdc-clear",
        hay: "soctgtrigvdc sexoctogintile range 八十六分位距 P1.16 P98.84 組內 清除 成績 練習 clear shift+ctrl+alt+f150"
      });
    }
    /* homepage-round358：課堂八十七分位距比也搜得到（動作由第 357 輪 script 提供） */
    if (window.__homepage358QseoctgtrigvdcState) {
      var e357 = window.__homepage358QseoctgtrigvdcState();
      items.push({
        title: e357.open
          ? "關閉課堂八十七分位距比（目前 " + e357.numberText + "）"
          : "開啟課堂八十七分位距比（大圖依 x 分低半與高半，各算八十七分位距散布（組內殘差排好後 P98.85 減 P1.15，只看中間八十七分之八十五），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e357.numberText + "，" + e357.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "seoctgtrigvdc-toggle",
        hay: "seoctgtrigvdc septoctogintile range 八十七分位距 P1.15 P98.85 中間八十七分之八十五 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f151"
      });
      items.push({
        title: "清除八十七分位距比練習成績（" + e357.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "seoctgtrigvdc-clear",
        hay: "seoctgtrigvdc septoctogintile range 八十七分位距 P1.15 P98.85 組內 清除 成績 練習 clear shift+ctrl+alt+f151"
      });
    }
    /* homepage-round359：課堂八十八分位距比也搜得到（動作由第 358 輪 script 提供） */
    if (window.__homepage359QooctgtrigvdcState) {
      var e358 = window.__homepage359QooctgtrigvdcState();
      items.push({
        title: e358.open
          ? "關閉課堂八十八分位距比（目前 " + e358.numberText + "）"
          : "開啟課堂八十八分位距比（大圖依 x 分低半與高半，各算八十八分位距散布（組內殘差排好後 P98.86 減 P1.14，只看中間八十八分之八十六），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e358.numberText + "，" + e358.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "ooctgtrigvdc-toggle",
        hay: "ooctgtrigvdc octooctogintile range 八十八分位距 P1.14 P98.86 中間八十八分之八十六 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f152"
      });
      items.push({
        title: "清除八十八分位距比練習成績（" + e358.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "ooctgtrigvdc-clear",
        hay: "ooctgtrigvdc octooctogintile range 八十八分位距 P1.14 P98.86 組內 清除 成績 練習 clear shift+ctrl+alt+f152"
      });
    }
    /* homepage-round360：課堂八十九分位距比也搜得到（動作由第 359 輪 script 提供） */
    if (window.__homepage360QnoctgtrigvdcState) {
      var e359 = window.__homepage360QnoctgtrigvdcState();
      items.push({
        title: e359.open
          ? "關閉課堂八十九分位距比（目前 " + e359.numberText + "）"
          : "開啟課堂八十九分位距比（大圖依 x 分低半與高半，各算八十九分位距散布（組內殘差排好後 P98.88 減 P1.12，只看中間八十九分之八十七），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e359.numberText + "，" + e359.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "noctgtrigvdc-toggle",
        hay: "noctgtrigvdc novemoctogintile range 八十九分位距 P1.12 P98.88 中間八十九分之八十七 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f153"
      });
      items.push({
        title: "清除八十九分位距比練習成績（" + e359.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "noctgtrigvdc-clear",
        hay: "noctgtrigvdc novemoctogintile range 八十九分位距 P1.12 P98.88 組內 清除 成績 練習 clear shift+ctrl+alt+f153"
      });
    }
    /* homepage-round361：課堂九十分位距比也搜得到（動作由第 360 輪 script 提供） */
    if (window.__homepage361QnagtgtrigvdcState) {
      var e360 = window.__homepage361QnagtgtrigvdcState();
      items.push({
        title: e360.open
          ? "關閉課堂九十分位距比（目前 " + e360.numberText + "）"
          : "開啟課堂九十分位距比（大圖依 x 分低半與高半，各算九十分位距散布（組內殘差排好後 P98.89 減 P1.11，只看中間九十分之八十八），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e360.numberText + "，" + e360.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "nagtgtrigvdc-toggle",
        hay: "nagtgtrigvdc nonagintile range 九十分位距 P1.11 P98.89 中間九十分之八十八 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f154"
      });
      items.push({
        title: "清除九十分位距比練習成績（" + e360.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "nagtgtrigvdc-clear",
        hay: "nagtgtrigvdc nonagintile range 九十分位距 P1.11 P98.89 組內 清除 成績 練習 clear shift+ctrl+alt+f154"
      });
    }
    /* homepage-round362：課堂九十一分位距比也搜得到（動作由第 361 輪 script 提供） */
    if (window.__homepage362QunagtgtrigvdcState) {
      var e361 = window.__homepage362QunagtgtrigvdcState();
      items.push({
        title: e361.open
          ? "關閉課堂九十一分位距比（目前 " + e361.numberText + "）"
          : "開啟課堂九十一分位距比（大圖依 x 分低半與高半，各算九十一分位距散布（組內殘差排好後 P98.90 減 P1.10，只看中間九十一分之八十九），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e361.numberText + "，" + e361.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "unagtgtrigvdc-toggle",
        hay: "unagtgtrigvdc unnonagintile range 九十一分位距 P1.10 P98.90 中間九十一分之八十九 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f155"
      });
      items.push({
        title: "清除九十一分位距比練習成績（" + e361.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "unagtgtrigvdc-clear",
        hay: "unagtgtrigvdc unnonagintile range 九十一分位距 P1.10 P98.90 組內 清除 成績 練習 clear shift+ctrl+alt+f155"
      });
    }
    /* homepage-round363：課堂九十二分位距比也搜得到（動作由第 362 輪 script 提供） */
    if (window.__homepage363QduonagtgtrigvdcState) {
      var e362 = window.__homepage363QduonagtgtrigvdcState();
      items.push({
        title: e362.open
          ? "關閉課堂九十二分位距比（目前 " + e362.numberText + "）"
          : "開啟課堂九十二分位距比（大圖依 x 分低半與高半，各算九十二分位距散布（組內殘差排好後 P98.91 減 P1.09，只看中間九十二分之九十），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e362.numberText + "，" + e362.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "duonagtgtrigvdc-toggle",
        hay: "duonagtgtrigvdc duononagintile range 九十二分位距 P1.09 P98.91 中間九十二分之九十 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f156"
      });
      items.push({
        title: "清除九十二分位距比練習成績（" + e362.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "duonagtgtrigvdc-clear",
        hay: "duonagtgtrigvdc duononagintile range 九十二分位距 P1.09 P98.91 組內 清除 成績 練習 clear shift+ctrl+alt+f156"
      });
    }
    /* homepage-round364：課堂九十三分位距比也搜得到（動作由第 363 輪 script 提供） */
    if (window.__homepage364QtrenagtgtrigvdcState) {
      var e363 = window.__homepage364QtrenagtgtrigvdcState();
      items.push({
        title: e363.open
          ? "關閉課堂九十三分位距比（目前 " + e363.numberText + "）"
          : "開啟課堂九十三分位距比（大圖依 x 分低半與高半，各算九十三分位距散布（組內殘差排好後 P98.92 減 P1.08，只看中間九十三分之九十一），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e363.numberText + "，" + e363.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "trenagtgtrigvdc-toggle",
        hay: "trenagtgtrigvdc trenonagintile range 九十三分位距 P1.08 P98.92 中間九十三分之九十一 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f157"
      });
      items.push({
        title: "清除九十三分位距比練習成績（" + e363.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "trenagtgtrigvdc-clear",
        hay: "trenagtgtrigvdc trenonagintile range 九十三分位距 P1.08 P98.92 組內 清除 成績 練習 clear shift+ctrl+alt+f157"
      });
    }
    /* homepage-round365：課堂九十四分位距比也搜得到（動作由第 364 輪 script 提供） */
    if (window.__homepage365QquattuornagtgtrigvdcState) {
      var e364 = window.__homepage365QquattuornagtgtrigvdcState();
      items.push({
        title: e364.open
          ? "關閉課堂九十四分位距比（目前 " + e364.numberText + "）"
          : "開啟課堂九十四分位距比（大圖依 x 分低半與高半，各算九十四分位距散布（組內殘差排好後 P98.94 減 P1.06，只看中間九十四分之九十二），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e364.numberText + "，" + e364.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "quattuornagtgtrigvdc-toggle",
        hay: "quattuornagtgtrigvdc quattuornonagintile range 九十四分位距 P1.06 P98.94 中間九十四分之九十二 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f158"
      });
      items.push({
        title: "清除九十四分位距比練習成績（" + e364.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "quattuornagtgtrigvdc-clear",
        hay: "quattuornagtgtrigvdc quattuornonagintile range 九十四分位距 P1.06 P98.94 組內 清除 成績 練習 clear shift+ctrl+alt+f158"
      });
    }
    /* homepage-round366：課堂九十五分位距比也搜得到（動作由第 365 輪 script 提供） */
    if (window.__homepage366QquinnagtgtrigvdcState) {
      var e365 = window.__homepage366QquinnagtgtrigvdcState();
      items.push({
        title: e365.open
          ? "關閉課堂九十五分位距比（目前 " + e365.numberText + "）"
          : "開啟課堂九十五分位距比（大圖依 x 分低半與高半，各算九十五分位距散布（組內殘差排好後 P98.95 減 P1.05，只看中間九十五分之九十三），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e365.numberText + "，" + e365.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "quinnagtgtrigvdc-toggle",
        hay: "quinnagtgtrigvdc quinnonagintile range 九十五分位距 P1.05 P98.95 中間九十五分之九十三 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f159"
      });
      items.push({
        title: "清除九十五分位距比練習成績（" + e365.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "quinnagtgtrigvdc-clear",
        hay: "quinnagtgtrigvdc quinnonagintile range 九十五分位距 P1.05 P98.95 組內 清除 成績 練習 clear shift+ctrl+alt+f159"
      });
    }
    /* homepage-round367：課堂九十六分位距比也搜得到（動作由第 366 輪 script 提供） */
    if (window.__homepage367QsexnagtgtrigvdcState) {
      var e366 = window.__homepage367QsexnagtgtrigvdcState();
      items.push({
        title: e366.open
          ? "關閉課堂九十六分位距比（目前 " + e366.numberText + "）"
          : "開啟課堂九十六分位距比（大圖依 x 分低半與高半，各算九十六分位距散布（組內殘差排好後 P98.96 減 P1.04，只看中間九十六分之九十四），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e366.numberText + "，" + e366.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "sexnagtgtrigvdc-toggle",
        hay: "sexnagtgtrigvdc sexnonagintile range 九十六分位距 P1.04 P98.96 中間九十六分之九十四 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f160"
      });
      items.push({
        title: "清除九十六分位距比練習成績（" + e366.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "sexnagtgtrigvdc-clear",
        hay: "sexnagtgtrigvdc sexnonagintile range 九十六分位距 P1.04 P98.96 組內 清除 成績 練習 clear shift+ctrl+alt+f160"
      });
    }
    /* homepage-round368：課堂九十七分位距比也搜得到（動作由第 367 輪 script 提供） */
    if (window.__homepage368QseptnagtgtrigvdcState) {
      var e367 = window.__homepage368QseptnagtgtrigvdcState();
      items.push({
        title: e367.open
          ? "關閉課堂九十七分位距比（目前 " + e367.numberText + "）"
          : "開啟課堂九十七分位距比（大圖依 x 分低半與高半，各算九十七分位距散布（組內殘差排好後 P98.97 減 P1.03，只看中間九十七分之九十五），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e367.numberText + "，" + e367.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "septnagtgtrigvdc-toggle",
        hay: "septnagtgtrigvdc septnonagintile range 九十七分位距 P1.03 P98.97 中間九十七分之九十五 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f161"
      });
      items.push({
        title: "清除九十七分位距比練習成績（" + e367.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "septnagtgtrigvdc-clear",
        hay: "septnagtgtrigvdc septnonagintile range 九十七分位距 P1.03 P98.97 組內 清除 成績 練習 clear shift+ctrl+alt+f161"
      });
    }
    /* homepage-round369：課堂九十八分位距比也搜得到（動作由第 368 輪 script 提供） */
    if (window.__homepage369QoctnagtgtrigvdcState) {
      var e368 = window.__homepage369QoctnagtgtrigvdcState();
      items.push({
        title: e368.open
          ? "關閉課堂九十八分位距比（目前 " + e368.numberText + "）"
          : "開啟課堂九十八分位距比（大圖依 x 分低半與高半，各算九十八分位距散布（組內殘差排好後 P98.98 減 P1.02，只看中間九十八分之九十六），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e368.numberText + "，" + e368.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "octnagtgtrigvdc-toggle",
        hay: "octnagtgtrigvdc octnonagintile range 九十八分位距 P1.02 P98.98 中間九十八分之九十六 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f162"
      });
      items.push({
        title: "清除九十八分位距比練習成績（" + e368.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "octnagtgtrigvdc-clear",
        hay: "octnagtgtrigvdc octnonagintile range 九十八分位距 P1.02 P98.98 組內 清除 成績 練習 clear shift+ctrl+alt+f162"
      });
    }
    /* homepage-round370：課堂九十九分位距比也搜得到（動作由第 369 輪 script 提供） */
    if (window.__homepage370QnovemnagtgtrigvdcState) {
      var e369 = window.__homepage370QnovemnagtgtrigvdcState();
      items.push({
        title: e369.open
          ? "關閉課堂九十九分位距比（目前 " + e369.numberText + "）"
          : "開啟課堂九十九分位距比（大圖依 x 分低半與高半，各算九十九分位距散布（組內殘差排好後 P98.99 減 P1.01，只看中間九十九分之九十七），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e369.numberText + "，" + e369.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "novemnagtgtrigvdc-toggle",
        hay: "novemnagtgtrigvdc novemnonagintile range 九十九分位距 P1.01 P98.99 中間九十九分之九十七 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f163"
      });
      items.push({
        title: "清除九十九分位距比練習成績（" + e369.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "novemnagtgtrigvdc-clear",
        hay: "novemnagtgtrigvdc novemnonagintile range 九十九分位距 P1.01 P98.99 組內 清除 成績 練習 clear shift+ctrl+alt+f163"
      });
    }
    /* homepage-round371：課堂一百零一分位距比也搜得到（動作由第 371 輪 script 提供） */
    if (window.__homepage371QuncentvdcState) {
      var e370 = window.__homepage371QuncentvdcState();
      items.push({
        title: e370.open
          ? "關閉課堂一百零一分位距比（目前 " + e370.numberText + "）"
          : "開啟課堂一百零一分位距比（大圖依 x 分低半與高半，各算一百零一分位距散布（組內殘差排好後 P99.01 減 P0.99，只看中間一百零一分之九十九），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e370.numberText + "，" + e370.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "uncentvdc-toggle",
        hay: "uncentvdc uncentile range 一百零一分位距 P0.99 P99.01 中間一百零一分之九十九 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f164"
      });
      items.push({
        title: "清除一百零一分位距比練習成績（" + e370.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "uncentvdc-clear",
        hay: "uncentvdc uncentile range 一百零一分位距 P0.99 P99.01 組內 清除 成績 練習 clear shift+ctrl+alt+f164"
      });
    }
    /* homepage-round372：課堂一百零二分位距比也搜得到（動作由第 372 輪 script 提供） */
    if (window.__homepage372QduocentvdcState) {
      var e371 = window.__homepage372QduocentvdcState();
      items.push({
        title: e371.open
          ? "關閉課堂一百零二分位距比（目前 " + e371.numberText + "）"
          : "開啟課堂一百零二分位距比（大圖依 x 分低半與高半，各算一百零二分位距散布（組內殘差排好後 P99.02 減 P0.98，只看中間一百零二分之一百），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e371.numberText + "，" + e371.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "duocentvdc-toggle",
        hay: "duocentvdc duocentile range 一百零二分位距 P0.98 P99.02 中間一百零二分之一百 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f165"
      });
      items.push({
        title: "清除一百零二分位距比練習成績（" + e371.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "duocentvdc-clear",
        hay: "duocentvdc duocentile range 一百零二分位距 P0.98 P99.02 組內 清除 成績 練習 clear shift+ctrl+alt+f165"
      });
    }
    /* homepage-round373：課堂一百零三分位距比也搜得到（動作由第 373 輪 script 提供） */
    if (window.__homepage373QtrecentvdcState) {
      var e372 = window.__homepage373QtrecentvdcState();
      items.push({
        title: e372.open
          ? "關閉課堂一百零三分位距比（目前 " + e372.numberText + "）"
          : "開啟課堂一百零三分位距比（大圖依 x 分低半與高半，各算一百零三分位距散布（組內殘差排好後 P99.03 減 P0.97，只看中間一百零三分之一百零一），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e372.numberText + "，" + e372.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "trecentvdc-toggle",
        hay: "trecentvdc trecentile range 一百零三分位距 P0.97 P99.03 中間一百零三分之一百零一 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f166"
      });
      items.push({
        title: "清除一百零三分位距比練習成績（" + e372.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "trecentvdc-clear",
        hay: "trecentvdc trecentile range 一百零三分位距 P0.97 P99.03 組內 清除 成績 練習 clear shift+ctrl+alt+f166"
      });
    }
    /* homepage-round374：課堂一百零四分位距比也搜得到（動作由第 374 輪 script 提供） */
    if (window.__homepage374QquattuorcentvdcState) {
      var e373 = window.__homepage374QquattuorcentvdcState();
      items.push({
        title: e373.open
          ? "關閉課堂一百零四分位距比（目前 " + e373.numberText + "）"
          : "開啟課堂一百零四分位距比（大圖依 x 分低半與高半，各算一百零四分位距散布（組內殘差排好後 P99.04 減 P0.96，只看中間一百零四分之一百零二），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e373.numberText + "，" + e373.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "quattuorcentvdc-toggle",
        hay: "quattuorcentvdc quattuorcentile range 一百零四分位距 P0.96 P99.04 中間一百零四分之一百零二 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f167"
      });
      items.push({
        title: "清除一百零四分位距比練習成績（" + e373.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "quattuorcentvdc-clear",
        hay: "quattuorcentvdc quattuorcentile range 一百零四分位距 P0.96 P99.04 組內 清除 成績 練習 clear shift+ctrl+alt+f167"
      });
    }
    /* homepage-round375：課堂一百零五分位距比也搜得到（動作由第 375 輪 script 提供） */
    if (window.__homepage375QquincentvdcState) {
      var e374 = window.__homepage375QquincentvdcState();
      items.push({
        title: e374.open
          ? "關閉課堂一百零五分位距比（目前 " + e374.numberText + "）"
          : "開啟課堂一百零五分位距比（大圖依 x 分低半與高半，各算一百零五分位距散布（組內殘差排好後 P99.05 減 P0.95，只看中間一百零五分之一百零三），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e374.numberText + "，" + e374.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "quincentvdc-toggle",
        hay: "quincentvdc quincentile range 一百零五分位距 P0.95 P99.05 中間一百零五分之一百零三 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f168"
      });
      items.push({
        title: "清除一百零五分位距比練習成績（" + e374.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "quincentvdc-clear",
        hay: "quincentvdc quincentile range 一百零五分位距 P0.95 P99.05 組內 清除 成績 練習 clear shift+ctrl+alt+f168"
      });
    }
    /* homepage-round376：課堂一百零六分位距比也搜得到（動作由第 376 輪 script 提供） */
    if (window.__homepage376QsexcentvdcState) {
      var e375 = window.__homepage376QsexcentvdcState();
      items.push({
        title: e375.open
          ? "關閉課堂一百零六分位距比（目前 " + e375.numberText + "）"
          : "開啟課堂一百零六分位距比（大圖依 x 分低半與高半，各算一百零六分位距散布（組內殘差排好後 P99.06 減 P0.94，只看中間一百零六分之一百零四），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e375.numberText + "，" + e375.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "sexcentvdc-toggle",
        hay: "sexcentvdc sexcentile range 一百零六分位距 P0.94 P99.06 中間一百零六分之一百零四 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f169"
      });
      items.push({
        title: "清除一百零六分位距比練習成績（" + e375.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "sexcentvdc-clear",
        hay: "sexcentvdc sexcentile range 一百零六分位距 P0.94 P99.06 組內 清除 成績 練習 clear shift+ctrl+alt+f169"
      });
    }
    /* homepage-round377：課堂一百零七分位距比也搜得到（動作由第 376 輪 script 提供） */
    if (window.__homepage377QseptcentvdcState) {
      var e376 = window.__homepage377QseptcentvdcState();
      items.push({
        title: e376.open
          ? "關閉課堂一百零七分位距比（目前 " + e376.numberText + "）"
          : "開啟課堂一百零七分位距比（大圖依 x 分低半與高半，各算一百零七分位距散布（組內殘差排好後 P99.07 減 P0.93，只看中間一百零七分之一百零五），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e376.numberText + "，" + e376.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "septcentvdc-toggle",
        hay: "septcentvdc septcentile range 一百零七分位距 P0.93 P99.07 中間一百零七分之一百零五 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f170"
      });
      items.push({
        title: "清除一百零七分位距比練習成績（" + e376.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "septcentvdc-clear",
        hay: "septcentvdc septcentile range 一百零七分位距 P0.93 P99.07 組內 清除 成績 練習 clear shift+ctrl+alt+f170"
      });
    }
    /* homepage-round378：課堂一百零八分位距比也搜得到（動作由第 377 輪 script 提供） */
    if (window.__homepage378QoctcentvdcState) {
      var e377 = window.__homepage378QoctcentvdcState();
      items.push({
        title: e377.open
          ? "關閉課堂一百零八分位距比（目前 " + e377.numberText + "）"
          : "開啟課堂一百零八分位距比（大圖依 x 分低半與高半，各算一百零八分位距散布（組內殘差排好後 P99.08 減 P0.92，只看中間一百零八分之一百零六），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e377.numberText + "，" + e377.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "octcentvdc-toggle",
        hay: "octcentvdc octcentile range 一百零八分位距 P0.92 P99.08 中間一百零八分之一百零六 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f171"
      });
      items.push({
        title: "清除一百零八分位距比練習成績（" + e377.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "octcentvdc-clear",
        hay: "octcentvdc octcentile range 一百零八分位距 P0.92 P99.08 組內 清除 成績 練習 clear shift+ctrl+alt+f171"
      });
    }
    /* homepage-round379：課堂一百零九分位距比也搜得到（動作由第 378 輪 script 提供） */
    if (window.__homepage379QnovemcentvdcState) {
      var e378 = window.__homepage379QnovemcentvdcState();
      items.push({
        title: e378.open
          ? "關閉課堂一百零九分位距比（目前 " + e378.numberText + "）"
          : "開啟課堂一百零九分位距比（大圖依 x 分低半與高半，各算一百零九分位距散布（組內殘差排好後 P99.09 減 P0.91，只看中間一百零九分之一百零七），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e378.numberText + "，" + e378.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "novemcentvdc-toggle",
        hay: "novemcentvdc novemcentile range 一百零九分位距 P0.91 P99.09 中間一百零九分之一百零七 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f172"
      });
      items.push({
        title: "清除一百零九分位距比練習成績（" + e378.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "novemcentvdc-clear",
        hay: "novemcentvdc novemcentile range 一百零九分位距 P0.91 P99.09 組內 清除 成績 練習 clear shift+ctrl+alt+f172"
      });
    }
    /* homepage-round380：課堂一百一十分位距比也搜得到（動作由第 379 輪 script 提供） */
    if (window.__homepage380QdecacentvdcState) {
      var e379 = window.__homepage380QdecacentvdcState();
      items.push({
        title: e379.open
          ? "關閉課堂一百一十分位距比（目前 " + e379.numberText + "）"
          : "開啟課堂一百一十分位距比（大圖依 x 分低半與高半，各算一百一十分位距散布（組內殘差排好後 P99.09 減 P0.91，只看中間一百一十分之一百零八），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e379.numberText + "，" + e379.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "decacentvdc-toggle",
        hay: "decacentvdc decacentile range 一百一十分位距 P0.91 P99.09 中間一百一十分之一百零八 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f173"
      });
      items.push({
        title: "清除一百一十分位距比練習成績（" + e379.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "decacentvdc-clear",
        hay: "decacentvdc decacentile range 一百一十分位距 P0.91 P99.09 組內 清除 成績 練習 clear shift+ctrl+alt+f173"
      });
    }
    /* homepage-round381：課堂一百一十一分位距比也搜得到（動作由第 380 輪 script 提供） */
    if (window.__homepage381QundecacentvdcState) {
      var e381 = window.__homepage381QundecacentvdcState();
      items.push({
        title: e381.open
          ? "關閉課堂一百一十一分位距比（目前 " + e381.numberText + "）"
          : "開啟課堂一百一十一分位距比（大圖依 x 分低半與高半，各算一百一十一分位距散布（組內殘差排好後 P99.10 減 P0.90，只看中間一百一十一分之一百零九），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e381.numberText + "，" + e381.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "undecacentvdc-toggle",
        hay: "undecacentvdc undecacentile range 一百一十一分位距 P0.90 P99.10 中間一百一十一分之一百零九 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f174"
      });
      items.push({
        title: "清除一百一十一分位距比練習成績（" + e381.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "undecacentvdc-clear",
        hay: "undecacentvdc undecacentile range 一百一十一分位距 P0.90 P99.10 組內 清除 成績 練習 clear shift+ctrl+alt+f174"
      });
    }
    /* homepage-round382：課堂一百一十二分位距比也搜得到（動作由第 382 輪 script 提供） */
    if (window.__homepage382QduodecentvdcState) {
      var e382 = window.__homepage382QduodecentvdcState();
      items.push({
        title: e382.open
          ? "關閉課堂一百一十二分位距比（目前 " + e382.numberText + "）"
          : "開啟課堂一百一十二分位距比（大圖依 x 分低半與高半，各算一百一十二分位距散布（組內殘差排好後 P99.11 減 P0.89，只看中間一百一十二分之一百一十），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e382.numberText + "，" + e382.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "duodecentvdc-toggle",
        hay: "duodecentvdc duodecentile range 一百一十二分位距 P0.89 P99.11 中間一百一十二分之一百一十 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f175"
      });
      items.push({
        title: "清除一百一十二分位距比練習成績（" + e382.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "duodecentvdc-clear",
        hay: "duodecentvdc duodecentile range 一百一十二分位距 P0.89 P99.11 組內 清除 成績 練習 clear shift+ctrl+alt+f175"
      });
    }
    /* homepage-round383：課堂一百一十三分位距比也搜得到（動作由第 382 輪 script 提供） */
    if (window.__homepage383QtredecentvdcState) {
      var e383 = window.__homepage383QtredecentvdcState();
      items.push({
        title: e383.open
          ? "關閉課堂一百一十三分位距比（目前 " + e383.numberText + "）"
          : "開啟課堂一百一十三分位距比（大圖依 x 分低半與高半，各算一百一十三分位距散布（組內殘差排好後 P99.12 減 P0.88，只看中間一百一十三分之一百一十二），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e383.numberText + "，" + e383.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "tredecentvdc-toggle",
        hay: "tredecentvdc tredecentile range 一百一十三分位距 P0.88 P99.12 中間一百一十三分之一百一十二 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f176"
      });
      items.push({
        title: "清除一百一十三分位距比練習成績（" + e383.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "tredecentvdc-clear",
        hay: "tredecentvdc tredecentile range 一百一十三分位距 P0.88 P99.12 組內 清除 成績 練習 clear shift+ctrl+alt+f176"
      });
    }
    /* homepage-round384：課堂一百一十四分位距比也搜得到（動作由第 383 輪 script 提供） */
    if (window.__homepage384QquattuordecentvdcState) {
      var e384 = window.__homepage384QquattuordecentvdcState();
      items.push({
        title: e384.open
          ? "關閉課堂一百一十四分位距比（目前 " + e384.numberText + "）"
          : "開啟課堂一百一十四分位距比（大圖依 x 分低半與高半，各算一百一十四分位距散布（組內殘差排好後 P99.12 減 P0.88，只看中間一百一十四分之一百一十二），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e384.numberText + "，" + e384.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "quattuordecentvdc-toggle",
        hay: "quattuordecentvdc quattuordecentile range 一百一十四分位距 P0.88 P99.12 中間一百一十四分之一百一十二 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f177"
      });
      items.push({
        title: "清除一百一十四分位距比練習成績（" + e384.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "quattuordecentvdc-clear",
        hay: "quattuordecentvdc quattuordecentile range 一百一十四分位距 P0.88 P99.12 組內 清除 成績 練習 clear shift+ctrl+alt+f177"
      });
    }
    /* homepage-round385：課堂一百一十五分位距比也搜得到（動作由第 385 輪 script 提供） */
    if (window.__homepage385QquindecentvdcState) {
      var e385 = window.__homepage385QquindecentvdcState();
      items.push({
        title: e385.open
          ? "關閉課堂一百一十五分位距比（目前 " + e385.numberText + "）"
          : "開啟課堂一百一十五分位距比（大圖依 x 分低半與高半，各算一百一十五分位距散布（組內殘差排好後 P99.13 減 P0.87，只看中間一百一十五分之一百一十三），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e385.numberText + "，" + e385.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "quindecentvdc-toggle",
        hay: "quindecentvdc quindecentile range 一百一十五分位距 P0.87 P99.13 中間一百一十五分之一百一十三 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f179"
      });
      items.push({
        title: "清除一百一十五分位距比練習成績（" + e385.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "quindecentvdc-clear",
        hay: "quindecentvdc quindecentile range 一百一十五分位距 P0.87 P99.13 組內 清除 成績 練習 clear shift+ctrl+alt+f179"
      });
    }
    /* homepage-round386：課堂一百一十六分位距比也搜得到（動作由第 386 輪 script 提供） */
    if (window.__homepage386QsedecentvdcState) {
      var e386 = window.__homepage386QsedecentvdcState();
      items.push({
        title: e386.open
          ? "關閉課堂一百一十六分位距比（目前 " + e386.numberText + "）"
          : "開啟課堂一百一十六分位距比（大圖依 x 分低半與高半，各算一百一十六分位距散布（組內殘差排好後 P99.14 減 P0.86，只看中間一百一十六分之一百一十四），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e386.numberText + "，" + e386.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "sedecentvdc-toggle",
        hay: "sedecentvdc sedecentile range 一百一十六分位距 P0.86 P99.14 中間一百一十六分之一百一十四 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f179"
      });
      items.push({
        title: "清除一百一十六分位距比練習成績（" + e386.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "sedecentvdc-clear",
        hay: "sedecentvdc sedecentile range 一百一十六分位距 P0.86 P99.14 組內 清除 成績 練習 clear shift+ctrl+alt+f179"
      });
    }
      });
    }
    /* homepage-round387：課堂一百一十七分位距比也搜得到（動作由第 387 輪 script 提供） */
    if (window.__homepage387QseptendecentvdcState) {
      var e387 = window.__homepage387QseptendecentvdcState();
      items.push({
        title: e387.open
          ? "關閉課堂一百一十七分位距比（目前 " + e387.numberText + "）"
          : "開啟課堂一百一十七分位距比（大圖依 x 分低半與高半，各算一百一十七分位距散布（組內殘差排好後 P99.15 減 P0.85，只看中間一百一十七分之一百一十五），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e387.numberText + "，" + e387.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "septendecentvdc-toggle",
        hay: "septendecentvdc septendecentile range 一百一十七分位距 P0.85 P99.15 中間一百一十七分之一百一十五 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f180"
      });
      items.push({
        title: "清除一百一十七分位距比練習成績（" + e387.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "septendecentvdc-clear",
        hay: "septendecentvdc septendecentile range 一百一十七分位距 P0.85 P99.15 組內 清除 成績 練習 clear shift+ctrl+alt+f180"
      });
    }
    /* homepage-round388：課堂一百一十八分位距比也搜得到（動作由第 388 輪 script 提供） */
    if (window.__homepage388QoctodecentvdcState) {
      var e388 = window.__homepage388QoctodecentvdcState();
      items.push({
        title: e388.open
          ? "關閉課堂一百一十八分位距比（目前 " + e388.numberText + "）"
          : "開啟課堂一百一十八分位距比（大圖依 x 分低半與高半，各算一百一十八分位距散布（組內殘差排好後 P99.15 減 P0.85，只看中間一百一十八分之一百一十六），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e388.numberText + "，" + e388.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "octodecentvdc-toggle",
        hay: "octodecentvdc octodecentile range 一百一十八分位距 P0.85 P99.15 中間一百一十八分之一百一十六 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f181"
      });
      items.push({
        title: "清除一百一十八分位距比練習成績（" + e388.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "octodecentvdc-clear",
        hay: "octodecentvdc octodecentile range 一百一十八分位距 P0.85 P99.15 組內 清除 成績 練習 clear shift+ctrl+alt+f181"
      });
    }
    /* homepage-round390：課堂一百二十分位距比也搜得到（動作由第 390 輪 script 提供） */
    if (window.__homepage390QviginticentvdcState) {
      var e390 = window.__homepage390QviginticentvdcState();
      items.push({
        title: e390.open
          ? "關閉課堂一百二十分位距比（目前 " + e390.numberText + "）"
          : "開啟課堂一百二十分位距比（大圖依 x 分低半與高半，各算一百二十分位距散布（組內殘差排好後 P99.17 減 P0.83，只看中間一百二十分之一百一十八），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e390.numberText + "，" + e390.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "viginticentvdc-toggle",
        hay: "viginticentvdc viginticentile range 一百二十分位距 P0.83 P99.17 中間一百二十分之一百一十八 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f183"
      });
      items.push({
        title: "清除一百二十分位距比練習成績（" + e390.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "viginticentvdc-clear",
        hay: "viginticentvdc viginticentile range 一百二十分位距 P0.83 P99.17 組內 清除 成績 練習 clear shift+ctrl+alt+f183"
      });
    }
    /* homepage-round391：課堂一百二十一分位距比也搜得到（動作由第 391 輪 script 提供） */
    if (window.__homepage391QunviginticentvdcState) {
      var e391 = window.__homepage391QunviginticentvdcState();
      items.push({
        title: e391.open
          ? "關閉課堂一百二十一分位距比（目前 " + e391.numberText + "）"
          : "開啟課堂一百二十一分位距比（大圖依 x 分低半與高半，各算一百二十一分位距散布（組內殘差排好後 P99.17 減 P0.83，只看中間一百二十一分之一百一十九），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e391.numberText + "，" + e391.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "unviginticentvdc-toggle",
        hay: "unviginticentvdc unviginticentile range 一百二十一分位距 P0.83 P99.17 中間一百二十一分之一百一十九 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f184"
      });
      items.push({
        title: "清除一百二十一分位距比練習成績（" + e391.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "unviginticentvdc-clear",
        hay: "unviginticentvdc unviginticentile range 一百二十一分位距 P0.83 P99.17 組內 清除 成績 練習 clear shift+ctrl+alt+f184"
      });
    }
    /* homepage-round392：課堂一百二十二分位距比也搜得到（動作由第 392 輪 script 提供） */
    if (window.__homepage392QduoviginticentvdcState) {
      var e392 = window.__homepage392QduoviginticentvdcState();
      items.push({
        title: e392.open
          ? "關閉課堂一百二十二分位距比（目前 " + e392.numberText + "）"
          : "開啟課堂一百二十二分位距比（大圖依 x 分低半與高半，各算一百二十二分位距散布（組內殘差排好後 P99.18 減 P0.82，只看中間一百二十二分之一百二十），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e392.numberText + "，" + e392.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "duoviginticentvdc-toggle",
        hay: "duoviginticentvdc duoviginticentile range 一百二十二分位距 P0.82 P99.18 中間一百二十二分之一百二十 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f185"
      });
      items.push({
        title: "清除一百二十二分位距比練習成績（" + e392.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "duoviginticentvdc-clear",
        hay: "duoviginticentvdc duoviginticentile range 一百二十二分位距 P0.82 P99.18 組內 清除 成績 練習 clear shift+ctrl+alt+f185"
      });
    }
    /* homepage-round393：課堂一百二十三分位距比也搜得到（動作由第 393 輪 script 提供） */
    if (window.__homepage393QtreviginticentvdcState) {
      var e393 = window.__homepage393QtreviginticentvdcState();
      items.push({
        title: e393.open
          ? "關閉課堂一百二十三分位距比（目前 " + e393.numberText + "）"
          : "開啟課堂一百二十三分位距比（大圖依 x 分低半與高半，各算一百二十三分位距散布（組內殘差排好後 P99.19 減 P0.81，只看中間一百二十三分之一百二十一），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e393.numberText + "，" + e393.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "treviginticentvdc-toggle",
        hay: "treviginticentvdc treviginticentile range 一百二十三分位距 P0.81 P99.19 中間一百二十三分之一百二十一 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f186"
      });
      items.push({
        title: "清除一百二十三分位距比練習成績（" + e393.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "treviginticentvdc-clear",
        hay: "treviginticentvdc treviginticentile range 一百二十三分位距 P0.81 P99.19 組內 清除 成績 練習 clear shift+ctrl+alt+f186"
      });
    }
    /* homepage-round394：課堂一百二十四分位距比也搜得到（動作由第 394 輪 script 提供） */
    if (window.__homepage394QquattuorviginticentvdcState) {
      var e394 = window.__homepage394QquattuorviginticentvdcState();
      items.push({
        title: e394.open
          ? "關閉課堂一百二十四分位距比（目前 " + e394.numberText + "）"
          : "開啟課堂一百二十四分位距比（大圖依 x 分低半與高半，各算一百二十四分位距散布（組內殘差排好後 P99.19 減 P0.81，只看中間一百二十四分之一百二十二），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e394.numberText + "，" + e394.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "quattuorviginticentvdc-toggle",
        hay: "quattuorviginticentvdc quattuorviginticentile range 一百二十四分位距 P0.81 P99.19 中間一百二十四分之一百二十二 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f187"
      });
      items.push({
        title: "清除一百二十四分位距比練習成績（" + e394.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "quattuorviginticentvdc-clear",
        hay: "quattuorviginticentvdc quattuorviginticentile range 一百二十四分位距 P0.81 P99.19 組內 清除 成績 練習 clear shift+ctrl+alt+f187"
      });
    }
    /* homepage-round395：課堂一百二十五分位距比也搜得到（動作由第 395 輪 script 提供） */
    if (window.__homepage395QquinviginticentvdcState) {
      var e395 = window.__homepage395QquinviginticentvdcState();
      items.push({
        title: e395.open
          ? "關閉課堂一百二十五分位距比（目前 " + e395.numberText + "）"
          : "開啟課堂一百二十五分位距比（大圖依 x 分低半與高半，各算一百二十五分位距散布（組內殘差排好後 P99.20 減 P0.80，只看中間一百二十五分之一百二十三），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e395.numberText + "，" + e395.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "quinviginticentvdc-toggle",
        hay: "quinviginticentvdc quinviginticentile range 一百二十五分位距 P0.80 P99.20 中間一百二十五分之一百二十三 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f188"
      });
      items.push({
        title: "清除一百二十五分位距比練習成績（" + e395.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "quinviginticentvdc-clear",
        hay: "quinviginticentvdc quinviginticentile range 一百二十五分位距 P0.80 P99.20 組內 清除 成績 練習 clear shift+ctrl+alt+f188"
      });
    }
    /* homepage-round396：課堂一百二十六分位距比也搜得到（動作由第 396 輪 script 提供） */
    if (window.__homepage396QsexviginticentvdcState) {
      var e396 = window.__homepage396QsexviginticentvdcState();
      items.push({
        title: e396.open
          ? "關閉課堂一百二十六分位距比（目前 " + e396.numberText + "）"
          : "開啟課堂一百二十六分位距比（大圖依 x 分低半與高半，各算一百二十六分位距散布（組內殘差排好後 P99.21 減 P0.79，只看中間一百二十六分之一百二十四），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e396.numberText + "，" + e396.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "sexviginticentvdc-toggle",
        hay: "sexviginticentvdc sexviginticentile range 一百二十六分位距 P0.79 P99.21 中間一百二十六分之一百二十四 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f188"
      });
      items.push({
        title: "清除一百二十六分位距比練習成績（" + e396.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "sexviginticentvdc-clear",
        hay: "sexviginticentvdc sexviginticentile range 一百二十六分位距 P0.79 P99.21 組內 清除 成績 練習 clear shift+ctrl+alt+f188"
      });
    }
    /* homepage-round397：課堂一百二十七分位距比也搜得到（動作由第 397 輪 script 提供） */
    if (window.__homepage397QseptenviginticentvdcState) {
      var e397 = window.__homepage397QseptenviginticentvdcState();
      items.push({
        title: e397.open
          ? "關閉課堂一百二十七分位距比（目前 " + e397.numberText + "）"
          : "開啟課堂一百二十七分位距比（大圖依 x 分低半與高半，各算一百二十七分位距散布（組內殘差排好後 P99.21 減 P0.79，只看中間一百二十七分之一百二十五），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e397.numberText + "，" + e397.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "septenviginticentvdc-toggle",
        hay: "septenviginticentvdc septenviginticentile range 一百二十七分位距 P0.79 P99.21 中間一百二十七分之一百二十五 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f190"
      });
      items.push({
        title: "清除一百二十七分位距比練習成績（" + e397.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "septenviginticentvdc-clear",
        hay: "septenviginticentvdc septenviginticentile range 一百二十七分位距 P0.79 P99.21 組內 清除 成績 練習 clear shift+ctrl+alt+f190"
      });
    }
    /* homepage-round399：課堂一百二十九分位距比也搜得到（動作由第 399 輪 script 提供） */
    if (window.__homepage399QnovemviginticentvdcState) {
      var e399 = window.__homepage399QnovemviginticentvdcState();
      items.push({
        title: e399.open
          ? "關閉課堂一百二十九分位距比（目前 " + e399.numberText + "）"
          : "開啟課堂一百二十九分位距比（大圖依 x 分低半與高半，各算一百二十九分位距散布（組內殘差排好後 P99.22 減 P0.78，只看中間一百二十九分之一百二十七），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e399.numberText + "，" + e399.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "novemviginticentvdc-toggle",
        hay: "novemviginticentvdc novemviginticentile range 一百二十九分位距 P0.78 P99.22 中間一百二十九分之一百二十七 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f192"
      });
      items.push({
        title: "清除一百二十九分位距比練習成績（" + e399.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "novemviginticentvdc-clear",
        hay: "novemviginticentvdc novemviginticentile range 一百二十九分位距 P0.78 P99.22 組內 清除 成績 練習 clear shift+ctrl+alt+f192"
      });
    }
    /* homepage-round409：課堂一百三十九分位距比也搜得到（動作由第 408 輪 script 提供） */
    if (window.__homepage409QnovemtriginticentvdcState) {
      var e409 = window.__homepage409QnovemtriginticentvdcState();
      items.push({
        title: e409.open
          ? "關閉課堂一百三十九分位距比（目前 " + e409.numberText + "）"
          : "開啟課堂一百三十九分位距比（大圖依 x 分低半與高半，各算一百三十九分位距散布（組內殘差排好後 P99.28 減 P0.72，只看中間一百三十九分之一百三十七），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e409.numberText + "，" + e409.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "novemtriginticentvdc-toggle",
        hay: "novemtriginticentvdc novemtriginticentile range 一百三十九分位距 P0.72 P99.28 中間一百三十九分之一百三十七 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f202"
      });
      items.push({
        title: "清除一百三十九分位距比練習成績（" + e409.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "novemtriginticentvdc-clear",
        hay: "novemtriginticentvdc novemtriginticentile range 一百三十九分位距 P0.72 P99.28 組內 清除 成績 練習 clear shift+ctrl+alt+f202"
      });
    }
    /* homepage-round410：課堂一百四十分位距比也搜得到（動作由第 409 輪 script 提供） */
    if (window.__homepage410QquadraginticentvdcState) {
      var e410 = window.__homepage410QquadraginticentvdcState();
      items.push({
        title: e410.open
          ? "關閉課堂一百四十分位距比（目前 " + e410.numberText + "）"
          : "開啟課堂一百四十分位距比（大圖依 x 分低半與高半，各算一百四十分位距散布（組內殘差排好後 P99.29 減 P0.71，只看中間一百四十分之一百三十八），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e410.numberText + "，" + e410.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "quadraginticentvdc-toggle",
        hay: "quadraginticentvdc quadraginticentile range 一百四十分位距 P0.71 P99.29 中間一百四十分之一百三十八 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f203"
      });
      items.push({
        title: "清除一百四十分位距比練習成績（" + e410.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "quadraginticentvdc-clear",
        hay: "quadraginticentvdc quadraginticentile range 一百四十分位距 P0.71 P99.29 組內 清除 成績 練習 clear shift+ctrl+alt+f203"
      });
    }
    /* homepage-round411：課堂一百四十一分位距比也搜得到（動作由第 410 輪 script 提供） */
    if (window.__homepage411QununquadraginticentvdcState) {
      var e411 = window.__homepage411QununquadraginticentvdcState();
      items.push({
        title: e411.open
          ? "關閉課堂一百四十一分位距比（目前 " + e411.numberText + "）"
          : "開啟課堂一百四十一分位距比（大圖依 x 分低半與高半，各算一百四十一分位距散布（組內殘差排好後 P99.29 減 P0.71，只看中間一百四十一分之一百三十九），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e411.numberText + "，" + e411.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "unquadraginticentvdc-toggle",
        hay: "unquadraginticentvdc unquadraginticentile range 一百四十一分位距 P0.71 P99.29 中間一百四十一分之一百三十九 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f204"
      });
      items.push({
        title: "清除一百四十一分位距比練習成績（" + e411.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "unquadraginticentvdc-clear",
        hay: "unquadraginticentvdc unquadraginticentile range 一百四十一分位距 P0.71 P99.29 組內 清除 成績 練習 clear shift+ctrl+alt+f204"
      });
    }
    /* homepage-round412：課堂一百四十二分位距比也搜得到（動作由第 411 輪 script 提供） */
    if (window.__homepage412QduoquadraginticentvdcState) {
      var e412 = window.__homepage412QduoquadraginticentvdcState();
      items.push({
        title: e412.open
          ? "關閉課堂一百四十二分位距比（目前 " + e412.numberText + "）"
          : "開啟課堂一百四十二分位距比（大圖依 x 分低半與高半，各算一百四十二分位距散布（組內殘差排好後 P99.30 減 P0.70，只看中間一百四十二分之一百四十），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e412.numberText + "，" + e412.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "duoquadraginticentvdc-toggle",
        hay: "duoquadraginticentvdc duoquadraginticentile range 一百四十二分位距 P0.70 P99.30 中間一百四十二分之一百四十 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f205"
      });
      items.push({
        title: "清除一百四十二分位距比練習成績（" + e412.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "duoquadraginticentvdc-clear",
        hay: "duoquadraginticentvdc duoquadraginticentile range 一百四十二分位距 P0.70 P99.30 組內 清除 成績 練習 clear shift+ctrl+alt+f205"
      });
    }
    /* homepage-round413：課堂一百四十三分位距比也搜得到（動作由第 412 輪 script 提供） */
    if (window.__homepage413QtriquadraginticentvdcState) {
      var e413 = window.__homepage413QtriquadraginticentvdcState();
      items.push({
        title: e413.open
          ? "關閉課堂一百四十三分位距比（目前 " + e413.numberText + "）"
          : "開啟課堂一百四十三分位距比（大圖依 x 分低半與高半，各算一百四十三分位距散布（組內殘差排好後 P99.30 減 P0.70，只看中間一百四十三分之一百四十一），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e413.numberText + "，" + e413.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "triquadraginticentvdc-toggle",
        hay: "triquadraginticentvdc triquadraginticentile range 一百四十三分位距 P0.70 P99.30 中間一百四十三分之一百四十一 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f206"
      });
      items.push({
        title: "清除一百四十三分位距比練習成績（" + e413.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "triquadraginticentvdc-clear",
        hay: "triquadraginticentvdc triquadraginticentile range 一百四十三分位距 P0.70 P99.30 組內 清除 成績 練習 clear shift+ctrl+alt+f206"
      });
    }
    /* homepage-round414：課堂一百四十四分位距比也搜得到（動作由第 413 輪 script 提供） */
    if (window.__homepage414QquadriquadraginticentvdcState) {
      var e414 = window.__homepage414QquadriquadraginticentvdcState();
      items.push({
        title: e414.open
          ? "關閉課堂一百四十四分位距比（目前 " + e414.numberText + "）"
          : "開啟課堂一百四十四分位距比（大圖依 x 分低半與高半，各算一百四十四分位距散布（組內殘差排好後 P99.31 減 P0.69，只看中間一百四十四分之一百四十二），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e414.numberText + "，" + e414.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "quadriquadraginticentvdc-toggle",
        hay: "quadriquadraginticentvdc quadriquadraginticentile range 一百四十四分位距 P0.69 P99.31 中間一百四十四分之一百四十二 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f207"
      });
      items.push({
        title: "清除一百四十四分位距比練習成績（" + e414.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "quadriquadraginticentvdc-clear",
        hay: "quadriquadraginticentvdc quadriquadraginticentile range 一百四十四分位距 P0.69 P99.31 組內 清除 成績 練習 clear shift+ctrl+alt+f207"
      });
    }
    /* homepage-round415：課堂一百四十五分位距比也搜得到（動作由第 414 輪 script 提供） */
    if (window.__homepage415QquinquequadraginticentvdcState) {
      var e415 = window.__homepage415QquinquequadraginticentvdcState();
      items.push({
        title: e415.open
          ? "關閉課堂一百四十五分位距比（目前 " + e415.numberText + "）"
          : "開啟課堂一百四十五分位距比（大圖依 x 分低半與高半，各算一百四十五分位距散布（組內殘差排好後 P99.31 減 P0.69，只看中間一百四十五分之一百四十三），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e415.numberText + "，" + e415.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "quinquequadraginticentvdc-toggle",
        hay: "quinquequadraginticentvdc quinquequadraginticentile range 一百四十五分位距 P0.69 P99.31 中間一百四十五分之一百四十三 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f208"
      });
      items.push({
        title: "清除一百四十五分位距比練習成績（" + e415.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "quinquequadraginticentvdc-clear",
        hay: "quinquequadraginticentvdc quinquequadraginticentile range 一百四十五分位距 P0.69 P99.31 組內 清除 成績 練習 clear shift+ctrl+alt+f208"
      });
    }
    /* homepage-round416：課堂一百四十六分位距比也搜得到（動作由第 415 輪 script 提供） */
    if (window.__homepage416QsexquadraginticentvdcState) {
      var e416 = window.__homepage416QsexquadraginticentvdcState();
      items.push({
        title: e416.open
          ? "關閉課堂一百四十六分位距比（目前 " + e416.numberText + "）"
          : "開啟課堂一百四十六分位距比（大圖依 x 分低半與高半，各算一百四十六分位距散布（組內殘差排好後 P99.32 減 P0.68，只看中間一百四十六分之一百四十四），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e416.numberText + "，" + e416.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "sexquadraginticentvdc-toggle",
        hay: "sexquadraginticentvdc sexquadraginticentile range 一百四十六分位距 P0.68 P99.32 中間一百四十六分之一百四十四 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f209"
      });
      items.push({
        title: "清除一百四十六分位距比練習成績（" + e416.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "sexquadraginticentvdc-clear",
        hay: "sexquadraginticentvdc sexquadraginticentile range 一百四十六分位距 P0.68 P99.32 組內 清除 成績 練習 clear shift+ctrl+alt+f209"
      });
    }
    /* homepage-round417：課堂一百四十七分位距比也搜得到（動作由第 416 輪 script 提供） */
    if (window.__homepage417QseptquadraginticentvdcState) {
      var e417 = window.__homepage417QseptquadraginticentvdcState();
      items.push({
        title: e417.open
          ? "關閉課堂一百四十七分位距比（目前 " + e417.numberText + "）"
          : "開啟課堂一百四十七分位距比（大圖依 x 分低半與高半，各算一百四十七分位距散布（組內殘差排好後 P99.32 減 P0.68，只看中間一百四十七分之一百四十五），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e417.numberText + "，" + e417.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "septquadraginticentvdc-toggle",
        hay: "septquadraginticentvdc septquadraginticentile range 一百四十七分位距 P0.68 P99.32 中間一百四十七分之一百四十五 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f210"
      });
      items.push({
        title: "清除一百四十七分位距比練習成績（" + e417.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "septquadraginticentvdc-clear",
        hay: "septquadraginticentvdc septquadraginticentile range 一百四十七分位距 P0.68 P99.32 組內 清除 成績 練習 clear shift+ctrl+alt+f210"
      });
    }
    /* homepage-round418：課堂一百四十八分位距比也搜得到（動作由第 417 輪 script 提供） */
    if (window.__homepage418QoctoquadraginticentvdcState) {
      var e418 = window.__homepage418QoctoquadraginticentvdcState();
      items.push({
        title: e418.open
          ? "關閉課堂一百四十八分位距比（目前 " + e418.numberText + "）"
          : "開啟課堂一百四十八分位距比（大圖依 x 分低半與高半，各算一百四十八分位距散布（組內殘差排好後 P99.32 減 P0.68，只看中間一百四十八分之一百四十六），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e418.numberText + "，" + e418.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "octoquadraginticentvdc-toggle",
        hay: "octoquadraginticentvdc octoquadraginticentile range 一百四十八分位距 P0.68 P99.32 中間一百四十八分之一百四十六 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f211"
      });
      items.push({
        title: "清除一百四十八分位距比練習成績（" + e418.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "octoquadraginticentvdc-clear",
        hay: "octoquadraginticentvdc octoquadraginticentile range 一百四十八分位距 P0.68 P99.32 組內 清除 成績 練習 clear shift+ctrl+alt+f211"
      });
    }
    /* homepage-round419：課堂一百四十九分位距比也搜得到（動作由第 418 輪 script 提供） */
    if (window.__homepage419QnovemquadraginticentvdcState) {
      var e419 = window.__homepage419QnovemquadraginticentvdcState();
      items.push({
        title: e419.open
          ? "關閉課堂一百四十九分位距比（目前 " + e419.numberText + "）"
          : "開啟課堂一百四十九分位距比（大圖依 x 分低半與高半，各算一百四十九分位距散布（組內殘差排好後 P99.33 減 P0.67，只看中間一百四十九分之一百四十七），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e419.numberText + "，" + e419.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "novemquadraginticentvdc-toggle",
        hay: "novemquadraginticentvdc novemquadraginticentile range 一百四十九分位距 P0.67 P99.33 中間一百四十九分之一百四十七 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f212"
      });
      items.push({
        title: "清除一百四十九分位距比練習成績（" + e419.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "novemquadraginticentvdc-clear",
        hay: "novemquadraginticentvdc novemquadraginticentile range 一百四十九分位距 P0.67 P99.33 組內 清除 成績 練習 clear shift+ctrl+alt+f212"
      });
    }
    /* homepage-round420：課堂一百五十分位距比也搜得到（動作由第 419 輪 script 提供） */
    if (window.__homepage420QquinquaginticentvdcState) {
      var e420 = window.__homepage420QquinquaginticentvdcState();
      items.push({
        title: e420.open
          ? "關閉課堂一百五十分位距比（目前 " + e420.numberText + "）"
          : "開啟課堂一百五十分位距比（大圖依 x 分低半與高半，各算一百五十分位距散布（組內殘差排好後 P99.33 減 P0.67，只看中間一百五十分之一百四十八），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e420.numberText + "，" + e420.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "quinquaginticentvdc-toggle",
        hay: "quinquaginticentvdc quinquaginticentile range 一百五十分位距 P0.67 P99.33 中間一百五十分之一百四十八 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f213"
      });
      items.push({
        title: "清除一百五十分位距比練習成績（" + e420.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "quinquaginticentvdc-clear",
        hay: "quinquaginticentvdc quinquaginticentile range 一百五十分位距 P0.67 P99.33 組內 清除 成績 練習 clear shift+ctrl+alt+f213"
      });
    }
    /* homepage-round421：課堂一百五十一分位距比也搜得到（動作由第 420 輪 script 提供） */
    if (window.__homepage421QununquinquaginticentvdcState) {
      var e421 = window.__homepage421QununquinquaginticentvdcState();
      items.push({
        title: e421.open
          ? "關閉課堂一百五十一分位距比（目前 " + e421.numberText + "）"
          : "開啟課堂一百五十一分位距比（大圖依 x 分低半與高半，各算一百五十一分位距散布（組內殘差排好後 P99.34 減 P0.66，只看中間一百五十一分之一百四十九），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e421.numberText + "，" + e421.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "unquinquaginticentvdc-toggle",
        hay: "unquinquaginticentvdc unquinquaginticentile range 一百五十一分位距 P0.66 P99.34 中間一百五十一分之一百四十九 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f214"
      });
      items.push({
        title: "清除一百五十一分位距比練習成績（" + e421.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "unquinquaginticentvdc-clear",
        hay: "unquinquaginticentvdc unquinquaginticentile range 一百五十一分位距 P0.66 P99.34 組內 清除 成績 練習 clear shift+ctrl+alt+f214"
      });
    }
    /* homepage-round422：課堂一百五十二分位距比也搜得到（動作由第 421 輪 script 提供） */
    if (window.__homepage422QduoquinquaginticentvdcState) {
      var e422 = window.__homepage422QduoquinquaginticentvdcState();
      items.push({
        title: e422.open
          ? "關閉課堂一百五十二分位距比（目前 " + e422.numberText + "）"
          : "開啟課堂一百五十二分位距比（大圖依 x 分低半與高半，各算一百五十二分位距散布（組內殘差排好後 P99.34 減 P0.66，只看中間一百五十二分之一百五十），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e422.numberText + "，" + e422.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "duoquinquaginticentvdc-toggle",
        hay: "duoquinquaginticentvdc duoquinquaginticentile range 一百五十二分位距 P0.66 P99.34 中間一百五十二分之一百五十 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f215"
      });
      items.push({
        title: "清除一百五十二分位距比練習成績（" + e422.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "duoquinquaginticentvdc-clear",
        hay: "duoquinquaginticentvdc duoquinquaginticentile range 一百五十二分位距 P0.66 P99.34 組內 清除 成績 練習 clear shift+ctrl+alt+f215"
      });
    }
    /* homepage-round446：課堂一百七十六分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage446QsexseptuaginticentvdcState) {
      var e446 = window.__homepage446QsexseptuaginticentvdcState();
      items.push({
        title: e446.open
          ? "關閉課堂一百七十六分位距比（目前 " + e446.numberText + "）"
          : "開啟課堂一百七十六分位距比（大圖依 x 分低半與高半，各算一百七十六分位距散布（組內殘差排好後 P99.432 減 P0.568，只看中間一百七十六分之一百七十四），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e446.numberText + "，" + e446.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "sexseptuaginticentvdc-toggle",
        hay: "sexseptuaginticentvdc sexseptuaginticentile range 一百七十六分位距 P0.568 P99.432 中間一百七十六分之一百七十四 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f239"
      });
      items.push({
        title: "清除一百七十六分位距比練習成績（" + e446.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "sexseptuaginticentvdc-clear",
        hay: "sexseptuaginticentvdc sexseptuaginticentile range 一百七十六分位距 P0.568 P99.432 組內 清除 成績 練習 clear shift+ctrl+alt+f239"
      });
    }
    /* homepage-round447：課堂一百七十七分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage447QsepteseptuaginticentvdcState) {
      var e447 = window.__homepage447QsepteseptuaginticentvdcState();
      items.push({
        title: e447.open
          ? "關閉課堂一百七十七分位距比（目前 " + e447.numberText + "）"
          : "開啟課堂一百七十七分位距比（大圖依 x 分低半與高半，各算一百七十七分位距散布（組內殘差排好後 P99.435 減 P0.565，只看中間一百七十七分之一百七十五），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e447.numberText + "，" + e447.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "septeseptuaginticentvdc-toggle",
        hay: "septeseptuaginticentvdc septeseptuaginticentile range 一百七十七分位距 P0.565 P99.435 中間一百七十七分之一百七十五 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f240"
      });
      items.push({
        title: "清除一百七十七分位距比練習成績（" + e447.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "septeseptuaginticentvdc-clear",
        hay: "septeseptuaginticentvdc septeseptuaginticentile range 一百七十七分位距 P0.565 P99.435 組內 清除 成績 練習 clear shift+ctrl+alt+f240"
      });
    }
    /* homepage-round448：課堂一百七十八分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage448QoctoseptuaginticentvdcState) {
      var e448 = window.__homepage448QoctoseptuaginticentvdcState();
      items.push({
        title: e448.open
          ? "關閉課堂一百七十八分位距比（目前 " + e448.numberText + "）"
          : "開啟課堂一百七十八分位距比（大圖依 x 分低半與高半，各算一百七十八分位距散布（組內殘差排好後 P99.438 減 P0.562，只看中間一百七十八分之一百七十六），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e448.numberText + "，" + e448.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "octoseptuaginticentvdc-toggle",
        hay: "octoseptuaginticentvdc octoseptuaginticentile range 一百七十八分位距 P0.562 P99.438 中間一百七十八分之一百七十六 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f241"
      });
      items.push({
        title: "清除一百七十八分位距比練習成績（" + e448.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "octoseptuaginticentvdc-clear",
        hay: "octoseptuaginticentvdc octoseptuaginticentile range 一百七十八分位距 P0.562 P99.438 組內 清除 成績 練習 clear shift+ctrl+alt+f241"
      });
    }
    /* homepage-round449：課堂一百七十九分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage449QnovemseptuaginticentvdcState) {
      var e449 = window.__homepage449QnovemseptuaginticentvdcState();
      items.push({
        title: e449.open
          ? "關閉課堂一百七十九分位距比（目前 " + e449.numberText + "）"
          : "開啟課堂一百七十九分位距比（大圖依 x 分低半與高半，各算一百七十九分位距散布（組內殘差排好後 P99.441 減 P0.559，只看中間一百七十九分之一百七十七），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e449.numberText + "，" + e449.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "novemseptuaginticentvdc-toggle",
        hay: "novemseptuaginticentvdc novemseptuaginticentile range 一百七十九分位距 P0.559 P99.441 中間一百七十九分之一百七十七 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f241"
      });
      items.push({
        title: "清除一百七十九分位距比練習成績（" + e449.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "novemseptuaginticentvdc-clear",
        hay: "novemseptuaginticentvdc novemseptuaginticentile range 一百七十九分位距 P0.559 P99.441 組內 清除 成績 練習 clear shift+ctrl+alt+f241"
      });
    }
    /* homepage-round450：課堂一百八十分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage450QoctoginticentvdcState) {
      var e450 = window.__homepage450QoctoginticentvdcState();
      items.push({
        title: e450.open
          ? "關閉課堂一百八十分位距比（目前 " + e450.numberText + "）"
          : "開啟課堂一百八十分位距比（大圖依 x 分低半與高半，各算一百八十分位距散布（組內殘差排好後 P99.444 減 P0.556，只看中間一百八十分之一百七十八），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e450.numberText + "，" + e450.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "octoginticentvdc-toggle",
        hay: "octoginticentvdc octoginticentile range 一百八十分位距 P0.556 P99.444 中間一百八十分之一百七十八 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f243"
      });
      items.push({
        title: "清除一百八十分位距比練習成績（" + e450.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "octoginticentvdc-clear",
        hay: "octoginticentvdc octoginticentile range 一百八十分位距 P0.556 P99.444 組內 清除 成績 練習 clear shift+ctrl+alt+f243"
      });
    }
    /* homepage-round451：課堂一百八十一分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage451QunoctoginticentvdcState) {
      var e451 = window.__homepage451QunoctoginticentvdcState();
      items.push({
        title: e451.open
          ? "關閉課堂一百八十一分位距比（目前 " + e451.numberText + "）"
          : "開啟課堂一百八十一分位距比（大圖依 x 分低半與高半，各算一百八十一分位距散布（組內殘差排好後 P99.448 減 P0.552，只看中間一百八十一分之一百七十九），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e451.numberText + "，" + e451.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "unoctoginticentvdc-toggle",
        hay: "unoctoginticentvdc unoctoginticentile range 一百八十一分位距 P0.552 P99.448 中間一百八十一分之一百七十九 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f244"
      });
      items.push({
        title: "清除一百八十一分位距比練習成績（" + e451.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "unoctoginticentvdc-clear",
        hay: "unoctoginticentvdc unoctoginticentile range 一百八十一分位距 P0.552 P99.448 組內 清除 成績 練習 clear shift+ctrl+alt+f244"
      });
    }
    /* homepage-round452：課堂一百八十二分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage452QduooctoginticentvdcState) {
      var e452 = window.__homepage452QduooctoginticentvdcState();
      items.push({
        title: e452.open
          ? "關閉課堂一百八十二分位距比（目前 " + e452.numberText + "）"
          : "開啟課堂一百八十二分位距比（大圖依 x 分低半與高半，各算一百八十二分位距散布（組內殘差排好後 P99.451 減 P0.549，只看中間一百八十二分之一百八十），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e452.numberText + "，" + e452.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "duooctoginticentvdc-toggle",
        hay: "duooctoginticentvdc duooctoginticentile range 一百八十二分位距 P0.549 P99.451 中間一百八十二分之一百八十 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f245"
      });
      items.push({
        title: "清除一百八十二分位距比練習成績（" + e452.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "duooctoginticentvdc-clear",
        hay: "duooctoginticentvdc duooctoginticentile range 一百八十二分位距 P0.549 P99.451 組內 清除 成績 練習 clear shift+ctrl+alt+f245"
      });
    }
    /* homepage-round453：課堂一百八十三分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage453QtreoctoginticentvdcState) {
      var e453 = window.__homepage453QtreoctoginticentvdcState();
      items.push({
        title: e453.open
          ? "關閉課堂一百八十三分位距比（目前 " + e453.numberText + "）"
          : "開啟課堂一百八十三分位距比（大圖依 x 分低半與高半，各算一百八十三分位距散布（組內殘差排好後 P99.454 減 P0.546，只看中間一百八十三分之一百八十一），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e453.numberText + "，" + e453.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "treoctoginticentvdc-toggle",
        hay: "treoctoginticentvdc treoctoginticentile range 一百八十三分位距 P0.546 P99.454 中間一百八十三分之一百八十一 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f246"
      });
      items.push({
        title: "清除一百八十三分位距比練習成績（" + e453.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "treoctoginticentvdc-clear",
        hay: "treoctoginticentvdc treoctoginticentile range 一百八十三分位距 P0.546 P99.454 組內 清除 成績 練習 clear shift+ctrl+alt+f246"
      });
    }
    /* homepage-round454：課堂一百八十四分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage454QquattuoroctoginticentvdcState) {
      var e454 = window.__homepage454QquattuoroctoginticentvdcState();
      items.push({
        title: e454.open
          ? "關閉課堂一百八十四分位距比（目前 " + e454.numberText + "）"
          : "開啟課堂一百八十四分位距比（大圖依 x 分低半與高半，各算一百八十四分位距散布（組內殘差排好後 P99.457 減 P0.543，只看中間一百八十四分之一百八十二），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e454.numberText + "，" + e454.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "quattuoroctoginticentvdc-toggle",
        hay: "quattuoroctoginticentvdc quattuoroctoginticentile range 一百八十四分位距 P0.543 P99.457 中間一百八十四分之一百八十二 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f247"
      });
      items.push({
        title: "清除一百八十四分位距比練習成績（" + e454.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "quattuoroctoginticentvdc-clear",
        hay: "quattuoroctoginticentvdc quattuoroctoginticentile range 一百八十四分位距 P0.543 P99.457 組內 清除 成績 練習 clear shift+ctrl+alt+f247"
      });
    }
    /* homepage-round455：課堂一百八十五分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage455QquinqueoctoginticentvdcState) {
      var e455 = window.__homepage455QquinqueoctoginticentvdcState();
      items.push({
        title: e455.open
          ? "關閉課堂一百八十五分位距比（目前 " + e455.numberText + "）"
          : "開啟課堂一百八十五分位距比（大圖依 x 分低半與高半，各算一百八十五分位距散布（組內殘差排好後 P99.459 減 P0.541，只看中間一百八十五分之一百八十三），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e455.numberText + "，" + e455.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "quinqueoctoginticentvdc-toggle",
        hay: "quinqueoctoginticentvdc quinqueoctoginticentile range 一百八十五分位距 P0.541 P99.459 中間一百八十五分之一百八十三 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f247"
      });
      items.push({
        title: "清除一百八十五分位距比練習成績（" + e455.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "quinqueoctoginticentvdc-clear",
        hay: "quinqueoctoginticentvdc quinqueoctoginticentile range 一百八十五分位距 P0.541 P99.459 組內 清除 成績 練習 clear shift+ctrl+alt+f247"
      });
    }
    /* homepage-round456：課堂一百八十六分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage456QsexoctoginticentvdcState) {
      var e456 = window.__homepage456QsexoctoginticentvdcState();
      items.push({
        title: e456.open
          ? "關閉課堂一百八十六分位距比（目前 " + e456.numberText + "）"
          : "開啟課堂一百八十六分位距比（大圖依 x 分低半與高半，各算一百八十六分位距散布（組內殘差排好後 P99.462 減 P0.538，只看中間一百八十六分之一百八十四），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e456.numberText + "，" + e456.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "sexoctoginticentvdc-toggle",
        hay: "sexoctoginticentvdc sexoctoginticentile range 一百八十六分位距 P0.538 P99.462 中間一百八十六分之一百八十四 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f249"
      });
      items.push({
        title: "清除一百八十六分位距比練習成績（" + e456.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "sexoctoginticentvdc-clear",
        hay: "sexoctoginticentvdc sexoctoginticentile range 一百八十六分位距 P0.538 P99.462 組內 清除 成績 練習 clear shift+ctrl+alt+f249"
      });
    }
    /* homepage-round457：課堂一百八十七分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage457QseptemoctoginticentvdcState) {
      var e457 = window.__homepage457QseptemoctoginticentvdcState();
      items.push({
        title: e457.open
          ? "關閉課堂一百八十七分位距比（目前 " + e457.numberText + "）"
          : "開啟課堂一百八十七分位距比（大圖依 x 分低半與高半，各算一百八十七分位距散布（組內殘差排好後 P99.465 減 P0.535，只看中間一百八十七分之一百八十五），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e457.numberText + "，" + e457.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "septemoctoginticentvdc-toggle",
        hay: "septemoctoginticentvdc septemoctoginticentile range 一百八十七分位距 P0.535 P99.465 中間一百八十七分之一百八十五 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f250"
      });
      items.push({
        title: "清除一百八十七分位距比練習成績（" + e457.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "septemoctoginticentvdc-clear",
        hay: "septemoctoginticentvdc septemoctoginticentile range 一百八十七分位距 P0.535 P99.465 組內 清除 成績 練習 clear shift+ctrl+alt+f250"
      });
    }
    /* homepage-round458：課堂一百八十八分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage458QoctooctoginticentvdcState) {
      var e458 = window.__homepage458QoctooctoginticentvdcState();
      items.push({
        title: e458.open
          ? "關閉課堂一百八十八分位距比（目前 " + e458.numberText + "）"
          : "開啟課堂一百八十八分位距比（大圖依 x 分低半與高半，各算一百八十八分位距散布（組內殘差排好後 P99.468 減 P0.532，只看中間一百八十八分之一百八十六），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e458.numberText + "，" + e458.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "octooctoginticentvdc-toggle",
        hay: "octooctoginticentvdc octooctoginticentile range 一百八十八分位距 P0.532 P99.468 中間一百八十八分之一百八十六 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f251"
      });
      items.push({
        title: "清除一百八十八分位距比練習成績（" + e458.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "octooctoginticentvdc-clear",
        hay: "octooctoginticentvdc octooctoginticentile range 一百八十八分位距 P0.532 P99.468 組內 清除 成績 練習 clear shift+ctrl+alt+f251"
      });
    }
    /* homepage-round459：課堂一百八十九分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage459QnovemoctoginticentvdcState) {
      var e459 = window.__homepage459QnovemoctoginticentvdcState();
      items.push({
        title: e459.open
          ? "關閉課堂一百八十九分位距比（目前 " + e459.numberText + "）"
          : "開啟課堂一百八十九分位距比（大圖依 x 分低半與高半，各算一百八十九分位距散布（組內殘差排好後 P99.471 減 P0.529，只看中間一百八十九分之一百八十八），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e459.numberText + "，" + e459.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "novemoctoginticentvdc-toggle",
        hay: "novemoctoginticentvdc novemoctoginticentile range 一百八十九分位距 P0.529 P99.471 中間一百八十九分之一百八十八 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f252"
      });
      items.push({
        title: "清除一百八十九分位距比練習成績（" + e459.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "novemoctoginticentvdc-clear",
        hay: "novemoctoginticentvdc novemoctoginticentile range 一百八十九分位距 P0.529 P99.471 組內 清除 成績 練習 clear shift+ctrl+alt+f252"
      });
    }
    /* homepage-round460：課堂一百九十分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage460QnonaginticentvdcState) {
      var e460 = window.__homepage460QnonaginticentvdcState();
      items.push({
        title: e460.open
          ? "關閉課堂一百九十分位距比（目前 " + e460.numberText + "）"
          : "開啟課堂一百九十分位距比（大圖依 x 分低半與高半，各算一百九十分位距散布（組內殘差排好後 P99.474 減 P0.526，只看中間一百九十分之一百八十八），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e460.numberText + "，" + e460.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "nonaginticentvdc-toggle",
        hay: "nonaginticentvdc nonaginticentile range 一百九十分位距 P0.526 P99.474 中間一百九十分之一百八十八 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f253"
      });
      items.push({
        title: "清除一百九十分位距比練習成績（" + e460.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "nonaginticentvdc-clear",
        hay: "nonaginticentvdc nonaginticentile range 一百九十分位距 P0.526 P99.474 組內 清除 成績 練習 clear shift+ctrl+alt+f253"
      });
    }
    /* homepage-round461：課堂一百九十一分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage461QunnonaginticentvdcState) {
      var e461 = window.__homepage461QunnonaginticentvdcState();
      items.push({
        title: e461.open
          ? "關閉課堂一百九十一分位距比（目前 " + e461.numberText + "）"
          : "開啟課堂一百九十一分位距比（大圖依 x 分低半與高半，各算一百九十一分位距散布（組內殘差排好後 P99.476 減 P0.524，只看中間一百九十一分之一百八十九），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e461.numberText + "，" + e461.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "unnonaginticentvdc-toggle",
        hay: "unnonaginticentvdc unnonaginticentile range 一百九十一分位距 P0.524 P99.476 中間一百九十一分之一百八十九 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f254"
      });
      items.push({
        title: "清除一百九十一分位距比練習成績（" + e461.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "unnonaginticentvdc-clear",
        hay: "unnonaginticentvdc unnonaginticentile range 一百九十一分位距 P0.524 P99.476 組內 清除 成績 練習 clear shift+ctrl+alt+f254"
      });
    }
    /* homepage-round462：課堂一百九十二分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage462QduononaginticentvdcState) {
      var e462 = window.__homepage462QduononaginticentvdcState();
      items.push({
        title: e462.open
          ? "關閉課堂一百九十二分位距比（目前 " + e462.numberText + "）"
          : "開啟課堂一百九十二分位距比（大圖依 x 分低半與高半，各算一百九十二分位距散布（組內殘差排好後 P99.479 減 P0.521，只看中間一百九十二分之一百九十），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e462.numberText + "，" + e462.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "duononaginticentvdc-toggle",
        hay: "duononaginticentvdc duononaginticentile range 一百九十二分位距 P0.521 P99.479 中間一百九十二分之一百九十 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f255"
      });
      items.push({
        title: "清除一百九十二分位距比練習成績（" + e462.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "duononaginticentvdc-clear",
        hay: "duononaginticentvdc duononaginticentile range 一百九十二分位距 P0.521 P99.479 組內 清除 成績 練習 clear shift+ctrl+alt+f255"
      });
    }
    /* homepage-round463：課堂一百九十三分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage463QtrenonaginticentvdcState) {
      var e463 = window.__homepage463QtrenonaginticentvdcState();
      items.push({
        title: e463.open
          ? "關閉課堂一百九十三分位距比（目前 " + e463.numberText + "）"
          : "開啟課堂一百九十三分位距比（大圖依 x 分低半與高半，各算一百九十三分位距散布（組內殘差排好後 P99.482 減 P0.518，只看中間一百九十三分之一百九十二），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e463.numberText + "，" + e463.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "trenonaginticentvdc-toggle",
        hay: "trenonaginticentvdc trenonaginticentile range 一百九十三分位距 P0.518 P99.482 中間一百九十三分之一百九十二 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f256"
      });
      items.push({
        title: "清除一百九十三分位距比練習成績（" + e463.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "trenonaginticentvdc-clear",
        hay: "trenonaginticentvdc trenonaginticentile range 一百九十三分位距 P0.518 P99.482 組內 清除 成績 練習 clear shift+ctrl+alt+f256"
      });
    }
    /* homepage-round464：課堂一百九十四分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage464QquattuornonaginticentvdcState) {
      var e464 = window.__homepage464QquattuornonaginticentvdcState();
      items.push({
        title: e464.open
          ? "關閉課堂一百九十四分位距比（目前 " + e464.numberText + "）"
          : "開啟課堂一百九十四分位距比（大圖依 x 分低半與高半，各算一百九十四分位距散布（組內殘差排好後 P99.485 減 P0.515，只看中間一百九十四分之一百九十三），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e464.numberText + "，" + e464.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "quattuornonaginticentvdc-toggle",
        hay: "quattuornonaginticentvdc quattuornonaginticentile range 一百九十四分位距 P0.515 P99.485 中間一百九十四分之一百九十三 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f257"
      });
      items.push({
        title: "清除一百九十四分位距比練習成績（" + e464.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "quattuornonaginticentvdc-clear",
        hay: "quattuornonaginticentvdc quattuornonaginticentile range 一百九十四分位距 P0.515 P99.485 組內 清除 成績 練習 clear shift+ctrl+alt+f257"
      });
    }
    /* homepage-round465：課堂一百九十五分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage465QquinquenonaginticentvdcState) {
      var e465 = window.__homepage465QquinquenonaginticentvdcState();
      items.push({
        title: e465.open
          ? "關閉課堂一百九十五分位距比（目前 " + e465.numberText + "）"
          : "開啟課堂一百九十五分位距比（大圖依 x 分低半與高半，各算一百九十五分位距散布（組內殘差排好後 P99.487 減 P0.513，只看中間一百九十五分之一百九十四），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e465.numberText + "，" + e465.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "quinquenonaginticentvdc-toggle",
        hay: "quinquenonaginticentvdc quinquenonaginticentile range 一百九十五分位距 P0.513 P99.487 中間一百九十五分之一百九十四 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f258"
      });
      items.push({
        title: "清除一百九十五分位距比練習成績（" + e465.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "quinquenonaginticentvdc-clear",
        hay: "quinquenonaginticentvdc quinquenonaginticentile range 一百九十五分位距 P0.513 P99.487 組內 清除 成績 練習 clear shift+ctrl+alt+f258"
      });
    }
    /* homepage-round466：課堂一百九十六分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage466QsexnonaginticentvdcState) {
      var e466 = window.__homepage466QsexnonaginticentvdcState();
      items.push({
        title: e466.open
          ? "關閉課堂一百九十六分位距比（目前 " + e466.numberText + "）"
          : "開啟課堂一百九十六分位距比（大圖依 x 分低半與高半，各算一百九十六分位距散布（組內殘差排好後 P99.490 減 P0.510，只看中間一百九十六分之一百九十六），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e466.numberText + "，" + e466.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "sexnonaginticentvdc-toggle",
        hay: "sexnonaginticentvdc sexnonaginticentile range 一百九十六分位距 P0.510 P99.490 中間一百九十六分之一百九十六 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f259"
      });
      items.push({
        title: "清除一百九十六分位距比練習成績（" + e466.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "sexnonaginticentvdc-clear",
        hay: "sexnonaginticentvdc sexnonaginticentile range 一百九十六分位距 P0.510 P99.490 組內 清除 成績 練習 clear shift+ctrl+alt+f259"
      });
    }
    /* homepage-round467：課堂一百九十七分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage467QseptemnonaginticentvdcState) {
      var e467 = window.__homepage467QseptemnonaginticentvdcState();
      items.push({
        title: e467.open
          ? "關閉課堂一百九十七分位距比（目前 " + e467.numberText + "）"
          : "開啟課堂一百九十七分位距比（大圖依 x 分低半與高半，各算一百九十七分位距散布（組內殘差排好後 P99.492 減 P0.508，只看中間一百九十七分之一百九十六），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e467.numberText + "，" + e467.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "septemnonaginticentvdc-toggle",
        hay: "septemnonaginticentvdc septemnonaginticentile range 一百九十七分位距 P0.508 P99.492 中間一百九十七分之一百九十六 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f260"
      });
      items.push({
        title: "清除一百九十七分位距比練習成績（" + e467.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "septemnonaginticentvdc-clear",
        hay: "septemnonaginticentvdc septemnonaginticentile range 一百九十七分位距 P0.508 P99.492 組內 清除 成績 練習 clear shift+ctrl+alt+f260"
      });
    }
    /* homepage-round468：課堂一百九十八分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage468QoctononaginticentvdcState) {
      var e468 = window.__homepage468QoctononaginticentvdcState();
      items.push({
        title: e468.open
          ? "關閉課堂一百九十八分位距比（目前 " + e468.numberText + "）"
          : "開啟課堂一百九十八分位距比（大圖依 x 分低半與高半，各算一百九十八分位距散布（組內殘差排好後 P99.495 減 P0.505，只看中間一百九十八分之一百九十七），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e468.numberText + "，" + e468.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "octononaginticentvdc-toggle",
        hay: "octononaginticentvdc octononaginticentile range 一百九十八分位距 P0.505 P99.495 中間一百九十八分之一百九十七 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f261"
      });
      items.push({
        title: "清除一百九十八分位距比練習成績（" + e468.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "octononaginticentvdc-clear",
        hay: "octononaginticentvdc octononaginticentile range 一百九十八分位距 P0.505 P99.495 組內 清除 成績 練習 clear shift+ctrl+alt+f261"
      });
    }
    /* homepage-round469：課堂一百九十九分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage469QnovemnonaginticentvdcState) {
      var e469 = window.__homepage469QnovemnonaginticentvdcState();
      items.push({
        title: e469.open
          ? "關閉課堂一百九十九分位距比（目前 " + e469.numberText + "）"
          : "開啟課堂一百九十九分位距比（大圖依 x 分低半與高半，各算一百九十九分位距散布（組內殘差排好後 P99.497 減 P0.503，只看中間一百九十九分之一百九十八），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e469.numberText + "，" + e469.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "novemnonaginticentvdc-toggle",
        hay: "novemnonaginticentvdc novemnonaginticentile range 一百九十九分位距 P0.503 P99.497 中間一百九十九分之一百九十八 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f262"
      });
      items.push({
        title: "清除一百九十九分位距比練習成績（" + e469.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "novemnonaginticentvdc-clear",
        hay: "novemnonaginticentvdc novemnonaginticentile range 一百九十九分位距 P0.503 P99.497 組內 清除 成績 練習 clear shift+ctrl+alt+f262"
      });
    }
    /* homepage-round470：課堂二百分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage470QducentvdcState) {
      var e470 = window.__homepage470QducentvdcState();
      items.push({
        title: e470.open
          ? "關閉課堂二百分位距比（目前 " + e470.numberText + "）"
          : "開啟課堂二百分位距比（大圖依 x 分低半與高半，各算二百分位距散布（組內殘差排好後 P99.5 減 P0.5，只看中間二百分之二百），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e470.numberText + "，" + e470.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "ducentvdc-toggle",
        hay: "ducentvdc ducentile range 二百分位距 P0.5 P99.5 中間二百分之二百 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f263"
      });
      items.push({
        title: "清除二百分位距比練習成績（" + e470.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "ducentvdc-clear",
        hay: "ducentvdc ducentile range 二百分位距 P0.5 P99.5 組內 清除 成績 練習 clear shift+ctrl+alt+f263"
      });
    }
    /* homepage-round471：課堂二百零一分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage471QunducentvdcState) {
      var e471 = window.__homepage471QunducentvdcState();
      items.push({
        title: e471.open
          ? "關閉課堂二百零一分位距比（目前 " + e471.numberText + "）"
          : "開啟課堂二百零一分位距比（大圖依 x 分低半與高半，各算二百零一分位距散布（組內殘差排好後 P99.502 減 P0.498，只看中間二百零一分之一百九十九），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e471.numberText + "，" + e471.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "unducentvdc-toggle",
        hay: "unducentvdc unducentile range 二百零一分位距 P0.498 P99.502 中間二百零一分之一百九十九 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f264"
      });
      items.push({
        title: "清除二百零一分位距比練習成績（" + e471.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "unducentvdc-clear",
        hay: "unducentvdc unducentile range 二百零一分位距 P0.498 P99.502 組內 清除 成績 練習 clear shift+ctrl+alt+f264"
      });
    }
    /* homepage-round472：課堂二百零二分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage472QduoducentvdcState) {
      var e472 = window.__homepage472QduoducentvdcState();
      items.push({
        title: e472.open
          ? "關閉課堂二百零二分位距比（目前 " + e472.numberText + "）"
          : "開啟課堂二百零二分位距比（大圖依 x 分低半與高半，各算二百零二分位距散布（組內殘差排好後 P99.505 減 P0.495，只看中間二百零二分之二百），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e472.numberText + "，" + e472.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "duoducentvdc-toggle",
        hay: "duoducentvdc duoducentile range 二百零二分位距 P0.495 P99.505 中間二百零二分之二百 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f265"
      });
      items.push({
        title: "清除二百零二分位距比練習成績（" + e472.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "duoducentvdc-clear",
        hay: "duoducentvdc duoducentile range 二百零二分位距 P0.495 P99.505 組內 清除 成績 練習 clear shift+ctrl+alt+f265"
      });
    }
    /* homepage-round473：課堂二百零三分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage473QtreducentvdcState) {
      var e473 = window.__homepage473QtreducentvdcState();
      items.push({
        title: e473.open
          ? "關閉課堂二百零三分位距比（目前 " + e473.numberText + "）"
          : "開啟課堂二百零三分位距比（大圖依 x 分低半與高半，各算二百零三分位距散布（組內殘差排好後 P99.507 減 P0.493，只看中間二百零三分之二百零一），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e473.numberText + "，" + e473.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "treducentvdc-toggle",
        hay: "treducentvdc treducentile range 二百零三分位距 P0.493 P99.507 中間二百零三分之二百零一 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f266"
      });
      items.push({
        title: "清除二百零三分位距比練習成績（" + e473.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "treducentvdc-clear",
        hay: "treducentvdc treducentile range 二百零三分位距 P0.493 P99.507 組內 清除 成績 練習 clear shift+ctrl+alt+f266"
      });
    }
    /* homepage-round474：課堂二百零四分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage474QquattuorducentvdcState) {
      var e473 = window.__homepage474QquattuorducentvdcState();
      items.push({
        title: e473.open
          ? "關閉課堂二百零四分位距比（目前 " + e473.numberText + "）"
          : "開啟課堂二百零四分位距比（大圖依 x 分低半與高半，各算二百零四分位距散布（組內殘差排好後 P99.510 減 P0.490，只看中間二百零四分之二百零二），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e473.numberText + "，" + e473.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "quattuorducentvdc-toggle",
        hay: "quattuorducentvdc quattuorducentile range 二百零四分位距 P0.490 P99.510 中間二百零四分之二百零二 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f267"
      });
      items.push({
        title: "清除二百零四分位距比練習成績（" + e473.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "quattuorducentvdc-clear",
        hay: "quattuorducentvdc quattuorducentile range 二百零四分位距 P0.490 P99.510 組內 清除 成績 練習 clear shift+ctrl+alt+f267"
      });
    }
    /* homepage-round475：課堂二百零五分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage475QquinqueducentvdcState) {
      var e474 = window.__homepage475QquinqueducentvdcState();
      items.push({
        title: e474.open
          ? "關閉課堂二百零五分位距比（目前 " + e474.numberText + "）"
          : "開啟課堂二百零五分位距比（大圖依 x 分低半與高半，各算二百零五分位距散布（組內殘差排好後 P99.512 減 P0.488，只看中間二百零五分之二百零三），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e474.numberText + "，" + e474.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "quinqueducentvdc-toggle",
        hay: "quinqueducentvdc quinqueducentile range 二百零五分位距 P0.488 P99.512 中間二百零五分之二百零三 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f268"
      });
      items.push({
        title: "清除二百零五分位距比練習成績（" + e474.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "quinqueducentvdc-clear",
        hay: "quinqueducentvdc quinqueducentile range 二百零五分位距 P0.488 P99.512 組內 清除 成績 練習 clear shift+ctrl+alt+f268"
      });
    }
    /* homepage-round476：課堂二百零六分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage476QsexducentvdcState) {
      var e475 = window.__homepage476QsexducentvdcState();
      items.push({
        title: e475.open
          ? "關閉課堂二百零六分位距比（目前 " + e475.numberText + "）"
          : "開啟課堂二百零六分位距比（大圖依 x 分低半與高半，各算二百零六分位距散布（組內殘差排好後 P99.515 減 P0.485，只看中間二百零六分之二百零四），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e475.numberText + "，" + e475.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "sexducentvdc-toggle",
        hay: "sexducentvdc sexducentile range 二百零六分位距 P0.485 P99.515 中間二百零六分之二百零四 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f269"
      });
      items.push({
        title: "清除二百零六分位距比練習成績（" + e475.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "sexducentvdc-clear",
        hay: "sexducentvdc sexducentile range 二百零六分位距 P0.485 P99.515 組內 清除 成績 練習 clear shift+ctrl+alt+f269"
      });
    }
    /* homepage-round477：課堂二百零七分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage477QseptducentvdcState) {
      var e476 = window.__homepage477QseptducentvdcState();
      items.push({
        title: e476.open
          ? "關閉課堂二百零七分位距比（目前 " + e476.numberText + "）"
          : "開啟課堂二百零七分位距比（大圖依 x 分低半與高半，各算二百零七分位距散布（組內殘差排好後 P99.517 減 P0.483，只看中間二百零七分之二百零五），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e476.numberText + "，" + e476.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "septducentvdc-toggle",
        hay: "septducentvdc septducentile range 二百零七分位距 P0.483 P99.517 中間二百零七分之二百零五 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f270"
      });
      items.push({
        title: "清除二百零七分位距比練習成績（" + e476.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "septducentvdc-clear",
        hay: "septducentvdc septducentile range 二百零七分位距 P0.483 P99.517 組內 清除 成績 練習 clear shift+ctrl+alt+f270"
      });
    }
    /* homepage-round478：課堂二百零八分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage478QoctducentvdcState) {
      var e477 = window.__homepage478QoctducentvdcState();
      items.push({
        title: e477.open
          ? "關閉課堂二百零八分位距比（目前 " + e477.numberText + "）"
          : "開啟課堂二百零八分位距比（大圖依 x 分低半與高半，各算二百零八分位距散布（組內殘差排好後 P99.519 減 P0.481，只看中間二百零八分之二百零六），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e477.numberText + "，" + e477.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "octducentvdc-toggle",
        hay: "octducentvdc octducentile range 二百零八分位距 P0.481 P99.519 中間二百零八分之二百零六 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f271"
      });
      items.push({
        title: "清除二百零八分位距比練習成績（" + e477.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "octducentvdc-clear",
        hay: "octducentvdc octducentile range 二百零八分位距 P0.481 P99.519 組內 清除 成績 練習 clear shift+ctrl+alt+f271"
      });
    }
    /* homepage-round479：課堂二百零九分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage479QnovemducentvdcState) {
      var e478 = window.__homepage479QnovemducentvdcState();
      items.push({
        title: e478.open
          ? "關閉課堂二百零九分位距比（目前 " + e478.numberText + "）"
          : "開啟課堂二百零九分位距比（大圖依 x 分低半與高半，各算二百零九分位距散布（組內殘差排好後 P99.522 減 P0.478，只看中間二百零九分之二百零七），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e478.numberText + "，" + e478.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "novemducentvdc-toggle",
        hay: "novemducentvdc novemducentile range 二百零九分位距 P0.478 P99.522 中間二百零九分之二百零七 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f271"
      });
      items.push({
        title: "清除二百零九分位距比練習成績（" + e478.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "novemducentvdc-clear",
        hay: "novemducentvdc novemducentile range 二百零九分位距 P0.478 P99.522 組內 清除 成績 練習 clear shift+ctrl+alt+f271"
      });
    }
    /* homepage-round480：課堂二百一十分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage480QdecemducentvdcState) {
      var e479 = window.__homepage480QdecemducentvdcState();
      items.push({
        title: e479.open
          ? "關閉課堂二百一十分位距比（目前 " + e479.numberText + "）"
          : "開啟課堂二百一十分位距比（大圖依 x 分低半與高半，各算二百一十分位距散布（組內殘差排好後 P99.524 減 P0.476，只看中間二百一十分之二百零八），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e479.numberText + "，" + e479.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "decemducentvdc-toggle",
        hay: "decemducentvdc decemducentile range 二百一十分位距 P0.476 P99.524 中間二百一十分之二百零八 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f273"
      });
      items.push({
        title: "清除二百一十分位距比練習成績（" + e479.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "decemducentvdc-clear",
        hay: "decemducentvdc decemducentile range 二百一十分位距 P0.476 P99.524 組內 清除 成績 練習 clear shift+ctrl+alt+f273"
      });
    }
    /* homepage-round481：課堂二百一十一分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage481QundecemducentvdcState) {
      var e480 = window.__homepage481QundecemducentvdcState();
      items.push({
        title: e480.open
          ? "關閉課堂二百一十一分位距比（目前 " + e480.numberText + "）"
          : "開啟課堂二百一十一分位距比（大圖依 x 分低半與高半，各算二百一十一分位距散布（組內殘差排好後 P99.526 減 P0.474，只看中間二百一十一分之二百零九），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e480.numberText + "，" + e480.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "undecemducentvdc-toggle",
        hay: "undecemducentvdc undecemducentile range 二百一十一分位距 P0.474 P99.526 中間二百一十一分之二百零九 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f274"
      });
      items.push({
        title: "清除二百一十一分位距比練習成績（" + e480.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "undecemducentvdc-clear",
        hay: "undecemducentvdc undecemducentile range 二百一十一分位距 P0.474 P99.526 組內 清除 成績 練習 clear shift+ctrl+alt+f274"
      });
    }
    /* homepage-round482：課堂二百一十二分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage482QduodecemducentvdcState) {
      var e482 = window.__homepage482QduodecemducentvdcState();
      items.push({
        title: e482.open
          ? "關閉課堂二百一十二分位距比（目前 " + e482.numberText + "）"
          : "開啟課堂二百一十二分位距比（大圖依 x 分低半與高半，各算二百一十二分位距散布（組內殘差排好後 P99.528 減 P0.472，只看中間二百一十二分之二百一十），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e482.numberText + "，" + e482.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "duodecemducentvdc-toggle",
        hay: "duodecemducentvdc duodecemducentile range 二百一十二分位距 P0.472 P99.528 中間二百一十二分之二百一十 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f275"
      });
      items.push({
        title: "清除二百一十二分位距比練習成績（" + e482.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "duodecemducentvdc-clear",
        hay: "duodecemducentvdc duodecemducentile range 二百一十二分位距 P0.472 P99.528 組內 清除 成績 練習 clear shift+ctrl+alt+f275"
      });
    }
    /* homepage-round483：課堂二百一十一三分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage483QtredecemducentvdcState) {
      var e483 = window.__homepage483QtredecemducentvdcState();
      items.push({
        title: e483.open
          ? "關閉課堂二百一十一三分位距比（目前 " + e483.numberText + "）"
          : "開啟課堂二百一十一三分位距比（大圖依 x 分低半與高半，各算二百一十一三分位距散布（組內殘差排好後 P99.531 減 P0.469，只看中間二百一十三分之二百一十一），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e483.numberText + "，" + e483.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "tredecemducentvdc-toggle",
        hay: "tredecemducentvdc tredecemducentile range 二百一十一三分位距 P0.469 P99.531 中間二百一十三分之二百一十一 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f276"
      });
      items.push({
        title: "清除二百一十一三分位距比練習成績（" + e483.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "tredecemducentvdc-clear",
        hay: "tredecemducentvdc tredecemducentile range 二百一十一三分位距 P0.469 P99.531 組內 清除 成績 練習 clear shift+ctrl+alt+f276"
      });
    }
    /* homepage-round484：課堂二百一十四分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage484QquattuordecemducentvdcState) {
      var e484 = window.__homepage484QquattuordecemducentvdcState();
      items.push({
        title: e484.open
          ? "關閉課堂二百一十四分位距比（目前 " + e484.numberText + "）"
          : "開啟課堂二百一十四分位距比（大圖依 x 分低半與高半，各算二百一十四分位距散布（組內殘差排好後 P99.533 減 P0.467，只看中間二百一十四分之二百一十二），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e484.numberText + "，" + e484.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "quattuordecemducentvdc-toggle",
        hay: "quattuordecemducentvdc quattuordecemducentile range 二百一十四分位距 P0.467 P99.533 中間二百一十四分之二百一十二 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f276"
      });
      items.push({
        title: "清除二百一十四分位距比練習成績（" + e484.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "quattuordecemducentvdc-clear",
        hay: "quattuordecemducentvdc quattuordecemducentile range 二百一十四分位距 P0.467 P99.533 組內 清除 成績 練習 clear shift+ctrl+alt+f276"
      });
    }
    /* homepage-round485：課堂二百一十五分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage485QquindecemducentvdcState) {
      var e485 = window.__homepage485QquindecemducentvdcState();
      items.push({
        title: e485.open
          ? "關閉課堂二百一十五分位距比（目前 " + e485.numberText + "）"
          : "開啟課堂二百一十五分位距比（大圖依 x 分低半與高半，各算二百一十五分位距散布（組內殘差排好後 P99.535 減 P0.465，只看中間二百一十五分之二百一十三），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e485.numberText + "，" + e485.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "quindecemducentvdc-toggle",
        hay: "quindecemducentvdc quindecemducentile range 二百一十五分位距 P0.465 P99.535 中間二百一十五分之二百一十三 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f278"
      });
      items.push({
        title: "清除二百一十五分位距比練習成績（" + e485.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "quindecemducentvdc-clear",
        hay: "quindecemducentvdc quindecemducentile range 二百一十五分位距 P0.465 P99.535 組內 清除 成績 練習 clear shift+ctrl+alt+f278"
      });
    }
    /* homepage-round486：課堂二百一十六分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage486QsedecemducentvdcState) {
      var e486 = window.__homepage486QsedecemducentvdcState();
      items.push({
        title: e486.open
          ? "關閉課堂二百一十六分位距比（目前 " + e486.numberText + "）"
          : "開啟課堂二百一十六分位距比（大圖依 x 分低半與高半，各算二百一十六分位距散布（組內殘差排好後 P99.537 減 P0.463，只看中間二百一十六分之二百一十四），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e486.numberText + "，" + e486.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "sedecemducentvdc-toggle",
        hay: "sedecemducentvdc sedecemducentile range 二百一十六分位距 P0.463 P99.537 中間二百一十六分之二百一十四 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f279"
      });
      items.push({
        title: "清除二百一十六分位距比練習成績（" + e486.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "sedecemducentvdc-clear",
        hay: "sedecemducentvdc sedecemducentile range 二百一十六分位距 P0.463 P99.537 組內 清除 成績 練習 clear shift+ctrl+alt+f279"
      });
    }
    /* homepage-round487：課堂二百一十七分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage487QseptendecemducentvdcState) {
      var e487 = window.__homepage487QseptendecemducentvdcState();
      items.push({
        title: e487.open
          ? "關閉課堂二百一十七分位距比（目前 " + e487.numberText + "）"
          : "開啟課堂二百一十七分位距比（大圖依 x 分低半與高半，各算二百一十七分位距散布（組內殘差排好後 P99.539 減 P0.461，只看中間二百一十七分之二百一十五），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e487.numberText + "，" + e487.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "septendecemducentvdc-toggle",
        hay: "septendecemducentvdc septendecemducentile range 二百一十七分位距 P0.461 P99.539 中間二百一十七分之二百一十五 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f280"
      });
      items.push({
        title: "清除二百一十七分位距比練習成績（" + e487.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "septendecemducentvdc-clear",
        hay: "septendecemducentvdc septendecemducentile range 二百一十七分位距 P0.461 P99.539 組內 清除 成績 練習 clear shift+ctrl+alt+f280"
      });
    }
    /* homepage-round488：課堂二百一十八分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage488QoctodecemducentvdcState) {
      var e488 = window.__homepage488QoctodecemducentvdcState();
      items.push({
        title: e488.open
          ? "關閉課堂二百一十八分位距比（目前 " + e488.numberText + "）"
          : "開啟課堂二百一十八分位距比（大圖依 x 分低半與高半，各算二百一十八分位距散布（組內殘差排好後 P99.541 減 P0.459，只看中間二百一十八分之二百一十六），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e488.numberText + "，" + e488.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "octodecemducentvdc-toggle",
        hay: "octodecemducentvdc octodecemducentile range 二百一十八分位距 P0.459 P99.541 中間二百一十八分之二百一十六 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f281"
      });
      items.push({
        title: "清除二百一十八分位距比練習成績（" + e488.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "octodecemducentvdc-clear",
        hay: "octodecemducentvdc octodecemducentile range 二百一十八分位距 P0.459 P99.541 組內 清除 成績 練習 clear shift+ctrl+alt+f281"
      });
    }
    /* homepage-round489：課堂二百一十九分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage489QnovemdecemducentvdcState) {
      var e489 = window.__homepage489QnovemdecemducentvdcState();
      items.push({
        title: e489.open
          ? "關閉課堂二百一十九分位距比（目前 " + e489.numberText + "）"
          : "開啟課堂二百一十九分位距比（大圖依 x 分低半與高半，各算二百一十九分位距散布（組內殘差排好後 P99.543 減 P0.457，只看中間二百一十九分之二百一十七），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e489.numberText + "，" + e489.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "novemdecemducentvdc-toggle",
        hay: "novemdecemducentvdc novemdecemducentile range 二百一十九分位距 P0.457 P99.543 中間二百一十九分之二百一十七 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f282"
      });
      items.push({
        title: "清除二百一十九分位距比練習成績（" + e489.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "novemdecemducentvdc-clear",
        hay: "novemdecemducentvdc novemdecemducentile range 二百一十九分位距 P0.457 P99.543 組內 清除 成績 練習 clear shift+ctrl+alt+f282"
      });
    }
    /* homepage-round490：課堂二百二十分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage490QvigintiducentvdcState) {
      var e490 = window.__homepage490QvigintiducentvdcState();
      items.push({
        title: e490.open
          ? "關閉課堂二百二十分位距比（目前 " + e490.numberText + "）"
          : "開啟課堂二百二十分位距比（大圖依 x 分低半與高半，各算二百二十分位距散布（組內殘差排好後 P99.545 減 P0.455，只看中間二百二十分之二百一十八），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e490.numberText + "，" + e490.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "vigintiducentvdc-toggle",
        hay: "vigintiducentvdc vigintiducentile range 二百二十分位距 P0.455 P99.545 中間二百二十分之二百一十八 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f283"
      });
      items.push({
        title: "清除二百二十分位距比練習成績（" + e490.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "vigintiducentvdc-clear",
        hay: "vigintiducentvdc vigintiducentile range 二百二十分位距 P0.455 P99.545 組內 清除 成績 練習 clear shift+ctrl+alt+f283"
      });
    }
    /* homepage-round491：課堂二百二十一分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage491QunvigintiducentvdcState) {
      var e491 = window.__homepage491QunvigintiducentvdcState();
      items.push({
        title: e491.open
          ? "關閉課堂二百二十一分位距比（目前 " + e491.numberText + "）"
          : "開啟課堂二百二十一分位距比（大圖依 x 分低半與高半，各算二百二十一分位距散布（組內殘差排好後 P99.548 減 P0.452，只看中間二百二十一分之二百一十九），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e491.numberText + "，" + e491.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "unvigintiducentvdc-toggle",
        hay: "unvigintiducentvdc unvigintiducentile range 二百二十一分位距 P0.452 P99.548 中間二百二十一分之二百一十九 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f284"
      });
      items.push({
        title: "清除二百二十一分位距比練習成績（" + e491.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "unvigintiducentvdc-clear",
        hay: "unvigintiducentvdc unvigintiducentile range 二百二十一分位距 P0.452 P99.548 組內 清除 成績 練習 clear shift+ctrl+alt+f284"
      });
    }
    /* homepage-round492：課堂二百二十二分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage492QduovigintiducentvdcState) {
      var e492 = window.__homepage492QduovigintiducentvdcState();
      items.push({
        title: e492.open
          ? "關閉課堂二百二十二分位距比（目前 " + e492.numberText + "）"
          : "開啟課堂二百二十二分位距比（大圖依 x 分低半與高半，各算二百二十二分位距散布（組內殘差排好後 P99.550 減 P0.450，只看中間二百二十二分之二百二十），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e492.numberText + "，" + e492.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "duovigintiducentvdc-toggle",
        hay: "duovigintiducentvdc duovigintiducentile range 二百二十二分位距 P0.450 P99.550 中間二百二十二分之二百二十 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f285"
      });
      items.push({
        title: "清除二百二十二分位距比練習成績（" + e492.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "duovigintiducentvdc-clear",
        hay: "duovigintiducentvdc duovigintiducentile range 二百二十二分位距 P0.450 P99.550 組內 清除 成績 練習 clear shift+ctrl+alt+f285"
      });
    }
    /* homepage-round493：課堂二百二十三分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage493QtrivigintiducentvdcState) {
      var e493 = window.__homepage493QtrivigintiducentvdcState();
      items.push({
        title: e493.open
          ? "關閉課堂二百二十三分位距比（目前 " + e493.numberText + "）"
          : "開啟課堂二百二十三分位距比（大圖依 x 分低半與高半，各算二百二十三分位距散布（組內殘差排好後 P99.552 減 P0.448，只看中間二百二十三分之二百二十一），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e493.numberText + "，" + e493.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "trivigintiducentvdc-toggle",
        hay: "trivigintiducentvdc trivigintiducentile range 二百二十三分位距 P0.448 P99.552 中間二百二十三分之二百二十一 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f286"
      });
      items.push({
        title: "清除二百二十三分位距比練習成績（" + e493.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "trivigintiducentvdc-clear",
        hay: "trivigintiducentvdc trivigintiducentile range 二百二十三分位距 P0.448 P99.552 組內 清除 成績 練習 clear shift+ctrl+alt+f286"
      });
    }
    /* homepage-round494：課堂二百二十四分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage494QquattuorvigintiducentvdcState) {
      var e494 = window.__homepage494QquattuorvigintiducentvdcState();
      items.push({
        title: e494.open
          ? "關閉課堂二百二十四分位距比（目前 " + e494.numberText + "）"
          : "開啟課堂二百二十四分位距比（大圖依 x 分低半與高半，各算二百二十四分位距散布（組內殘差排好後 P99.554 減 P0.446，只看中間二百二十四分之二百二十二），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e494.numberText + "，" + e494.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "quattuorvigintiducentvdc-toggle",
        hay: "quattuorvigintiducentvdc quattuorvigintiducentile range 二百二十四分位距 P0.446 P99.554 中間二百二十四分之二百二十二 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f287"
      });
      items.push({
        title: "清除二百二十四分位距比練習成績（" + e494.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "quattuorvigintiducentvdc-clear",
        hay: "quattuorvigintiducentvdc quattuorvigintiducentile range 二百二十四分位距 P0.446 P99.554 組內 清除 成績 練習 clear shift+ctrl+alt+f287"
      });
    }
    /* homepage-round495：課堂二百二十五分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage495QquinquevigintiducentvdcState) {
      var e495 = window.__homepage495QquinquevigintiducentvdcState();
      items.push({
        title: e495.open
          ? "關閉課堂二百二十五分位距比（目前 " + e495.numberText + "）"
          : "開啟課堂二百二十五分位距比（大圖依 x 分低半與高半，各算二百二十五分位距散布（組內殘差排好後 P99.556 減 P0.444，只看中間二百二十五分之二百二十三），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e495.numberText + "，" + e495.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "quinquevigintiducentvdc-toggle",
        hay: "quinquevigintiducentvdc quinquevigintiducentile range 二百二十五分位距 P0.444 P99.556 中間二百二十五分之二百二十三 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f288"
      });
      items.push({
        title: "清除二百二十五分位距比練習成績（" + e495.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "quinquevigintiducentvdc-clear",
        hay: "quinquevigintiducentvdc quinquevigintiducentile range 二百二十五分位距 P0.444 P99.556 組內 清除 成績 練習 clear shift+ctrl+alt+f288"
      });
    }
    /* homepage-round496：課堂二百二十六分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage496QsexvigintiducentvdcState) {
      var e496 = window.__homepage496QsexvigintiducentvdcState();
      items.push({
        title: e496.open
          ? "關閉課堂二百二十六分位距比（目前 " + e496.numberText + "）"
          : "開啟課堂二百二十六分位距比（大圖依 x 分低半與高半，各算二百二十六分位距散布（組內殘差排好後 P99.558 減 P0.442，只看中間二百二十六分之二百二十四），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e496.numberText + "，" + e496.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "sexvigintiducentvdc-toggle",
        hay: "sexvigintiducentvdc sexvigintiducentile range 二百二十六分位距 P0.442 P99.558 中間二百二十六分之二百二十四 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f289"
      });
      items.push({
        title: "清除二百二十六分位距比練習成績（" + e496.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "sexvigintiducentvdc-clear",
        hay: "sexvigintiducentvdc sexvigintiducentile range 二百二十六分位距 P0.442 P99.558 組內 清除 成績 練習 clear shift+ctrl+alt+f289"
      });
    }
    /* homepage-round497：課堂二百二十七分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage497QseptemvigintiducentvdcState) {
      var e497 = window.__homepage497QseptemvigintiducentvdcState();
      items.push({
        title: e497.open
          ? "關閉課堂二百二十七分位距比（目前 " + e497.numberText + "）"
          : "開啟課堂二百二十七分位距比（大圖依 x 分低半與高半，各算二百二十七分位距散布（組內殘差排好後 P99.559 減 P0.441，只看中間二百二十七分之二百二十五），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e497.numberText + "，" + e497.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "septemvigintiducentvdc-toggle",
        hay: "septemvigintiducentvdc septemvigintiducentile range 二百二十七分位距 P0.441 P99.559 中間二百二十七分之二百二十五 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f290"
      });
      items.push({
        title: "清除二百二十七分位距比練習成績（" + e497.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "septemvigintiducentvdc-clear",
        hay: "septemvigintiducentvdc septemvigintiducentile range 二百二十七分位距 P0.441 P99.559 組內 清除 成績 練習 clear shift+ctrl+alt+f290"
      });
    }
    /* homepage-round498：課堂二百二十八分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage498QoctovigintiducentvdcState) {
      var e498 = window.__homepage498QoctovigintiducentvdcState();
      items.push({
        title: e498.open
          ? "關閉課堂二百二十八分位距比（目前 " + e498.numberText + "）"
          : "開啟課堂二百二十八分位距比（大圖依 x 分低半與高半，各算二百二十八分位距散布（組內殘差排好後 P99.561 減 P0.439，只看中間二百二十八分之二百二十六），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e498.numberText + "，" + e498.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "octovigintiducentvdc-toggle",
        hay: "octovigintiducentvdc octovigintiducentile range 二百二十八分位距 P0.439 P99.561 中間二百二十八分之二百二十六 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f291"
      });
      items.push({
        title: "清除二百二十八分位距比練習成績（" + e498.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "octovigintiducentvdc-clear",
        hay: "octovigintiducentvdc octovigintiducentile range 二百二十八分位距 P0.439 P99.561 組內 清除 成績 練習 clear shift+ctrl+alt+f291"
      });
    }
    /* homepage-round499：課堂二百二十九分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage499QnovemvigintiducentvdcState) {
      var e499 = window.__homepage499QnovemvigintiducentvdcState();
      items.push({
        title: e499.open
          ? "關閉課堂二百二十九分位距比（目前 " + e499.numberText + "）"
          : "開啟課堂二百二十九分位距比（大圖依 x 分低半與高半，各算二百二十九分位距散布（組內殘差排好後 P99.563 減 P0.437，只看中間二百二十九分之二百二十七），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e499.numberText + "，" + e499.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "novemvigintiducentvdc-toggle",
        hay: "novemvigintiducentvdc novemvigintiducentile range 二百二十九分位距 P0.437 P99.563 中間二百二十九分之二百二十七 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f292"
      });
      items.push({
        title: "清除二百二十九分位距比練習成績（" + e499.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "novemvigintiducentvdc-clear",
        hay: "novemvigintiducentvdc novemvigintiducentile range 二百二十九分位距 P0.437 P99.563 組內 清除 成績 練習 clear shift+ctrl+alt+f292"
      });
    }
    /* homepage-round500：課堂二百三十分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage500QtrigintiducentvdcState) {
      var e500 = window.__homepage500QtrigintiducentvdcState();
      items.push({
        title: e500.open
          ? "關閉課堂二百三十分位距比（目前 " + e500.numberText + "）"
          : "開啟課堂二百三十分位距比（大圖依 x 分低半與高半，各算二百三十分位距散布（組內殘差排好後 P99.565 減 P0.435，只看中間二百三十分之二百二十八），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e500.numberText + "，" + e500.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "trigintiducentvdc-toggle",
        hay: "trigintiducentvdc trigintiducentile range 二百三十分位距 P0.435 P99.565 中間二百三十分之二百二十八 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f293"
      });
      items.push({
        title: "清除二百三十分位距比練習成績（" + e500.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "trigintiducentvdc-clear",
        hay: "trigintiducentvdc trigintiducentile range 二百三十分位距 P0.435 P99.565 組內 清除 成績 練習 clear shift+ctrl+alt+f293"
      });
    }
    /* homepage-round501：課堂二百三十一分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage501QuntrigintiducentvdcState) {
      var e501 = window.__homepage501QuntrigintiducentvdcState();
      items.push({
        title: e501.open
          ? "關閉課堂二百三十一分位距比（目前 " + e501.numberText + "）"
          : "開啟課堂二百三十一分位距比（大圖依 x 分低半與高半，各算二百三十一分位距散布（組內殘差排好後 P99.567 減 P0.433，只看中間二百三十一分之二百二十九），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e501.numberText + "，" + e501.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "untrigintiducentvdc-toggle",
        hay: "untrigintiducentvdc untrigintiducentile range 二百三十一分位距 P0.433 P99.567 中間二百三十一分之二百二十九 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f294"
      });
      items.push({
        title: "清除二百三十一分位距比練習成績（" + e501.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "untrigintiducentvdc-clear",
        hay: "untrigintiducentvdc untrigintiducentile range 二百三十一分位距 P0.433 P99.567 組內 清除 成績 練習 clear shift+ctrl+alt+f294"
      });
    }
    /* homepage-round502：課堂二百三十二分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage502QduotrigintiducentvdcState) {
      var e502 = window.__homepage502QduotrigintiducentvdcState();
      items.push({
        title: e502.open
          ? "關閉課堂二百三十二分位距比（目前 " + e502.numberText + "）"
          : "開啟課堂二百三十二分位距比（大圖依 x 分低半與高半，各算二百三十二分位距散布（組內殘差排好後 P99.569 減 P0.431，只看中間二百三十二分之二百三十），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e502.numberText + "，" + e502.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "duotrigintiducentvdc-toggle",
        hay: "duotrigintiducentvdc duotrigintiducentile range 二百三十二分位距 P0.431 P99.569 中間二百三十二分之二百三十 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f295"
      });
      items.push({
        title: "清除二百三十二分位距比練習成績（" + e502.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "duotrigintiducentvdc-clear",
        hay: "duotrigintiducentvdc duotrigintiducentile range 二百三十二分位距 P0.431 P99.569 組內 清除 成績 練習 clear shift+ctrl+alt+f295"
      });
    }
    /* homepage-round503：課堂二百三十三分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage503QtritrigintiducentvdcState) {
      var e503 = window.__homepage503QtritrigintiducentvdcState();
      items.push({
        title: e503.open
          ? "關閉課堂二百三十三分位距比（目前 " + e503.numberText + "）"
          : "開啟課堂二百三十三分位距比（大圖依 x 分低半與高半，各算二百三十三分位距散布（組內殘差排好後 P99.571 減 P0.429，只看中間二百三十三分之二百三十一），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e503.numberText + "，" + e503.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "tritrigintiducentvdc-toggle",
        hay: "tritrigintiducentvdc tritrigintiducentile range 二百三十三分位距 P0.429 P99.571 中間二百三十三分之二百三十一 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f296"
      });
      items.push({
        title: "清除二百三十三分位距比練習成績（" + e503.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "tritrigintiducentvdc-clear",
        hay: "tritrigintiducentvdc tritrigintiducentile range 二百三十三分位距 P0.429 P99.571 組內 清除 成績 練習 clear shift+ctrl+alt+f296"
      });
    }
    /* homepage-round504：課堂二百三十四分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage504QquattuortrigintiducentvdcState) {
      var e504 = window.__homepage504QquattuortrigintiducentvdcState();
      items.push({
        title: e504.open
          ? "關閉課堂二百三十四分位距比（目前 " + e504.numberText + "）"
          : "開啟課堂二百三十四分位距比（大圖依 x 分低半與高半，各算二百三十四分位距散布（組內殘差排好後 P99.573 減 P0.427，只看中間二百三十四分之二百三十二），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e504.numberText + "，" + e504.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "quattuortrigintiducentvdc-toggle",
        hay: "quattuortrigintiducentvdc quattuortrigintiducentile range 二百三十四分位距 P0.427 P99.573 中間二百三十四分之二百三十二 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f297"
      });
      items.push({
        title: "清除二百三十四分位距比練習成績（" + e504.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "quattuortrigintiducentvdc-clear",
        hay: "quattuortrigintiducentvdc quattuortrigintiducentile range 二百三十四分位距 P0.427 P99.573 組內 清除 成績 練習 clear shift+ctrl+alt+f297"
      });
    }
    /* homepage-round505：課堂二百三十五分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage505QquinquetrigintiducentvdcState) {
      var e505 = window.__homepage505QquinquetrigintiducentvdcState();
      items.push({
        title: e505.open
          ? "關閉課堂二百三十五分位距比（目前 " + e505.numberText + "）"
          : "開啟課堂二百三十五分位距比（大圖依 x 分低半與高半，各算二百三十五分位距散布（組內殘差排好後 P99.574 減 P0.426，只看中間二百三十五分之二百三十三），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e505.numberText + "，" + e505.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "quinquetrigintiducentvdc-toggle",
        hay: "quinquetrigintiducentvdc quinquetrigintiducentile range 二百三十五分位距 P0.426 P99.574 中間二百三十五分之二百三十三 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f298"
      });
      items.push({
        title: "清除二百三十五分位距比練習成績（" + e505.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "quinquetrigintiducentvdc-clear",
        hay: "quinquetrigintiducentvdc quinquetrigintiducentile range 二百三十五分位距 P0.426 P99.574 組內 清除 成績 練習 clear shift+ctrl+alt+f298"
      });
    }
    /* homepage-round506：課堂二百三十六分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage506QsextrigintiducentvdcState) {
      var e506 = window.__homepage506QsextrigintiducentvdcState();
      items.push({
        title: e506.open
          ? "關閉課堂二百三十六分位距比（目前 " + e506.numberText + "）"
          : "開啟課堂二百三十六分位距比（大圖依 x 分低半與高半，各算二百三十六分位距散布（組內殘差排好後 P99.576 減 P0.424，只看中間二百三十六分之二百三十四），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e506.numberText + "，" + e506.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "sextrigintiducentvdc-toggle",
        hay: "sextrigintiducentvdc sextrigintiducentile range 二百三十六分位距 P0.424 P99.576 中間二百三十六分之二百三十四 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f299"
      });
      items.push({
        title: "清除二百三十六分位距比練習成績（" + e506.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "sextrigintiducentvdc-clear",
        hay: "sextrigintiducentvdc sextrigintiducentile range 二百三十六分位距 P0.424 P99.576 組內 清除 成績 練習 clear shift+ctrl+alt+f299"
      });
    }
    /* homepage-round507：課堂二百三十七分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage507QseptemtrigintiducentvdcState) {
      var e507 = window.__homepage507QseptemtrigintiducentvdcState();
      items.push({
        title: e507.open
          ? "關閉課堂二百三十七分位距比（目前 " + e507.numberText + "）"
          : "開啟課堂二百三十七分位距比（大圖依 x 分低半與高半，各算二百三十七分位距散布（組內殘差排好後 P99.578 減 P0.422，只看中間二百三十七分之二百三十五），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e507.numberText + "，" + e507.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "septemtrigintiducentvdc-toggle",
        hay: "septemtrigintiducentvdc septemtrigintiducentile range 二百三十七分位距 P0.422 P99.578 中間二百三十七分之二百三十五 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f299"
      });
      items.push({
        title: "清除二百三十七分位距比練習成績（" + e507.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "septemtrigintiducentvdc-clear",
        hay: "septemtrigintiducentvdc septemtrigintiducentile range 二百三十七分位距 P0.422 P99.578 組內 清除 成績 練習 clear shift+ctrl+alt+f299"
      });
    }
    /* homepage-round508：課堂二百三十八分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage508QoctotrigintiducentvdcState) {
      var e508 = window.__homepage508QoctotrigintiducentvdcState();
      items.push({
        title: e508.open
          ? "關閉課堂二百三十八分位距比（目前 " + e508.numberText + "）"
          : "開啟課堂二百三十八分位距比（大圖依 x 分低半與高半，各算二百三十八分位距散布（組內殘差排好後 P99.580 減 P0.420，只看中間二百三十八分之二百三十六），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e508.numberText + "，" + e508.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "octotrigintiducentvdc-toggle",
        hay: "octotrigintiducentvdc octotrigintiducentile range 二百三十八分位距 P0.420 P99.580 中間二百三十八分之二百三十六 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f301"
      });
      items.push({
        title: "清除二百三十八分位距比練習成績（" + e508.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "octotrigintiducentvdc-clear",
        hay: "octotrigintiducentvdc octotrigintiducentile range 二百三十八分位距 P0.420 P99.580 組內 清除 成績 練習 clear shift+ctrl+alt+f301"
      });
    }
    /* homepage-round509：課堂二百三十九分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage509QnovemtrigintiducentvdcState) {
      var e509 = window.__homepage509QnovemtrigintiducentvdcState();
      items.push({
        title: e509.open
          ? "關閉課堂二百三十九分位距比（目前 " + e509.numberText + "）"
          : "開啟課堂二百三十九分位距比（大圖依 x 分低半與高半，各算二百三十九分位距散布（組內殘差排好後 P99.582 減 P0.418，只看中間二百三十九分之二百三十七），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e509.numberText + "，" + e509.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "novemtrigintiducentvdc-toggle",
        hay: "novemtrigintiducentvdc novemtrigintiducentile range 二百三十九分位距 P0.418 P99.582 中間二百三十九分之二百三十七 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f302"
      });
      items.push({
        title: "清除二百三十九分位距比練習成績（" + e509.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "novemtrigintiducentvdc-clear",
        hay: "novemtrigintiducentvdc novemtrigintiducentile range 二百三十九分位距 P0.418 P99.582 組內 清除 成績 練習 clear shift+ctrl+alt+f302"
      });
    }
    /* homepage-round510：課堂二百四十分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage510QquadragintaducentvdcState) {
      var e510 = window.__homepage510QquadragintaducentvdcState();
      items.push({
        title: e510.open
          ? "關閉課堂二百四十分位距比（目前 " + e510.numberText + "）"
          : "開啟課堂二百四十分位距比（大圖依 x 分低半與高半，各算二百四十分位距散布（組內殘差排好後 P99.583 減 P0.417，只看中間二百四十分之二百三十八），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e510.numberText + "，" + e510.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "quadragintaducentvdc-toggle",
        hay: "quadragintaducentvdc quadragintaducentile range 二百四十分位距 P0.417 P99.583 中間二百四十分之二百三十八 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f303"
      });
      items.push({
        title: "清除二百四十分位距比練習成績（" + e510.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "quadragintaducentvdc-clear",
        hay: "quadragintaducentvdc quadragintaducentile range 二百四十分位距 P0.417 P99.583 組內 清除 成績 練習 clear shift+ctrl+alt+f303"
      });
    }
    /* homepage-round511：課堂二百四十一分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage511QununquadragintaducentvdcState) {
      var e511 = window.__homepage511QununquadragintaducentvdcState();
      items.push({
        title: e511.open
          ? "關閉課堂二百四十一分位距比（目前 " + e511.numberText + "）"
          : "開啟課堂二百四十一分位距比（大圖依 x 分低半與高半，各算二百四十一分位距散布（組內殘差排好後 P99.585 減 P0.415，只看中間二百四十一分之二百三十九），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e511.numberText + "，" + e511.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "unquadragintaducentvdc-toggle",
        hay: "unquadragintaducentvdc unquadragintaducentile range 二百四十一分位距 P0.415 P99.585 中間二百四十一分之二百三十九 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f304"
      });
      items.push({
        title: "清除二百四十一分位距比練習成績（" + e511.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "unquadragintaducentvdc-clear",
        hay: "unquadragintaducentvdc unquadragintaducentile range 二百四十一分位距 P0.415 P99.585 組內 清除 成績 練習 clear shift+ctrl+alt+f304"
      });
    }
    /* homepage-round512：課堂二百四十二分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage512QunduoquadragintaducentvdcState) {
      var e512 = window.__homepage512QunduoquadragintaducentvdcState();
      items.push({
        title: e512.open
          ? "關閉課堂二百四十二分位距比（目前 " + e512.numberText + "）"
          : "開啟課堂二百四十二分位距比（大圖依 x 分低半與高半，各算二百四十二分位距散布（組內殘差排好後 P99.587 減 P0.413，只看中間二百四十二分之二百四十），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e512.numberText + "，" + e512.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "duoquadragintaducentvdc-toggle",
        hay: "duoquadragintaducentvdc duoquadragintaducentile range 二百四十二分位距 P0.413 P99.587 中間二百四十二分之二百四十 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f305"
      });
      items.push({
        title: "清除二百四十二分位距比練習成績（" + e512.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "duoquadragintaducentvdc-clear",
        hay: "duoquadragintaducentvdc duoquadragintaducentile range 二百四十二分位距 P0.413 P99.587 組內 清除 成績 練習 clear shift+ctrl+alt+f305"
      });
    }
    /* homepage-round513：課堂二百四十三分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage513QuntriquadragintaducentvdcState) {
      var e513 = window.__homepage513QuntriquadragintaducentvdcState();
      items.push({
        title: e513.open
          ? "關閉課堂二百四十三分位距比（目前 " + e513.numberText + "）"
          : "開啟課堂二百四十三分位距比（大圖依 x 分低半與高半，各算二百四十三分位距散布（組內殘差排好後 P99.588 減 P0.412，只看中間二百四十三分之二百四十一），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e513.numberText + "，" + e513.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "triquadragintaducentvdc-toggle",
        hay: "triquadragintaducentvdc triquadragintaducentile range 二百四十三分位距 P0.412 P99.588 中間二百四十三分之二百四十一 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f306"
      });
      items.push({
        title: "清除二百四十三分位距比練習成績（" + e513.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "triquadragintaducentvdc-clear",
        hay: "triquadragintaducentvdc triquadragintaducentile range 二百四十三分位距 P0.412 P99.588 組內 清除 成績 練習 clear shift+ctrl+alt+f306"
      });
    }
    /* homepage-round514：課堂二百四十四分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage514QunquattuorquadragintaducentvdcState) {
      var e514 = window.__homepage514QunquattuorquadragintaducentvdcState();
      items.push({
        title: e514.open
          ? "關閉課堂二百四十四分位距比（目前 " + e514.numberText + "）"
          : "開啟課堂二百四十四分位距比（大圖依 x 分低半與高半，各算二百四十四分位距散布（組內殘差排好後 P99.590 減 P0.410，只看中間二百四十四分之二百四十二），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e514.numberText + "，" + e514.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "quattuorquadragintaducentvdc-toggle",
        hay: "quattuorquadragintaducentvdc quattuorquadragintaducentile range 二百四十四分位距 P0.410 P99.590 中間二百四十四分之二百四十二 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f307"
      });
      items.push({
        title: "清除二百四十四分位距比練習成績（" + e514.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "quattuorquadragintaducentvdc-clear",
        hay: "quattuorquadragintaducentvdc quattuorquadragintaducentile range 二百四十四分位距 P0.410 P99.590 組內 清除 成績 練習 clear shift+ctrl+alt+f307"
      });
    }
    /* homepage-round515：課堂二百四十五分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage515QunquinquequadragintaducentvdcState) {
      var e515 = window.__homepage515QunquinquequadragintaducentvdcState();
      items.push({
        title: e515.open
          ? "關閉課堂二百四十五分位距比（目前 " + e515.numberText + "）"
          : "開啟課堂二百四十五分位距比（大圖依 x 分低半與高半，各算二百四十五分位距散布（組內殘差排好後 P99.592 減 P0.408，只看中間二百四十五分之二百四十三），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e515.numberText + "，" + e515.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "quinquequadragintaducentvdc-toggle",
        hay: "quinquequadragintaducentvdc quinquequadragintaducentile range 二百四十五分位距 P0.408 P99.592 中間二百四十五分之二百四十三 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f308"
      });
      items.push({
        title: "清除二百四十五分位距比練習成績（" + e515.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "quinquequadragintaducentvdc-clear",
        hay: "quinquequadragintaducentvdc quinquequadragintaducentile range 二百四十五分位距 P0.408 P99.592 組內 清除 成績 練習 clear shift+ctrl+alt+f308"
      });
    }
    /* homepage-round516：課堂二百四十六分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage516QunsexquadragintaducentvdcState) {
      var e516 = window.__homepage516QunsexquadragintaducentvdcState();
      items.push({
        title: e516.open
          ? "關閉課堂二百四十六分位距比（目前 " + e516.numberText + "）"
          : "開啟課堂二百四十六分位距比（大圖依 x 分低半與高半，各算二百四十六分位距散布（組內殘差排好後 P99.593 減 P0.407，只看中間二百四十六分之二百四十四），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e516.numberText + "，" + e516.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "sexquadragintaducentvdc-toggle",
        hay: "sexquadragintaducentvdc sexquadragintaducentile range 二百四十六分位距 P0.407 P99.593 中間二百四十六分之二百四十四 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f309"
      });
      items.push({
        title: "清除二百四十六分位距比練習成績（" + e516.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "sexquadragintaducentvdc-clear",
        hay: "sexquadragintaducentvdc sexquadragintaducentile range 二百四十六分位距 P0.407 P99.593 組內 清除 成績 練習 clear shift+ctrl+alt+f309"
      });
    }
    /* homepage-round517：課堂二百四十七分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage517QunseptemquadragintaducentvdcState) {
      var e517 = window.__homepage517QunseptemquadragintaducentvdcState();
      items.push({
        title: e517.open
          ? "關閉課堂二百四十七分位距比（目前 " + e517.numberText + "）"
          : "開啟課堂二百四十七分位距比（大圖依 x 分低半與高半，各算二百四十七分位距散布（組內殘差排好後 P99.595 減 P0.405，只看中間二百四十七分之二百四十五），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e517.numberText + "，" + e517.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "septemquadragintaducentvdc-toggle",
        hay: "septemquadragintaducentvdc septemquadragintaducentile range 二百四十七分位距 P0.405 P99.595 中間二百四十七分之二百四十五 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f310"
      });
      items.push({
        title: "清除二百四十七分位距比練習成績（" + e517.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "septemquadragintaducentvdc-clear",
        hay: "septemquadragintaducentvdc septemquadragintaducentile range 二百四十七分位距 P0.405 P99.595 組內 清除 成績 練習 clear shift+ctrl+alt+f310"
      });
    }
    /* homepage-round518：課堂二百四十八分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage518QunoctoquadragintaducentvdcState) {
      var e518 = window.__homepage518QunoctoquadragintaducentvdcState();
      items.push({
        title: e518.open
          ? "關閉課堂二百四十八分位距比（目前 " + e518.numberText + "）"
          : "開啟課堂二百四十八分位距比（大圖依 x 分低半與高半，各算二百四十八分位距散布（組內殘差排好後 P99.597 減 P0.403，只看中間二百四十八分之二百四十六），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e518.numberText + "，" + e518.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "octoquadragintaducentvdc-toggle",
        hay: "octoquadragintaducentvdc octoquadragintaducentile range 二百四十八分位距 P0.403 P99.597 中間二百四十八分之二百四十六 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f311"
      });
      items.push({
        title: "清除二百四十八分位距比練習成績（" + e518.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "octoquadragintaducentvdc-clear",
        hay: "octoquadragintaducentvdc octoquadragintaducentile range 二百四十八分位距 P0.403 P99.597 組內 清除 成績 練習 clear shift+ctrl+alt+f311"
      });
    }
    /* homepage-round519：課堂二百四十九分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage519QunnovemquadragintaducentvdcState) {
      var e519 = window.__homepage519QunnovemquadragintaducentvdcState();
      items.push({
        title: e519.open
          ? "關閉課堂二百四十九分位距比（目前 " + e519.numberText + "）"
          : "開啟課堂二百四十九分位距比（大圖依 x 分低半與高半，各算二百四十九分位距散布（組內殘差排好後 P99.598 減 P0.402，只看中間二百四十九分之二百四十七），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e519.numberText + "，" + e519.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "novemquadragintaducentvdc-toggle",
        hay: "novemquadragintaducentvdc novemquadragintaducentile range 二百四十九分位距 P0.402 P99.598 中間二百四十九分之二百四十七 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f312"
      });
      items.push({
        title: "清除二百四十九分位距比練習成績（" + e519.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "novemquadragintaducentvdc-clear",
        hay: "novemquadragintaducentvdc novemquadragintaducentile range 二百四十九分位距 P0.402 P99.598 組內 清除 成績 練習 clear shift+ctrl+alt+f312"
      });
    }
    /* homepage-round520：課堂二百五十分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage520QquinquagintaducentvdcState) {
      var e520 = window.__homepage520QquinquagintaducentvdcState();
      items.push({
        title: e520.open
          ? "關閉課堂二百五十分位距比（目前 " + e520.numberText + "）"
          : "開啟課堂二百五十分位距比（大圖依 x 分低半與高半，各算二百五十分位距散布（組內殘差排好後 P99.6 減 P0.4，只看中間二百五十分之二百四十八），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e520.numberText + "，" + e520.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "quinquagintaducentvdc-toggle",
        hay: "quinquagintaducentvdc quinquagintaducentile range 二百五十分位距 P0.4 P99.6 中間二百五十分之二百四十八 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f313"
      });
      items.push({
        title: "清除二百五十分位距比練習成績（" + e520.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "quinquagintaducentvdc-clear",
        hay: "quinquagintaducentvdc quinquagintaducentile range 二百五十分位距 P0.4 P99.6 組內 清除 成績 練習 clear shift+ctrl+alt+f313"
      });
    }
    /* homepage-round521：課堂二百五十一分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage521QunquinquagintaducentvdcState) {
      var e521 = window.__homepage521QunquinquagintaducentvdcState();
      items.push({
        title: e521.open
          ? "關閉課堂二百五十一分位距比（目前 " + e521.numberText + "）"
          : "開啟課堂二百五十一分位距比（大圖依 x 分低半與高半，各算二百五十一分位距散布（組內殘差排好後 P99.602 減 P0.398，只看中間二百五十一分之二百四十九），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e521.numberText + "，" + e521.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "unquinquagintaducentvdc-toggle",
        hay: "unquinquagintaducentvdc unquinquagintaducentile range 二百五十一分位距 P0.398 P99.602 中間二百五十一分之二百四十九 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f314"
      });
      items.push({
        title: "清除二百五十一分位距比練習成績（" + e521.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "unquinquagintaducentvdc-clear",
        hay: "unquinquagintaducentvdc unquinquagintaducentile range 二百五十一分位距 P0.398 P99.602 組內 清除 成績 練習 clear shift+ctrl+alt+f314"
      });
    }
    /* homepage-round522：課堂二百五十二分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage522QduoquinquagintaducentvdcState) {
      var e522 = window.__homepage522QduoquinquagintaducentvdcState();
      items.push({
        title: e522.open
          ? "關閉課堂二百五十二分位距比（目前 " + e522.numberText + "）"
          : "開啟課堂二百五十二分位距比（大圖依 x 分低半與高半，各算二百五十二分位距散布（組內殘差排好後 P99.603 減 P0.397，只看中間二百五十二分之二百五十），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e522.numberText + "，" + e522.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "duoquinquagintaducentvdc-toggle",
        hay: "duoquinquagintaducentvdc duoquinquagintaducentile range 二百五十二分位距 P0.397 P99.603 中間二百五十二分之二百五十 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f315"
      });
      items.push({
        title: "清除二百五十二分位距比練習成績（" + e522.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "duoquinquagintaducentvdc-clear",
        hay: "duoquinquagintaducentvdc duoquinquagintaducentile range 二百五十二分位距 P0.397 P99.603 組內 清除 成績 練習 clear shift+ctrl+alt+f315"
      });
    }
    /* homepage-round523：課堂二百五十三分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage523QtriquinquagintaducentvdcState) {
      var e523 = window.__homepage523QtriquinquagintaducentvdcState();
      items.push({
        title: e523.open
          ? "關閉課堂二百五十三分位距比（目前 " + e523.numberText + "）"
          : "開啟課堂二百五十三分位距比（大圖依 x 分低半與高半，各算二百五十三分位距散布（組內殘差排好後 P99.605 減 P0.395，只看中間二百五十三分之二百五十一），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e523.numberText + "，" + e523.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "triquinquagintaducentvdc-toggle",
        hay: "triquinquagintaducentvdc triquinquagintaducentile range 二百五十三分位距 P0.395 P99.605 中間二百五十三分之二百五十一 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f315"
      });
      items.push({
        title: "清除二百五十三分位距比練習成績（" + e523.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "triquinquagintaducentvdc-clear",
        hay: "triquinquagintaducentvdc triquinquagintaducentile range 二百五十三分位距 P0.395 P99.605 組內 清除 成績 練習 clear shift+ctrl+alt+f315"
      });
    }
    /* homepage-round524：課堂二百五十四分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage524QquattuorquinquagintaducentvdcState) {
      var e524 = window.__homepage524QquattuorquinquagintaducentvdcState();
      items.push({
        title: e524.open
          ? "關閉課堂二百五十四分位距比（目前 " + e524.numberText + "）"
          : "開啟課堂二百五十四分位距比（大圖依 x 分低半與高半，各算二百五十四分位距散布（組內殘差排好後 P99.606 減 P0.394，只看中間二百五十四分之二百五十二），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e524.numberText + "，" + e524.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "quattuorquinquagintaducentvdc-toggle",
        hay: "quattuorquinquagintaducentvdc quattuorquinquagintaducentile range 二百五十四分位距 P0.394 P99.606 中間二百五十四分之二百五十二 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f317"
      });
      items.push({
        title: "清除二百五十四分位距比練習成績（" + e524.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "quattuorquinquagintaducentvdc-clear",
        hay: "quattuorquinquagintaducentvdc quattuorquinquagintaducentile range 二百五十四分位距 P0.394 P99.606 組內 清除 成績 練習 clear shift+ctrl+alt+f317"
      });
    }
    /* homepage-round525：課堂二百五十五分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage525QquinquequinquagintaducentvdcState) {
      var e525 = window.__homepage525QquinquequinquagintaducentvdcState();
      items.push({
        title: e525.open
          ? "關閉課堂二百五十五分位距比（目前 " + e525.numberText + "）"
          : "開啟課堂二百五十五分位距比（大圖依 x 分低半與高半，各算二百五十五分位距散布（組內殘差排好後 P99.608 減 P0.392，只看中間二百五十五分之二百五十三），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e525.numberText + "，" + e525.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "quinquequinquagintaducentvdc-toggle",
        hay: "quinquequinquagintaducentvdc quinquequinquagintaducentile range 二百五十五分位距 P0.392 P99.608 中間二百五十五分之二百五十三 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f318"
      });
      items.push({
        title: "清除二百五十五分位距比練習成績（" + e525.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "quinquequinquagintaducentvdc-clear",
        hay: "quinquequinquagintaducentvdc quinquequinquagintaducentile range 二百五十五分位距 P0.392 P99.608 組內 清除 成績 練習 clear shift+ctrl+alt+f318"
      });
    }
    /* homepage-round526：課堂二百五十六分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage526QsexquinquagintaducentvdcState) {
      var e526 = window.__homepage526QsexquinquagintaducentvdcState();
      items.push({
        title: e526.open
          ? "關閉課堂二百五十六分位距比（目前 " + e526.numberText + "）"
          : "開啟課堂二百五十六分位距比（大圖依 x 分低半與高半，各算二百五十六分位距散布（組內殘差排好後 P99.609 減 P0.391，只看中間二百五十六分之二百五十四），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e526.numberText + "，" + e526.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "sexquinquagintaducentvdc-toggle",
        hay: "sexquinquagintaducentvdc sexquinquagintaducentile range 二百五十六分位距 P0.391 P99.609 中間二百五十六分之二百五十四 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f319"
      });
      items.push({
        title: "清除二百五十六分位距比練習成績（" + e526.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "sexquinquagintaducentvdc-clear",
        hay: "sexquinquagintaducentvdc sexquinquagintaducentile range 二百五十六分位距 P0.391 P99.609 組內 清除 成績 練習 clear shift+ctrl+alt+f319"
      });
    }
    /* homepage-round527：課堂二百五十七分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage527QseptemquinquagintaducentvdcState) {
      var e527 = window.__homepage527QseptemquinquagintaducentvdcState();
      items.push({
        title: e527.open
          ? "關閉課堂二百五十七分位距比（目前 " + e527.numberText + "）"
          : "開啟課堂二百五十七分位距比（大圖依 x 分低半與高半，各算二百五十七分位距散布（組內殘差排好後 P99.611 減 P0.389，只看中間二百五十七分之二百五十五），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e527.numberText + "，" + e527.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "septemquinquagintaducentvdc-toggle",
        hay: "septemquinquagintaducentvdc septemquinquagintaducentile range 二百五十七分位距 P0.389 P99.611 中間二百五十七分之二百五十五 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f319"
      });
      items.push({
        title: "清除二百五十七分位距比練習成績（" + e527.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "septemquinquagintaducentvdc-clear",
        hay: "septemquinquagintaducentvdc septemquinquagintaducentile range 二百五十七分位距 P0.389 P99.611 組內 清除 成績 練習 clear shift+ctrl+alt+f319"
      });
    }
    /* homepage-round528：課堂二百五十八分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage528QoctoquinquagintaducentvdcState) {
      var e528 = window.__homepage528QoctoquinquagintaducentvdcState();
      items.push({
        title: e528.open
          ? "關閉課堂二百五十八分位距比（目前 " + e528.numberText + "）"
          : "開啟課堂二百五十八分位距比（大圖依 x 分低半與高半，各算二百五十八分位距散布（組內殘差排好後 P99.612 減 P0.388，只看中間二百五十八分之二百五十六），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e528.numberText + "，" + e528.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "octoquinquagintaducentvdc-toggle",
        hay: "octoquinquagintaducentvdc octoquinquagintaducentile range 二百五十八分位距 P0.388 P99.612 中間二百五十八分之二百五十六 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f321"
      });
      items.push({
        title: "清除二百五十八分位距比練習成績（" + e528.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "octoquinquagintaducentvdc-clear",
        hay: "octoquinquagintaducentvdc octoquinquagintaducentile range 二百五十八分位距 P0.388 P99.612 組內 清除 成績 練習 clear shift+ctrl+alt+f321"
      });
    }
    /* homepage-round529：課堂二百五十九分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage529QnovemquinquagintaducentvdcState) {
      var e529 = window.__homepage529QnovemquinquagintaducentvdcState();
      items.push({
        title: e529.open
          ? "關閉課堂二百五十九分位距比（目前 " + e529.numberText + "）"
          : "開啟課堂二百五十九分位距比（大圖依 x 分低半與高半，各算二百五十九分位距散布（組內殘差排好後 P99.614 減 P0.386，只看中間二百五十九分之二百五十七），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e529.numberText + "，" + e529.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "novemquinquagintaducentvdc-toggle",
        hay: "novemquinquagintaducentvdc novemquinquagintaducentile range 二百五十九分位距 P0.386 P99.614 中間二百五十九分之二百五十七 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f322"
      });
      items.push({
        title: "清除二百五十九分位距比練習成績（" + e529.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "novemquinquagintaducentvdc-clear",
        hay: "novemquinquagintaducentvdc novemquinquagintaducentile range 二百五十九分位距 P0.386 P99.614 組內 清除 成績 練習 clear shift+ctrl+alt+f322"
      });
    }
    /* homepage-round530：課堂二百六十分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage530QsexagintaducentvdcState) {
      var e530 = window.__homepage530QsexagintaducentvdcState();
      items.push({
        title: e530.open
          ? "關閉課堂二百六十分位距比（目前 " + e530.numberText + "）"
          : "開啟課堂二百六十分位距比（大圖依 x 分低半與高半，各算二百六十分位距散布（組內殘差排好後 P99.615 減 P0.385，只看中間二百六十分之二百五十八），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e530.numberText + "，" + e530.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "sexagintaducentvdc-toggle",
        hay: "sexagintaducentvdc sexagintaducentile range 二百六十分位距 P0.385 P99.615 中間二百六十分之二百五十八 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f323"
      });
      items.push({
        title: "清除二百六十分位距比練習成績（" + e530.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "sexagintaducentvdc-clear",
        hay: "sexagintaducentvdc sexagintaducentile range 二百六十分位距 P0.385 P99.615 組內 清除 成績 練習 clear shift+ctrl+alt+f323"
      });
    }
    /* homepage-round531：課堂二百六十一分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage531QunsexagintaducentvdcState) {
      var e531 = window.__homepage531QunsexagintaducentvdcState();
      items.push({
        title: e531.open
          ? "關閉課堂二百六十一分位距比（目前 " + e531.numberText + "）"
          : "開啟課堂二百六十一分位距比（大圖依 x 分低半與高半，各算二百六十一分位距散布（組內殘差排好後 P99.617 減 P0.383，只看中間二百六十一分之二百五十九），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e531.numberText + "，" + e531.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "unsexagintaducentvdc-toggle",
        hay: "unsexagintaducentvdc unsexagintaducentile range 二百六十一分位距 P0.383 P99.617 中間二百六十一分之二百五十九 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f324"
      });
      items.push({
        title: "清除二百六十一分位距比練習成績（" + e531.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "unsexagintaducentvdc-clear",
        hay: "unsexagintaducentvdc unsexagintaducentile range 二百六十一分位距 P0.383 P99.617 組內 清除 成績 練習 clear shift+ctrl+alt+f324"
      });
    }
    /* homepage-round532：課堂二百六十二分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage532QduosexagintaducentvdcState) {
      var e532 = window.__homepage532QduosexagintaducentvdcState();
      items.push({
        title: e532.open
          ? "關閉課堂二百六十二分位距比（目前 " + e532.numberText + "）"
          : "開啟課堂二百六十二分位距比（大圖依 x 分低半與高半，各算二百六十二分位距散布（組內殘差排好後 P99.618 減 P0.382，只看中間二百六十二分之二百六十），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e532.numberText + "，" + e532.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "duosexagintaducentvdc-toggle",
        hay: "duosexagintaducentvdc duosexagintaducentile range 二百六十二分位距 P0.382 P99.618 中間二百六十二分之二百六十 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f325"
      });
      items.push({
        title: "清除二百六十二分位距比練習成績（" + e532.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "duosexagintaducentvdc-clear",
        hay: "duosexagintaducentvdc duosexagintaducentile range 二百六十二分位距 P0.382 P99.618 組內 清除 成績 練習 clear shift+ctrl+alt+f325"
      });
    }
    /* homepage-round539：課堂二百六十九分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage539QnovemsexagintaducentvdcState) {
      var e539 = window.__homepage539QnovemsexagintaducentvdcState();
      items.push({
        title: e539.open
          ? "關閉課堂二百六十九分位距比（目前 " + e539.numberText + "）"
          : "開啟課堂二百六十九分位距比（大圖依 x 分低半與高半，各算二百六十九分位距散布（組內殘差排好後 P99.628 減 P0.372，只看中間二百六十九分之二百六十七），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e539.numberText + "，" + e539.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "novemsexagintaducentvdc-toggle",
        hay: "novemsexagintaducentvdc novemsexagintaducentile range 二百六十九分位距 P0.372 P99.628 中間二百六十九分之二百六十七 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f332"
      });
      items.push({
        title: "清除二百六十九分位距比練習成績（" + e539.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "novemsexagintaducentvdc-clear",
        hay: "novemsexagintaducentvdc novemsexagintaducentile range 二百六十九分位距 P0.372 P99.628 組內 清除 成績 練習 clear shift+ctrl+alt+f332"
      });
    }
    /* homepage-round540：課堂二百七十分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage540QseptuagintaducentvdcState) {
      var e540 = window.__homepage540QseptuagintaducentvdcState();
      items.push({
        title: e540.open
          ? "關閉課堂二百七十分位距比（目前 " + e540.numberText + "）"
          : "開啟課堂二百七十分位距比（大圖依 x 分低半與高半，各算二百七十分位距散布（組內殘差排好後 P99.630 減 P0.370，只看中間二百七十分之二百六十八），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e540.numberText + "，" + e540.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "septuagintaducentvdc-toggle",
        hay: "septuagintaducentvdc septuagintaducentile range 二百七十分位距 P0.370 P99.630 中間二百七十分之二百六十八 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f333"
      });
      items.push({
        title: "清除二百七十分位距比練習成績（" + e540.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "septuagintaducentvdc-clear",
        hay: "septuagintaducentvdc septuagintaducentile range 二百七十分位距 P0.370 P99.630 組內 清除 成績 練習 clear shift+ctrl+alt+f333"
      });
    }
    /* homepage-round541：課堂二百七十一分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage541QunseptuagintaducentvdcState) {
      var e541 = window.__homepage541QunseptuagintaducentvdcState();
      items.push({
        title: e541.open
          ? "關閉課堂二百七十一分位距比（目前 " + e541.numberText + "）"
          : "開啟課堂二百七十一分位距比（大圖依 x 分低半與高半，各算二百七十一分位距散布（組內殘差排好後 P99.631 減 P0.369，只看中間二百七十一分之二百六十九），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e541.numberText + "，" + e541.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "unseptuagintaducentvdc-toggle",
        hay: "unseptuagintaducentvdc unseptuagintaducentile range 二百七十一分位距 P0.369 P99.631 中間二百七十一分之二百六十九 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f334"
      });
      items.push({
        title: "清除二百七十一分位距比練習成績（" + e541.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "unseptuagintaducentvdc-clear",
        hay: "unseptuagintaducentvdc unseptuagintaducentile range 二百七十一分位距 P0.369 P99.631 組內 清除 成績 練習 clear shift+ctrl+alt+f334"
      });
    }
    /* homepage-round542：課堂二百七十二分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage542QduoseptuagintaducentvdcState) {
      var e542 = window.__homepage542QduoseptuagintaducentvdcState();
      items.push({
        title: e542.open
          ? "關閉課堂二百七十二分位距比（目前 " + e542.numberText + "）"
          : "開啟課堂二百七十二分位距比（大圖依 x 分低半與高半，各算二百七十二分位距散布（組內殘差排好後 P99.632 減 P0.368，只看中間二百七十二分之二百七十），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e542.numberText + "，" + e542.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "duoseptuagintaducentvdc-toggle",
        hay: "duoseptuagintaducentvdc duoseptuagintaducentile range 二百七十二分位距 P0.368 P99.632 中間二百七十二分之二百七十 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f335"
      });
      items.push({
        title: "清除二百七十二分位距比練習成績（" + e542.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "duoseptuagintaducentvdc-clear",
        hay: "duoseptuagintaducentvdc duoseptuagintaducentile range 二百七十二分位距 P0.368 P99.632 組內 清除 成績 練習 clear shift+ctrl+alt+f335"
      });
    }
    /* homepage-round543：課堂二百七十三分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage543QtreseptuagintaducentvdcState) {
      var e543 = window.__homepage543QtreseptuagintaducentvdcState();
      items.push({
        title: e543.open
          ? "關閉課堂二百七十三分位距比（目前 " + e543.numberText + "）"
          : "開啟課堂二百七十三分位距比（大圖依 x 分低半與高半，各算二百七十三分位距散布（組內殘差排好後 P99.634 減 P0.366，只看中間二百七十三分之二百七十一），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e543.numberText + "，" + e543.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "treseptuagintaducentvdc-toggle",
        hay: "treseptuagintaducentvdc treseptuagintaducentile range 二百七十三分位距 P0.366 P99.634 中間二百七十三分之二百七十一 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f336"
      });
      items.push({
        title: "清除二百七十三分位距比練習成績（" + e543.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "treseptuagintaducentvdc-clear",
        hay: "treseptuagintaducentvdc treseptuagintaducentile range 二百七十三分位距 P0.366 P99.634 組內 清除 成績 練習 clear shift+ctrl+alt+f336"
      });
    }
    /* homepage-round544：課堂二百七十四分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage544QquattuorseptuagintaducentvdcState) {
      var e544 = window.__homepage544QquattuorseptuagintaducentvdcState();
      items.push({
        title: e544.open
          ? "關閉課堂二百七十四分位距比（目前 " + e544.numberText + "）"
          : "開啟課堂二百七十四分位距比（大圖依 x 分低半與高半，各算二百七十四分位距散布（組內殘差排好後 P99.635 減 P0.365，只看中間二百七十四分之二百七十二），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e544.numberText + "，" + e544.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "quattuorseptuagintaducentvdc-toggle",
        hay: "quattuorseptuagintaducentvdc quattuorseptuagintaducentile range 二百七十四分位距 P0.365 P99.635 中間二百七十四分之二百七十二 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f336"
      });
      items.push({
        title: "清除二百七十四分位距比練習成績（" + e544.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "quattuorseptuagintaducentvdc-clear",
        hay: "quattuorseptuagintaducentvdc quattuorseptuagintaducentile range 二百七十四分位距 P0.365 P99.635 組內 清除 成績 練習 clear shift+ctrl+alt+f336"
      });
    }
    /* homepage-round545：課堂二百七十五分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage545QquinqueseptuagintaducentvdcState) {
      var e545 = window.__homepage545QquinqueseptuagintaducentvdcState();
      items.push({
        title: e545.open
          ? "關閉課堂二百七十五分位距比（目前 " + e545.numberText + "）"
          : "開啟課堂二百七十五分位距比（大圖依 x 分低半與高半，各算二百七十五分位距散布（組內殘差排好後 P99.636 減 P0.364，只看中間二百七十五分之二百七十三），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e545.numberText + "，" + e545.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "quinqueseptuagintaducentvdc-toggle",
        hay: "quinqueseptuagintaducentvdc quinqueseptuagintaducentile range 二百七十五分位距 P0.364 P99.636 中間二百七十五分之二百七十三 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f338"
      });
      items.push({
        title: "清除二百七十五分位距比練習成績（" + e545.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "quinqueseptuagintaducentvdc-clear",
        hay: "quinqueseptuagintaducentvdc quinqueseptuagintaducentile range 二百七十五分位距 P0.364 P99.636 組內 清除 成績 練習 clear shift+ctrl+alt+f338"
      });
    }
    /* homepage-round546：課堂二百七十六分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage546QsexseptuagintaducentvdcState) {
      var e546 = window.__homepage546QsexseptuagintaducentvdcState();
      items.push({
        title: e546.open
          ? "關閉課堂二百七十六分位距比（目前 " + e546.numberText + "）"
          : "開啟課堂二百七十六分位距比（大圖依 x 分低半與高半，各算二百七十六分位距散布（組內殘差排好後 P99.638 減 P0.362，只看中間二百七十六分之二百七十四），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e546.numberText + "，" + e546.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "sexseptuagintaducentvdc-toggle",
        hay: "sexseptuagintaducentvdc sexseptuagintaducentile range 二百七十六分位距 P0.362 P99.638 中間二百七十六分之二百七十四 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f338"
      });
      items.push({
        title: "清除二百七十六分位距比練習成績（" + e546.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "sexseptuagintaducentvdc-clear",
        hay: "sexseptuagintaducentvdc sexseptuagintaducentile range 二百七十六分位距 P0.362 P99.638 組內 清除 成績 練習 clear shift+ctrl+alt+f338"
      });
    }
    /* homepage-round547：課堂二百七十七分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage547QsepteseptuagintaducentvdcState) {
      var e547 = window.__homepage547QsepteseptuagintaducentvdcState();
      items.push({
        title: e547.open
          ? "關閉課堂二百七十七分位距比（目前 " + e547.numberText + "）"
          : "開啟課堂二百七十七分位距比（大圖依 x 分低半與高半，各算二百七十七分位距散布（組內殘差排好後 P99.639 減 P0.361，只看中間二百七十七分之二百七十五），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e547.numberText + "，" + e547.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "septeseptuagintaducentvdc-toggle",
        hay: "septeseptuagintaducentvdc septeseptuagintaducentile range 二百七十七分位距 P0.361 P99.639 中間二百七十七分之二百七十五 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f339"
      });
      items.push({
        title: "清除二百七十七分位距比練習成績（" + e547.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "septeseptuagintaducentvdc-clear",
        hay: "septeseptuagintaducentvdc septeseptuagintaducentile range 二百七十七分位距 P0.361 P99.639 組內 清除 成績 練習 clear shift+ctrl+alt+f339"
      });
    }
    /* homepage-round548：課堂二百七十八分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage548QoctoseptuagintaducentvdcState) {
      var e548 = window.__homepage548QoctoseptuagintaducentvdcState();
      items.push({
        title: e548.open
          ? "關閉課堂二百七十八分位距比（目前 " + e548.numberText + "）"
          : "開啟課堂二百七十八分位距比（大圖依 x 分低半與高半，各算二百七十八分位距散布（組內殘差排好後 P99.640 減 P0.360，只看中間二百七十八分之二百七十六），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e548.numberText + "，" + e548.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "octoseptuagintaducentvdc-toggle",
        hay: "octoseptuagintaducentvdc octoseptuagintaducentile range 二百七十八分位距 P0.360 P99.640 中間二百七十八分之二百七十六 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f340"
      });
      items.push({
        title: "清除二百七十八分位距比練習成績（" + e548.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "octoseptuagintaducentvdc-clear",
        hay: "octoseptuagintaducentvdc octoseptuagintaducentile range 二百七十八分位距 P0.360 P99.640 組內 清除 成績 練習 clear shift+ctrl+alt+f340"
      });
    }
    /* homepage-round549：課堂二百七十九分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage549QnovemseptuagintaducentvdcState) {
      var e549 = window.__homepage549QnovemseptuagintaducentvdcState();
      items.push({
        title: e549.open
          ? "關閉課堂二百七十九分位距比（目前 " + e549.numberText + "）"
          : "開啟課堂二百七十九分位距比（大圖依 x 分低半與高半，各算二百七十九分位距散布（組內殘差排好後 P99.642 減 P0.358，只看中間二百七十九分之二百七十七），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e549.numberText + "，" + e549.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "novemseptuagintaducentvdc-toggle",
        hay: "novemseptuagintaducentvdc novemseptuagintaducentile range 二百七十九分位距 P0.358 P99.642 中間二百七十九分之二百七十七 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f341"
      });
      items.push({
        title: "清除二百七十九分位距比練習成績（" + e549.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "novemseptuagintaducentvdc-clear",
        hay: "novemseptuagintaducentvdc novemseptuagintaducentile range 二百七十九分位距 P0.358 P99.642 組內 清除 成績 練習 clear shift+ctrl+alt+f341"
      });
    }
    /* homepage-round550：課堂二百八十分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage550QoctogintaducentvdcState) {
      var e550 = window.__homepage550QoctogintaducentvdcState();
      items.push({
        title: e550.open
          ? "關閉課堂二百八十分位距比（目前 " + e550.numberText + "）"
          : "開啟課堂二百八十分位距比（大圖依 x 分低半與高半，各算二百八十分位距散布（組內殘差排好後 P99.643 減 P0.357，只看中間二百八十分之二百七十八），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e550.numberText + "，" + e550.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "octogintaducentvdc-toggle",
        hay: "octogintaducentvdc octogintaducentile range 二百八十分位距 P0.357 P99.643 中間二百八十分之二百七十八 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f342"
      });
      items.push({
        title: "清除二百八十分位距比練習成績（" + e550.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "octogintaducentvdc-clear",
        hay: "octogintaducentvdc octogintaducentile range 二百八十分位距 P0.357 P99.643 組內 清除 成績 練習 clear shift+ctrl+alt+f342"
      });
    }
    /* homepage-round551：課堂二百八十一分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage551QunoctogintaducentvdcState) {
      var e551 = window.__homepage551QunoctogintaducentvdcState();
      items.push({
        title: e551.open
          ? "關閉課堂二百八十一分位距比（目前 " + e551.numberText + "）"
          : "開啟課堂二百八十一分位距比（大圖依 x 分低半與高半，各算二百八十一分位距散布（組內殘差排好後 P99.644 減 P0.356，只看中間二百八十一分之二百七十九），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e551.numberText + "，" + e551.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "unoctogintaducentvdc-toggle",
        hay: "unoctogintaducentvdc unoctogintaducentile range 二百八十一分位距 P0.356 P99.644 中間二百八十一分之二百七十九 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f343"
      });
      items.push({
        title: "清除二百八十一分位距比練習成績（" + e551.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "unoctogintaducentvdc-clear",
        hay: "unoctogintaducentvdc unoctogintaducentile range 二百八十一分位距 P0.356 P99.644 組內 清除 成績 練習 clear shift+ctrl+alt+f343"
      });
    }
    /* homepage-round552：課堂二百八十二分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage552QduooctogintaducentvdcState) {
      var e552 = window.__homepage552QduooctogintaducentvdcState();
      items.push({
        title: e552.open
          ? "關閉課堂二百八十二分位距比（目前 " + e552.numberText + "）"
          : "開啟課堂二百八十二分位距比（大圖依 x 分低半與高半，各算二百八十二分位距散布（組內殘差排好後 P99.645 減 P0.355，只看中間二百八十二分之二百八十），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e552.numberText + "，" + e552.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "duooctogintaducentvdc-toggle",
        hay: "duooctogintaducentvdc duooctogintaducentile range 二百八十二分位距 P0.355 P99.645 中間二百八十二分之二百八十 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f345"
      });
      items.push({
        title: "清除二百八十二分位距比練習成績（" + e552.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "duooctogintaducentvdc-clear",
        hay: "duooctogintaducentvdc duooctogintaducentile range 二百八十二分位距 P0.355 P99.645 組內 清除 成績 練習 clear shift+ctrl+alt+f345"
      });
    }
    /* homepage-round553：課堂二百八十三分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage553QtresoctogintaducentvdcState) {
      var e553 = window.__homepage553QtresoctogintaducentvdcState();
      items.push({
        title: e553.open
          ? "關閉課堂二百八十三分位距比（目前 " + e553.numberText + "）"
          : "開啟課堂二百八十三分位距比（大圖依 x 分低半與高半，各算二百八十三分位距散布（組內殘差排好後 P99.647 減 P0.353，只看中間二百八十三分之二百八十一），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e553.numberText + "，" + e553.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "tresoctogintaducentvdc-toggle",
        hay: "tresoctogintaducentvdc tresoctogintaducentile range 二百八十三分位距 P0.353 P99.647 中間二百八十三分之二百八十一 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f346"
      });
      items.push({
        title: "清除二百八十三分位距比練習成績（" + e553.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "tresoctogintaducentvdc-clear",
        hay: "tresoctogintaducentvdc tresoctogintaducentile range 二百八十三分位距 P0.353 P99.647 組內 清除 成績 練習 clear shift+ctrl+alt+f346"
      });
    }
    /* homepage-round554：課堂二百八十四分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage554QquattuoroctogintaducentvdcState) {
      var e554 = window.__homepage554QquattuoroctogintaducentvdcState();
      items.push({
        title: e554.open
          ? "關閉課堂二百八十四分位距比（目前 " + e554.numberText + "）"
          : "開啟課堂二百八十四分位距比（大圖依 x 分低半與高半，各算二百八十四分位距散布（組內殘差排好後 P99.648 減 P0.352，只看中間二百八十四分之二百八十一二），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e554.numberText + "，" + e554.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "quattuoroctogintaducentvdc-toggle",
        hay: "quattuoroctogintaducentvdc quattuoroctogintaducentile range 二百八十四分位距 P0.352 P99.648 中間二百八十四分之二百八十一二 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f347"
      });
      items.push({
        title: "清除二百八十四分位距比練習成績（" + e554.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "quattuoroctogintaducentvdc-clear",
        hay: "quattuoroctogintaducentvdc quattuoroctogintaducentile range 二百八十四分位距 P0.352 P99.648 組內 清除 成績 練習 clear shift+ctrl+alt+f347"
      });
    }
    /* homepage-round555：課堂二百八十五分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage555QquinqueoctogintaducentvdcState) {
      var e555 = window.__homepage555QquinqueoctogintaducentvdcState();
      items.push({
        title: e555.open
          ? "關閉課堂二百八十五分位距比（目前 " + e555.numberText + "）"
          : "開啟課堂二百八十五分位距比（大圖依 x 分低半與高半，各算二百八十五分位距散布（組內殘差排好後 P99.649 減 P0.351，只看中間二百八十五分之二百八十三），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e555.numberText + "，" + e555.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "quinqueoctogintaducentvdc-toggle",
        hay: "quinqueoctogintaducentvdc quinqueoctogintaducentile range 二百八十五分位距 P0.351 P99.649 中間二百八十五分之二百八十三 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f348"
      });
      items.push({
        title: "清除二百八十五分位距比練習成績（" + e555.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "quinqueoctogintaducentvdc-clear",
        hay: "quinqueoctogintaducentvdc quinqueoctogintaducentile range 二百八十五分位距 P0.351 P99.649 組內 清除 成績 練習 clear shift+ctrl+alt+f348"
      });
    }
    /* homepage-round556：課堂二百八十六分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage556QsexoctogintaducentvdcState) {
      var e556 = window.__homepage556QsexoctogintaducentvdcState();
      items.push({
        title: e556.open
          ? "關閉課堂二百八十六分位距比（目前 " + e556.numberText + "）"
          : "開啟課堂二百八十六分位距比（大圖依 x 分低半與高半，各算二百八十六分位距散布（組內殘差排好後 P99.650 減 P0.350，只看中間二百八十六分之二百八十四），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e556.numberText + "，" + e556.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "sexoctogintaducentvdc-toggle",
        hay: "sexoctogintaducentvdc sexoctogintaducentile range 二百八十六分位距 P0.350 P99.650 中間二百八十六分之二百八十四 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f349"
      });
      items.push({
        title: "清除二百八十六分位距比練習成績（" + e556.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "sexoctogintaducentvdc-clear",
        hay: "sexoctogintaducentvdc sexoctogintaducentile range 二百八十六分位距 P0.350 P99.650 組內 清除 成績 練習 clear shift+ctrl+alt+f349"
      });
    }
    /* homepage-round557：課堂二百八十七分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage557QseptemoctogintaducentvdcState) {
      var e557 = window.__homepage557QseptemoctogintaducentvdcState();
      items.push({
        title: e557.open
          ? "關閉課堂二百八十七分位距比（目前 " + e557.numberText + "）"
          : "開啟課堂二百八十七分位距比（大圖依 x 分低半與高半，各算二百八十七分位距散布（組內殘差排好後 P99.652 減 P0.348，只看中間二百八十七分之二百八十五），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e557.numberText + "，" + e557.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "septemoctogintaducentvdc-toggle",
        hay: "septemoctogintaducentvdc septemoctogintaducentile range 二百八十七分位距 P0.348 P99.652 中間二百八十七分之二百八十五 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f350"
      });
      items.push({
        title: "清除二百八十七分位距比練習成績（" + e557.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "septemoctogintaducentvdc-clear",
        hay: "septemoctogintaducentvdc septemoctogintaducentile range 二百八十七分位距 P0.348 P99.652 組內 清除 成績 練習 clear shift+ctrl+alt+f350"
      });
    }
    /* homepage-round558：課堂二百八十八分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage558QoctooctogintaducentvdcState) {
      var e558 = window.__homepage558QoctooctogintaducentvdcState();
      items.push({
        title: e558.open
          ? "關閉課堂二百八十八分位距比（目前 " + e558.numberText + "）"
          : "開啟課堂二百八十八分位距比（大圖依 x 分低半與高半，各算二百八十八分位距散布（組內殘差排好後 P99.653 減 P0.347，只看中間二百八十八分之二百八十六），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e558.numberText + "，" + e558.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "octooctogintaducentvdc-toggle",
        hay: "octooctogintaducentvdc octooctogintaducentile range 二百八十八分位距 P0.347 P99.653 中間二百八十八分之二百八十六 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f351"
      });
      items.push({
        title: "清除二百八十八分位距比練習成績（" + e558.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "octooctogintaducentvdc-clear",
        hay: "octooctogintaducentvdc octooctogintaducentile range 二百八十八分位距 P0.347 P99.653 組內 清除 成績 練習 clear shift+ctrl+alt+f351"
      });
    }
    /* homepage-round559：課堂二百八十九分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage559QnovemoctogintaducentvdcState) {
      var e559 = window.__homepage559QnovemoctogintaducentvdcState();
      items.push({
        title: e559.open
          ? "關閉課堂二百八十九分位距比（目前 " + e559.numberText + "）"
          : "開啟課堂二百八十九分位距比（大圖依 x 分低半與高半，各算二百八十九分位距散布（組內殘差排好後 P99.654 減 P0.346，只看中間二百八十九分之二百八十七），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e559.numberText + "，" + e559.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "novemoctogintaducentvdc-toggle",
        hay: "novemoctogintaducentvdc novemoctogintaducentile range 二百八十九分位距 P0.346 P99.654 中間二百八十九分之二百八十七 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f352"
      });
      items.push({
        title: "清除二百八十九分位距比練習成績（" + e559.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "novemoctogintaducentvdc-clear",
        hay: "novemoctogintaducentvdc novemoctogintaducentile range 二百八十九分位距 P0.346 P99.654 組內 清除 成績 練習 clear shift+ctrl+alt+f352"
      });
    }
    /* homepage-round560：課堂二百九十分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage560QnonagintaducentvdcState) {
      var e560 = window.__homepage560QnonagintaducentvdcState();
      items.push({
        title: e560.open
          ? "關閉課堂二百九十分位距比（目前 " + e560.numberText + "）"
          : "開啟課堂二百九十分位距比（大圖依 x 分低半與高半，各算二百九十分位距散布（組內殘差排好後 P99.655 減 P0.345，只看中間二百九十分之二百八十八），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e560.numberText + "，" + e560.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "nonagintaducentvdc-toggle",
        hay: "nonagintaducentvdc nonagintaducentile range 二百九十分位距 P0.345 P99.655 中間二百九十分之二百八十八 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f353"
      });
      items.push({
        title: "清除二百九十分位距比練習成績（" + e560.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "nonagintaducentvdc-clear",
        hay: "nonagintaducentvdc nonagintaducentile range 二百九十分位距 P0.345 P99.655 組內 清除 成績 練習 clear shift+ctrl+alt+f353"
      });
    }
    /* homepage-round561：課堂二百九十一分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage561QunnonagintaducentvdcState) {
      var e561 = window.__homepage561QunnonagintaducentvdcState();
      items.push({
        title: e561.open
          ? "關閉課堂二百九十一分位距比（目前 " + e561.numberText + "）"
          : "開啟課堂二百九十一分位距比（大圖依 x 分低半與高半，各算二百九十一分位距散布（組內殘差排好後 P99.656 減 P0.344，只看中間二百九十一分之二百八十九），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e561.numberText + "，" + e561.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "unnonagintaducentvdc-toggle",
        hay: "unnonagintaducentvdc unnonagintaducentile range 二百九十一分位距 P0.344 P99.656 中間二百九十一分之二百八十九 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f354"
      });
      items.push({
        title: "清除二百九十一分位距比練習成績（" + e561.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "unnonagintaducentvdc-clear",
        hay: "unnonagintaducentvdc unnonagintaducentile range 二百九十一分位距 P0.344 P99.656 組內 清除 成績 練習 clear shift+ctrl+alt+f354"
      });
    }
    /* homepage-round562：課堂二百九十二分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage562QduononagintaducentvdcState) {
      var e562 = window.__homepage562QduononagintaducentvdcState();
      items.push({
        title: e562.open
          ? "關閉課堂二百九十二分位距比（目前 " + e562.numberText + "）"
          : "開啟課堂二百九十二分位距比（大圖依 x 分低半與高半，各算二百九十二分位距散布（組內殘差排好後 P99.658 減 P0.342，只看中間二百九十二分之二百九十），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e562.numberText + "，" + e562.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "duononagintaducentvdc-toggle",
        hay: "duononagintaducentvdc duononagintaducentile range 二百九十二分位距 P0.342 P99.658 中間二百九十二分之二百九十 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f355"
      });
      items.push({
        title: "清除二百九十二分位距比練習成績（" + e562.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "duononagintaducentvdc-clear",
        hay: "duononagintaducentvdc duononagintaducentile range 二百九十二分位距 P0.342 P99.658 組內 清除 成績 練習 clear shift+ctrl+alt+f355"
      });
    }
    /* homepage-round563：課堂二百九十三分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage563QtrenonagintaducentvdcState) {
      var e563 = window.__homepage563QtrenonagintaducentvdcState();
      items.push({
        title: e563.open
          ? "關閉課堂二百九十三分位距比（目前 " + e563.numberText + "）"
          : "開啟課堂二百九十三分位距比（大圖依 x 分低半與高半，各算二百九十三分位距散布（組內殘差排好後 P99.659 減 P0.341，只看中間二百九十三分之二百九十一），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e563.numberText + "，" + e563.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "trenonagintaducentvdc-toggle",
        hay: "trenonagintaducentvdc trenonagintaducentile range 二百九十三分位距 P0.341 P99.659 中間二百九十三分之二百九十一 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f356"
      });
      items.push({
        title: "清除二百九十三分位距比練習成績（" + e563.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "trenonagintaducentvdc-clear",
        hay: "trenonagintaducentvdc trenonagintaducentile range 二百九十三分位距 P0.341 P99.659 組內 清除 成績 練習 clear shift+ctrl+alt+f356"
      });
    }
    /* homepage-round564：課堂二百九十四分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage564QquattuornonagintaducentvdcState) {
      var e564 = window.__homepage564QquattuornonagintaducentvdcState();
      items.push({
        title: e564.open
          ? "關閉課堂二百九十四分位距比（目前 " + e564.numberText + "）"
          : "開啟課堂二百九十四分位距比（大圖依 x 分低半與高半，各算二百九十四分位距散布（組內殘差排好後 P99.660 減 P0.340，只看中間二百九十四分之二百九十二），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e564.numberText + "，" + e564.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "quattuornonagintaducentvdc-toggle",
        hay: "quattuornonagintaducentvdc quattuornonagintaducentile range 二百九十四分位距 P0.340 P99.660 中間二百九十四分之二百九十二 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f357"
      });
      items.push({
        title: "清除二百九十四分位距比練習成績（" + e564.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "quattuornonagintaducentvdc-clear",
        hay: "quattuornonagintaducentvdc quattuornonagintaducentile range 二百九十四分位距 P0.340 P99.660 組內 清除 成績 練習 clear shift+ctrl+alt+f357"
      });
    }
    /* homepage-round565：課堂二百九十五分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage565QquinquenonagintaducentvdcState) {
      var e565 = window.__homepage565QquinquenonagintaducentvdcState();
      items.push({
        title: e565.open
          ? "關閉課堂二百九十五分位距比（目前 " + e565.numberText + "）"
          : "開啟課堂二百九十五分位距比（大圖依 x 分低半與高半，各算二百九十五分位距散布（組內殘差排好後 P99.661 減 P0.339，只看中間二百九十五分之二百九十三），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e565.numberText + "，" + e565.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "quinquenonagintaducentvdc-toggle",
        hay: "quinquenonagintaducentvdc quinquenonagintaducentile range 二百九十五分位距 P0.339 P99.661 中間二百九十五分之二百九十三 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f358"
      });
      items.push({
        title: "清除二百九十五分位距比練習成績（" + e565.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "quinquenonagintaducentvdc-clear",
        hay: "quinquenonagintaducentvdc quinquenonagintaducentile range 二百九十五分位距 P0.339 P99.661 組內 清除 成績 練習 clear shift+ctrl+alt+f358"
      });
    }
    /* homepage-round566：課堂二百九十六分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage566QsexnonagintaducentvdcState) {
      var e566 = window.__homepage566QsexnonagintaducentvdcState();
      items.push({
        title: e566.open
          ? "關閉課堂二百九十六分位距比（目前 " + e566.numberText + "）"
          : "開啟課堂二百九十六分位距比（大圖依 x 分低半與高半，各算二百九十六分位距散布（組內殘差排好後 P99.662 減 P0.338，只看中間二百九十六分之二百九十四），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e566.numberText + "，" + e566.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "sexnonagintaducentvdc-toggle",
        hay: "sexnonagintaducentvdc sexnonagintaducentile range 二百九十六分位距 P0.338 P99.662 中間二百九十六分之二百九十四 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f359"
      });
      items.push({
        title: "清除二百九十六分位距比練習成績（" + e566.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "sexnonagintaducentvdc-clear",
        hay: "sexnonagintaducentvdc sexnonagintaducentile range 二百九十六分位距 P0.338 P99.662 組內 清除 成績 練習 clear shift+ctrl+alt+f359"
      });
    }
    /* homepage-round567：課堂二百九十七分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage567QseptemnonagintaducentvdcState) {
      var e567 = window.__homepage567QseptemnonagintaducentvdcState();
      items.push({
        title: e567.open
          ? "關閉課堂二百九十七分位距比（目前 " + e567.numberText + "）"
          : "開啟課堂二百九十七分位距比（大圖依 x 分低半與高半，各算二百九十七分位距散布（組內殘差排好後 P99.663 減 P0.337，只看中間二百九十七分之二百九十五），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e567.numberText + "，" + e567.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "septemnonagintaducentvdc-toggle",
        hay: "septemnonagintaducentvdc septemnonagintaducentile range 二百九十七分位距 P0.337 P99.663 中間二百九十七分之二百九十五 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f360"
      });
      items.push({
        title: "清除二百九十七分位距比練習成績（" + e567.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "septemnonagintaducentvdc-clear",
        hay: "septemnonagintaducentvdc septemnonagintaducentile range 二百九十七分位距 P0.337 P99.663 組內 清除 成績 練習 clear shift+ctrl+alt+f360"
      });
    }
    /* homepage-round568：課堂二百九十八分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage568QoctononagintaducentvdcState) {
      var e568 = window.__homepage568QoctononagintaducentvdcState();
      items.push({
        title: e568.open
          ? "關閉課堂二百九十八分位距比（目前 " + e568.numberText + "）"
          : "開啟課堂二百九十八分位距比（大圖依 x 分低半與高半，各算二百九十八分位距散布（組內殘差排好後 P99.664 減 P0.336，只看中間二百九十八分之二百九十六），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e568.numberText + "，" + e568.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "octononagintaducentvdc-toggle",
        hay: "octononagintaducentvdc octononagintaducentile range 二百九十八分位距 P0.336 P99.664 中間二百九十八分之二百九十六 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f361"
      });
      items.push({
        title: "清除二百九十八分位距比練習成績（" + e568.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "octononagintaducentvdc-clear",
        hay: "octononagintaducentvdc octononagintaducentile range 二百九十八分位距 P0.336 P99.664 組內 清除 成績 練習 clear shift+ctrl+alt+f361"
      });
    }
    /* homepage-round569：課堂二百九十九分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage569QnovemnonagintaducentvdcState) {
      var e569 = window.__homepage569QnovemnonagintaducentvdcState();
      items.push({
        title: e569.open
          ? "關閉課堂二百九十九分位距比（目前 " + e569.numberText + "）"
          : "開啟課堂二百九十九分位距比（大圖依 x 分低半與高半，各算二百九十九分位距散布（組內殘差排好後 P99.666 減 P0.334，只看中間二百九十九分之二百九十七），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e569.numberText + "，" + e569.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "novemnonagintaducentvdc-toggle",
        hay: "novemnonagintaducentvdc novemnonagintaducentile range 二百九十九分位距 P0.334 P99.666 中間二百九十九分之二百九十七 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f362"
      });
      items.push({
        title: "清除二百九十九分位距比練習成績（" + e569.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "novemnonagintaducentvdc-clear",
        hay: "novemnonagintaducentvdc novemnonagintaducentile range 二百九十九分位距 P0.334 P99.666 組內 清除 成績 練習 clear shift+ctrl+alt+f362"
      });
    }
    /* homepage-round570：課堂三百分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage570QtercentvdcState) {
      var e570 = window.__homepage570QtercentvdcState();
      items.push({
        title: e570.open
          ? "關閉課堂三百分位距比（目前 " + e570.numberText + "）"
          : "開啟課堂三百分位距比（大圖依 x 分低半與高半，各算三百分位距散布（組內殘差排好後 P99.667 減 P0.333，只看中間三百分之二百九十八），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e570.numberText + "，" + e570.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "tercentvdc-toggle",
        hay: "tercentvdc tercentile range 三百分位距 P0.333 P99.667 中間三百分之二百九十八 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f362"
      });
      items.push({
        title: "清除三百分位距比練習成績（" + e570.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "tercentvdc-clear",
        hay: "tercentvdc tercentile range 三百分位距 P0.333 P99.667 組內 清除 成績 練習 clear shift+ctrl+alt+f362"
      });
    }
    /* homepage-round571：課堂三百零一分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage571QuntrecentvdcState) {
      var e571 = window.__homepage571QuntrecentvdcState();
      items.push({
        title: e571.open
          ? "關閉課堂三百零一分位距比（目前 " + e571.numberText + "）"
          : "開啟課堂三百零一分位距比（大圖依 x 分低半與高半，各算三百零一分位距散布（組內殘差排好後 P99.668 減 P0.332，只看中間三百零一分之二百九十九），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e571.numberText + "，" + e571.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "untrecentvdc-toggle",
        hay: "untrecentvdc untrecentile range 三百零一分位距 P0.332 P99.668 中間三百零一分之二百九十九 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f364"
      });
      items.push({
        title: "清除三百零一分位距比練習成績（" + e571.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "untrecentvdc-clear",
        hay: "untrecentvdc untrecentile range 三百零一分位距 P0.332 P99.668 組內 清除 成績 練習 clear shift+ctrl+alt+f364"
      });
    }
    /* homepage-round572：課堂三百零二分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage572QduotrecentvdcState) {
      var e572 = window.__homepage572QduotrecentvdcState();
      items.push({
        title: e572.open
          ? "關閉課堂三百零二分位距比（目前 " + e572.numberText + "）"
          : "開啟課堂三百零二分位距比（大圖依 x 分低半與高半，各算三百零二分位距散布（組內殘差排好後 P99.669 減 P0.331，只看中間三百零二分之三百），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e572.numberText + "，" + e572.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "duotrecentvdc-toggle",
        hay: "duotrecentvdc duotrecentile range 三百零二分位距 P0.331 P99.669 中間三百零二分之三百 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f365"
      });
      items.push({
        title: "清除三百零二分位距比練習成績（" + e572.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "duotrecentvdc-clear",
        hay: "duotrecentvdc duotrecentile range 三百零二分位距 P0.331 P99.669 組內 清除 成績 練習 clear shift+ctrl+alt+f365"
      });
    }
    /* homepage-round573：課堂三百零三分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage573QtretrecentvdcState) {
      var e573 = window.__homepage573QtretrecentvdcState();
      items.push({
        title: e573.open
          ? "關閉課堂三百零三分位距比（目前 " + e573.numberText + "）"
          : "開啟課堂三百零三分位距比（大圖依 x 分低半與高半，各算三百零三分位距散布（組內殘差排好後 P99.670 減 P0.330，只看中間三百零三分之三百零一），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e573.numberText + "，" + e573.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "tretrecentvdc-toggle",
        hay: "tretrecentvdc tretrecentile range 三百零三分位距 P0.330 P99.670 中間三百零三分之三百零一 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f366"
      });
      items.push({
        title: "清除三百零三分位距比練習成績（" + e573.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "tretrecentvdc-clear",
        hay: "tretrecentvdc tretrecentile range 三百零三分位距 P0.330 P99.670 組內 清除 成績 練習 clear shift+ctrl+alt+f366"
      });
    }
    /* homepage-round574：課堂三百零四分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage574QquattuortrecentvdcState) {
      var e574 = window.__homepage574QquattuortrecentvdcState();
      items.push({
        title: e574.open
          ? "關閉課堂三百零四分位距比（目前 " + e574.numberText + "）"
          : "開啟課堂三百零四分位距比（大圖依 x 分低半與高半，各算三百零四分位距散布（組內殘差排好後 P99.671 減 P0.329，只看中間三百零四分之三百零二），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e574.numberText + "，" + e574.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "quattuortrecentvdc-toggle",
        hay: "quattuortrecentvdc quattuortrecentile range 三百零四分位距 P0.329 P99.671 中間三百零四分之三百零二 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f366"
      });
      items.push({
        title: "清除三百零四分位距比練習成績（" + e574.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "quattuortrecentvdc-clear",
        hay: "quattuortrecentvdc quattuortrecentile range 三百零四分位距 P0.329 P99.671 組內 清除 成績 練習 clear shift+ctrl+alt+f366"
      });
    }
    /* homepage-round575：課堂三百零五分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage575QquinquetrecentvdcState) {
      var e575 = window.__homepage575QquinquetrecentvdcState();
      items.push({
        title: e575.open
          ? "關閉課堂三百零五分位距比（目前 " + e575.numberText + "）"
          : "開啟課堂三百零五分位距比（大圖依 x 分低半與高半，各算三百零五分位距散布（組內殘差排好後 P99.672 減 P0.328，只看中間三百零五分之三百零三），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e575.numberText + "，" + e575.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "quinquetrecentvdc-toggle",
        hay: "quinquetrecentvdc quinquetrecentile range 三百零五分位距 P0.328 P99.672 中間三百零五分之三百零三 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f368"
      });
      items.push({
        title: "清除三百零五分位距比練習成績（" + e575.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "quinquetrecentvdc-clear",
        hay: "quinquetrecentvdc quinquetrecentile range 三百零五分位距 P0.328 P99.672 組內 清除 成績 練習 clear shift+ctrl+alt+f368"
      });
    }
    /* homepage-round576：課堂三百零六分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage576QsextrecentvdcState) {
      var e576 = window.__homepage576QsextrecentvdcState();
      items.push({
        title: e576.open
          ? "關閉課堂三百零六分位距比（目前 " + e576.numberText + "）"
          : "開啟課堂三百零六分位距比（大圖依 x 分低半與高半，各算三百零六分位距散布（組內殘差排好後 P99.673 減 P0.327，只看中間三百零六分之三百零四），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e576.numberText + "，" + e576.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "sextrecentvdc-toggle",
        hay: "sextrecentvdc sextrecentile range 三百零六分位距 P0.327 P99.673 中間三百零六分之三百零四 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f369"
      });
      items.push({
        title: "清除三百零六分位距比練習成績（" + e576.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "sextrecentvdc-clear",
        hay: "sextrecentvdc sextrecentile range 三百零六分位距 P0.327 P99.673 組內 清除 成績 練習 clear shift+ctrl+alt+f369"
      });
    }
    /* homepage-round577：課堂三百零七分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage577QseptrecentvdcState) {
      var e577 = window.__homepage577QseptrecentvdcState();
      items.push({
        title: e577.open
          ? "關閉課堂三百零七分位距比（目前 " + e577.numberText + "）"
          : "開啟課堂三百零七分位距比（大圖依 x 分低半與高半，各算三百零七分位距散布（組內殘差排好後 P99.674 減 P0.326，只看中間三百零七分之三百零五），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e577.numberText + "，" + e577.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "septrecentvdc-toggle",
        hay: "septrecentvdc septrecentile range 三百零七分位距 P0.326 P99.674 中間三百零七分之三百零五 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f370"
      });
      items.push({
        title: "清除三百零七分位距比練習成績（" + e577.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "septrecentvdc-clear",
        hay: "septrecentvdc septrecentile range 三百零七分位距 P0.326 P99.674 組內 清除 成績 練習 clear shift+ctrl+alt+f370"
      });
    }
    /* homepage-round578：課堂三百零八分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage578QoctotrecentvdcState) {
      var e578 = window.__homepage578QoctotrecentvdcState();
      items.push({
        title: e578.open
          ? "關閉課堂三百零八分位距比（目前 " + e578.numberText + "）"
          : "開啟課堂三百零八分位距比（大圖依 x 分低半與高半，各算三百零八分位距散布（組內殘差排好後 P99.675 減 P0.325，只看中間三百零八分之三百零六），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e578.numberText + "，" + e578.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "octotrecentvdc-toggle",
        hay: "octotrecentvdc octotrecentile range 三百零八分位距 P0.325 P99.675 中間三百零八分之三百零六 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f371"
      });
      items.push({
        title: "清除三百零八分位距比練習成績（" + e578.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "octotrecentvdc-clear",
        hay: "octotrecentvdc octotrecentile range 三百零八分位距 P0.325 P99.675 組內 清除 成績 練習 clear shift+ctrl+alt+f371"
      });
    }
    /* homepage-round579：課堂三百零九分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage579QnovemtrecentvdcState) {
      var e579 = window.__homepage579QnovemtrecentvdcState();
      items.push({
        title: e579.open
          ? "關閉課堂三百零九分位距比（目前 " + e579.numberText + "）"
          : "開啟課堂三百零九分位距比（大圖依 x 分低半與高半，各算三百零九分位距散布（組內殘差排好後 P99.676 減 P0.324，只看中間三百零九分之三百零七），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e579.numberText + "，" + e579.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "novemtrecentvdc-toggle",
        hay: "novemtrecentvdc novemtrecentile range 三百零九分位距 P0.324 P99.676 中間三百零九分之三百零七 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f372"
      });
      items.push({
        title: "清除三百零九分位距比練習成績（" + e579.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "novemtrecentvdc-clear",
        hay: "novemtrecentvdc novemtrecentile range 三百零九分位距 P0.324 P99.676 組內 清除 成績 練習 clear shift+ctrl+alt+f372"
      });
    }
    /* homepage-round580：課堂三百一十分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage580QdecemtrecentvdcState) {
      var e580 = window.__homepage580QdecemtrecentvdcState();
      items.push({
        title: e580.open
          ? "關閉課堂三百一十分位距比（目前 " + e580.numberText + "）"
          : "開啟課堂三百一十分位距比（大圖依 x 分低半與高半，各算三百一十分位距散布（組內殘差排好後 P99.677 減 P0.323，只看中間三百一十分之三百零八），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e580.numberText + "，" + e580.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "decemtrecentvdc-toggle",
        hay: "decemtrecentvdc decemtrecentile range 三百一十分位距 P0.323 P99.677 中間三百一十分之三百零八 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f373"
      });
      items.push({
        title: "清除三百一十分位距比練習成績（" + e580.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "decemtrecentvdc-clear",
        hay: "decemtrecentvdc decemtrecentile range 三百一十分位距 P0.323 P99.677 組內 清除 成績 練習 clear shift+ctrl+alt+f373"
      });
    }
    /* homepage-round581：課堂三百一十一分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage581QundecimtrecentvdcState) {
      var e581 = window.__homepage581QundecimtrecentvdcState();
      items.push({
        title: e581.open
          ? "關閉課堂三百一十一分位距比（目前 " + e581.numberText + "）"
          : "開啟課堂三百一十一分位距比（大圖依 x 分低半與高半，各算三百一十一分位距散布（組內殘差排好後 P99.678 減 P0.322，只看中間三百一十一分之三百零九），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e581.numberText + "，" + e581.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "undecimtrecentvdc-toggle",
        hay: "undecimtrecentvdc undecimtrecentile range 三百一十一分位距 P0.322 P99.678 中間三百一十一分之三百零九 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f374"
      });
      items.push({
        title: "清除三百一十一分位距比練習成績（" + e581.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "undecimtrecentvdc-clear",
        hay: "undecimtrecentvdc undecimtrecentile range 三百一十一分位距 P0.322 P99.678 組內 清除 成績 練習 clear shift+ctrl+alt+f374"
      });
    }
    /* homepage-round582：課堂三百一十二分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage582QduodecimtrecentvdcState) {
      var e582 = window.__homepage582QduodecimtrecentvdcState();
      items.push({
        title: e582.open
          ? "關閉課堂三百一十二分位距比（目前 " + e582.numberText + "）"
          : "開啟課堂三百一十二分位距比（大圖依 x 分低半與高半，各算三百一十二分位距散布（組內殘差排好後 P99.679 減 P0.321，只看中間三百一十二分之三百一十），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e582.numberText + "，" + e582.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "duodecimtrecentvdc-toggle",
        hay: "duodecimtrecentvdc duodecimtrecentile range 三百一十二分位距 P0.321 P99.679 中間三百一十二分之三百一十 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f375"
      });
      items.push({
        title: "清除三百一十二分位距比練習成績（" + e582.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "duodecimtrecentvdc-clear",
        hay: "duodecimtrecentvdc duodecimtrecentile range 三百一十二分位距 P0.321 P99.679 組內 清除 成績 練習 clear shift+ctrl+alt+f375"
      });
    }
    /* homepage-round591：課堂三百二十一分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage591QunvigintitrecentvdcState) {
      var e591 = window.__homepage591QunvigintitrecentvdcState();
      items.push({
        title: e591.open
          ? "關閉課堂三百二十一分位距比（目前 " + e591.numberText + "）"
          : "開啟課堂三百二十一分位距比（大圖依 x 分低半與高半，各算三百二十一分位距散布（組內殘差排好後 P99.688 減 P0.312，只看中間三百二十一分之三百一十九），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e591.numberText + "，" + e591.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "unvigintitrecentvdc-toggle",
        hay: "unvigintitrecentvdc unvigintitrecentile range 三百二十一分位距 P0.312 P99.688 中間三百二十一分之三百一十九 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f384"
      });
      items.push({
        title: "清除三百二十一分位距比練習成績（" + e591.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "unvigintitrecentvdc-clear",
        hay: "unvigintitrecentvdc unvigintitrecentile range 三百二十一分位距 P0.312 P99.688 組內 清除 成績 練習 clear shift+ctrl+alt+f384"
      });
    }
    /* homepage-round592：課堂三百二十二分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage592QduovigintitrecentvdcState) {
      var e592 = window.__homepage592QduovigintitrecentvdcState();
      items.push({
        title: e592.open
          ? "關閉課堂三百二十二分位距比（目前 " + e592.numberText + "）"
          : "開啟課堂三百二十二分位距比（大圖依 x 分低半與高半，各算三百二十二分位距散布（組內殘差排好後 P99.689 減 P0.311，只看中間三百二十二分之三百二十），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e592.numberText + "，" + e592.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "duovigintitrecentvdc-toggle",
        hay: "duovigintitrecentvdc duovigintitrecentile range 三百二十二分位距 P0.311 P99.689 中間三百二十二分之三百二十 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f384"
      });
      items.push({
        title: "清除三百二十二分位距比練習成績（" + e592.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "duovigintitrecentvdc-clear",
        hay: "duovigintitrecentvdc duovigintitrecentile range 三百二十二分位距 P0.311 P99.689 組內 清除 成績 練習 clear shift+ctrl+alt+f384"
      });
    }
    /* homepage-round593：課堂三百二十三分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage593QtrevigintitrecentvdcState) {
      var e593 = window.__homepage593QtrevigintitrecentvdcState();
      items.push({
        title: e593.open
          ? "關閉課堂三百二十三分位距比（目前 " + e593.numberText + "）"
          : "開啟課堂三百二十三分位距比（大圖依 x 分低半與高半，各算三百二十三分位距散布（組內殘差排好後 P99.690 減 P0.310，只看中間三百二十三分之三百二十一），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e593.numberText + "，" + e593.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "trevigintitrecentvdc-toggle",
        hay: "trevigintitrecentvdc trevigintitrecentile range 三百二十三分位距 P0.310 P99.690 中間三百二十三分之三百二十一 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f386"
      });
      items.push({
        title: "清除三百二十三分位距比練習成績（" + e593.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "trevigintitrecentvdc-clear",
        hay: "trevigintitrecentvdc trevigintitrecentile range 三百二十三分位距 P0.310 P99.690 組內 清除 成績 練習 clear shift+ctrl+alt+f386"
      });
    }
    /* homepage-round594：課堂三百二十四分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage594QquattuorvigintitrecentvdcState) {
      var e594 = window.__homepage594QquattuorvigintitrecentvdcState();
      items.push({
        title: e594.open
          ? "關閉課堂三百二十四分位距比（目前 " + e594.numberText + "）"
          : "開啟課堂三百二十四分位距比（大圖依 x 分低半與高半，各算三百二十四分位距散布（組內殘差排好後 P99.691 減 P0.309，只看中間三百二十四分之三百二十二），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e594.numberText + "，" + e594.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "quattuorvigintitrecentvdc-toggle",
        hay: "quattuorvigintitrecentvdc quattuorvigintitrecentile range 三百二十四分位距 P0.309 P99.691 中間三百二十四分之三百二十二 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f387"
      });
      items.push({
        title: "清除三百二十四分位距比練習成績（" + e594.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "quattuorvigintitrecentvdc-clear",
        hay: "quattuorvigintitrecentvdc quattuorvigintitrecentile range 三百二十四分位距 P0.309 P99.691 組內 清除 成績 練習 clear shift+ctrl+alt+f387"
      });
    }
    /* homepage-round595：課堂三百二十五分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage595QquinquevigintitrecentvdcState) {
      var e595 = window.__homepage595QquinquevigintitrecentvdcState();
      items.push({
        title: e595.open
          ? "關閉課堂三百二十五分位距比（目前 " + e595.numberText + "）"
          : "開啟課堂三百二十五分位距比（大圖依 x 分低半與高半，各算三百二十五分位距散布（組內殘差排好後 P99.692 減 P0.308，只看中間三百二十五分之三百二十三），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e595.numberText + "，" + e595.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "quinquevigintitrecentvdc-toggle",
        hay: "quinquevigintitrecentvdc quinquevigintitrecentile range 三百二十五分位距 P0.308 P99.692 中間三百二十五分之三百二十三 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f388"
      });
      items.push({
        title: "清除三百二十五分位距比練習成績（" + e595.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "quinquevigintitrecentvdc-clear",
        hay: "quinquevigintitrecentvdc quinquevigintitrecentile range 三百二十五分位距 P0.308 P99.692 組內 清除 成績 練習 clear shift+ctrl+alt+f388"
      });
    }
    /* homepage-round596：課堂三百二十六分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage596QsexvigintitrecentvdcState) {
      var e596 = window.__homepage596QsexvigintitrecentvdcState();
      items.push({
        title: e596.open
          ? "關閉課堂三百二十六分位距比（目前 " + e596.numberText + "）"
          : "開啟課堂三百二十六分位距比（大圖依 x 分低半與高半，各算三百二十六分位距散布（組內殘差排好後 P99.693 減 P0.307，只看中間三百二十六分之三百二十四），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e596.numberText + "，" + e596.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "sexvigintitrecentvdc-toggle",
        hay: "sexvigintitrecentvdc sexvigintitrecentile range 三百二十六分位距 P0.307 P99.693 中間三百二十六分之三百二十四 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f389"
      });
      items.push({
        title: "清除三百二十六分位距比練習成績（" + e596.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "sexvigintitrecentvdc-clear",
        hay: "sexvigintitrecentvdc sexvigintitrecentile range 三百二十六分位距 P0.307 P99.693 組內 清除 成績 練習 clear shift+ctrl+alt+f389"
      });
    }
    /* homepage-round597：課堂三百二十七分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage597QseptemvigintitrecentvdcState) {
      var e597 = window.__homepage597QseptemvigintitrecentvdcState();
      items.push({
        title: e597.open
          ? "關閉課堂三百二十七分位距比（目前 " + e597.numberText + "）"
          : "開啟課堂三百二十七分位距比（大圖依 x 分低半與高半，各算三百二十七分位距散布（組內殘差排好後 P99.694 減 P0.306，只看中間三百二十七分之三百二十五），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e597.numberText + "，" + e597.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "septemvigintitrecentvdc-toggle",
        hay: "septemvigintitrecentvdc septemvigintitrecentile range 三百二十七分位距 P0.306 P99.694 中間三百二十七分之三百二十五 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f390"
      });
      items.push({
        title: "清除三百二十七分位距比練習成績（" + e597.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "septemvigintitrecentvdc-clear",
        hay: "septemvigintitrecentvdc septemvigintitrecentile range 三百二十七分位距 P0.306 P99.694 組內 清除 成績 練習 clear shift+ctrl+alt+f390"
      });
    }
    /* homepage-round598：課堂三百二十八分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage598QoctovigintitrecentvdcState) {
      var e598 = window.__homepage598QoctovigintitrecentvdcState();
      items.push({
        title: e598.open
          ? "關閉課堂三百二十八分位距比（目前 " + e598.numberText + "）"
          : "開啟課堂三百二十八分位距比（大圖依 x 分低半與高半，各算三百二十八分位距散布（組內殘差排好後 P99.695 減 P0.305，只看中間三百二十八分之三百二十六），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e598.numberText + "，" + e598.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "octovigintitrecentvdc-toggle",
        hay: "octovigintitrecentvdc octovigintitrecentile range 三百二十八分位距 P0.305 P99.695 中間三百二十八分之三百二十六 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f391"
      });
      items.push({
        title: "清除三百二十八分位距比練習成績（" + e598.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "octovigintitrecentvdc-clear",
        hay: "octovigintitrecentvdc octovigintitrecentile range 三百二十八分位距 P0.305 P99.695 組內 清除 成績 練習 clear shift+ctrl+alt+f391"
      });
    }
    /* homepage-round599：課堂三百二十九分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage599QnovemvigintitrecentvdcState) {
      var e599 = window.__homepage599QnovemvigintitrecentvdcState();
      items.push({
        title: e599.open
          ? "關閉課堂三百二十九分位距比（目前 " + e599.numberText + "）"
          : "開啟課堂三百二十九分位距比（大圖依 x 分低半與高半，各算三百二十九分位距散布（組內殘差排好後 P99.696 減 P0.304，只看中間三百二十九分之三百二十七），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e599.numberText + "，" + e599.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "novemvigintitrecentvdc-toggle",
        hay: "novemvigintitrecentvdc novemvigintitrecentile range 三百二十九分位距 P0.304 P99.696 中間三百二十九分之三百二十七 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f392"
      });
      items.push({
        title: "清除三百二十九分位距比練習成績（" + e599.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "novemvigintitrecentvdc-clear",
        hay: "novemvigintitrecentvdc novemvigintitrecentile range 三百二十九分位距 P0.304 P99.696 組內 清除 成績 練習 clear shift+ctrl+alt+f392"
      });
    }
    /* homepage-round631：課堂三百六十一分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage631QunsexagintatrecentvdcState) {
      var e631 = window.__homepage631QunsexagintatrecentvdcState();
      items.push({
        title: e631.open
          ? "關閉課堂三百六十一分位距比（目前 " + e631.numberText + "）"
          : "開啟課堂三百六十一分位距比（大圖依 x 分低半與高半，各算三百六十一分位距散布（組內殘差排好後 P99.723 減 P0.277，只看中間三百六十一一分之三百五十九），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e631.numberText + "，" + e631.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "unsexagintatrecentvdc-toggle",
        hay: "unsexagintatrecentvdc unsexagintatrecentile range 三百六十一分位距 P0.277 P99.723 中間三百六十一一分之三百五十九 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f424"
      });
      items.push({
        title: "清除三百六十一分位距比練習成績（" + e631.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "unsexagintatrecentvdc-clear",
        hay: "unsexagintatrecentvdc unsexagintatrecentile range 三百六十一分位距 P0.277 P99.723 組內 清除 成績 練習 clear shift+ctrl+alt+f424"
      });
    }
    /* homepage-round632：課堂三百六十二分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage632QduosexagintatrecentvdcState) {
      var e632 = window.__homepage632QduosexagintatrecentvdcState();
      items.push({
        title: e632.open
          ? "關閉課堂三百六十二分位距比（目前 " + e632.numberText + "）"
          : "開啟課堂三百六十二分位距比（大圖依 x 分低半與高半，各算三百六十二分位距散布（組內殘差排好後 P99.724 減 P0.276，只看中間三百六十二分之三百六十），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e632.numberText + "，" + e632.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "duosexagintatrecentvdc-toggle",
        hay: "duosexagintatrecentvdc duosexagintatrecentile range 三百六十二分位距 P0.276 P99.724 中間三百六十二分之三百六十 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f425"
      });
      items.push({
        title: "清除三百六十二分位距比練習成績（" + e632.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "duosexagintatrecentvdc-clear",
        hay: "duosexagintatrecentvdc duosexagintatrecentile range 三百六十二分位距 P0.276 P99.724 組內 清除 成績 練習 clear shift+ctrl+alt+f425"
      });
    }
    /* homepage-round633：課堂三百六十三分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage633QtresexagintatrecentvdcState) {
      var e633 = window.__homepage633QtresexagintatrecentvdcState();
      items.push({
        title: e633.open
          ? "關閉課堂三百六十三分位距比（目前 " + e633.numberText + "）"
          : "開啟課堂三百六十三分位距比（大圖依 x 分低半與高半，各算三百六十三分位距散布（組內殘差排好後 P99.725 減 P0.275，只看中間三百六十三分之三百六十一），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e633.numberText + "，" + e633.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "tresexagintatrecentvdc-toggle",
        hay: "tresexagintatrecentvdc tresexagintatrecentile range 三百六十三分位距 P0.275 P99.725 中間三百六十三分之三百六十一 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f426"
      });
      items.push({
        title: "清除三百六十三分位距比練習成績（" + e633.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "tresexagintatrecentvdc-clear",
        hay: "tresexagintatrecentvdc tresexagintatrecentile range 三百六十三分位距 P0.275 P99.725 組內 清除 成績 練習 clear shift+ctrl+alt+f426"
      });
    }
    /* homepage-round634：課堂三百六十四分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage634QquattuorsexagintatrecentvdcState) {
      var e634 = window.__homepage634QquattuorsexagintatrecentvdcState();
      items.push({
        title: e634.open
          ? "關閉課堂三百六十四分位距比（目前 " + e634.numberText + "）"
          : "開啟課堂三百六十四分位距比（大圖依 x 分低半與高半，各算三百六十四分位距散布（組內殘差排好後 P99.725 減 P0.275，只看中間三百六十四分之三百六十二），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e634.numberText + "，" + e634.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "quattuorsexagintatrecentvdc-toggle",
        hay: "quattuorsexagintatrecentvdc quattuorsexagintatrecentile range 三百六十四分位距 P0.275 P99.725 中間三百六十四分之三百六十二 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f427"
      });
      items.push({
        title: "清除三百六十四分位距比練習成績（" + e634.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "quattuorsexagintatrecentvdc-clear",
        hay: "quattuorsexagintatrecentvdc quattuorsexagintatrecentile range 三百六十四分位距 P0.275 P99.725 組內 清除 成績 練習 clear shift+ctrl+alt+f427"
      });
    }
    /* homepage-round635：課堂三百六十五分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage635QquinquesexagintatrecentvdcState) {
      var e635 = window.__homepage635QquinquesexagintatrecentvdcState();
      items.push({
        title: e635.open
          ? "關閉課堂三百六十五分位距比（目前 " + e635.numberText + "）"
          : "開啟課堂三百六十五分位距比（大圖依 x 分低半與高半，各算三百六十五分位距散布（組內殘差排好後 P99.726 減 P0.274，只看中間三百六十五分之三百六十三），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e635.numberText + "，" + e635.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "quinquesexagintatrecentvdc-toggle",
        hay: "quinquesexagintatrecentvdc quinquesexagintatrecentile range 三百六十五分位距 P0.274 P99.726 中間三百六十五分之三百六十三 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f428"
      });
      items.push({
        title: "清除三百六十五分位距比練習成績（" + e635.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "quinquesexagintatrecentvdc-clear",
        hay: "quinquesexagintatrecentvdc quinquesexagintatrecentile range 三百六十五分位距 P0.274 P99.726 組內 清除 成績 練習 clear shift+ctrl+alt+f428"
      });
    }
    /* homepage-round636：課堂三百六十六分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage636QsexsexagintatrecentvdcState) {
      var e636 = window.__homepage636QsexsexagintatrecentvdcState();
      items.push({
        title: e636.open
          ? "關閉課堂三百六十六分位距比（目前 " + e636.numberText + "）"
          : "開啟課堂三百六十六分位距比（大圖依 x 分低半與高半，各算三百六十六分位距散布（組內殘差排好後 P99.727 減 P0.273，只看中間三百六十六分之三百六十四），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e636.numberText + "，" + e636.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "sexsexagintatrecentvdc-toggle",
        hay: "sexsexagintatrecentvdc sexsexagintatrecentile range 三百六十六分位距 P0.273 P99.727 中間三百六十六分之三百六十四 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f429"
      });
      items.push({
        title: "清除三百六十六分位距比練習成績（" + e636.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "sexsexagintatrecentvdc-clear",
        hay: "sexsexagintatrecentvdc sexsexagintatrecentile range 三百六十六分位距 P0.273 P99.727 組內 清除 成績 練習 clear shift+ctrl+alt+f429"
      });
    }
    /* homepage-round637：課堂三百六十七分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage637QseptemsexagintatrecentvdcState) {
      var e637 = window.__homepage637QseptemsexagintatrecentvdcState();
      items.push({
        title: e637.open
          ? "關閉課堂三百六十七分位距比（目前 " + e637.numberText + "）"
          : "開啟課堂三百六十七分位距比（大圖依 x 分低半與高半，各算三百六十七分位距散布（組內殘差排好後 P99.728 減 P0.272，只看中間三百六十七分之三百六十五），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e637.numberText + "，" + e637.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "septemsexagintatrecentvdc-toggle",
        hay: "septemsexagintatrecentvdc septemsexagintatrecentile range 三百六十七分位距 P0.272 P99.728 中間三百六十七分之三百六十五 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f430"
      });
      items.push({
        title: "清除三百六十七分位距比練習成績（" + e637.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "septemsexagintatrecentvdc-clear",
        hay: "septemsexagintatrecentvdc septemsexagintatrecentile range 三百六十七分位距 P0.272 P99.728 組內 清除 成績 練習 clear shift+ctrl+alt+f430"
      });
    }
    /* homepage-round638：課堂三百六十八分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage638QoctosexagintatrecentvdcState) {
      var e638 = window.__homepage638QoctosexagintatrecentvdcState();
      items.push({
        title: e638.open
          ? "關閉課堂三百六十八分位距比（目前 " + e638.numberText + "）"
          : "開啟課堂三百六十八分位距比（大圖依 x 分低半與高半，各算三百六十八分位距散布（組內殘差排好後 P99.728 減 P0.272，只看中間三百六十八分之三百六十六），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e638.numberText + "，" + e638.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "octosexagintatrecentvdc-toggle",
        hay: "octosexagintatrecentvdc octosexagintatrecentile range 三百六十八分位距 P0.272 P99.728 中間三百六十八分之三百六十六 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f431"
      });
      items.push({
        title: "清除三百六十八分位距比練習成績（" + e638.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "octosexagintatrecentvdc-clear",
        hay: "octosexagintatrecentvdc octosexagintatrecentile range 三百六十八分位距 P0.272 P99.728 組內 清除 成績 練習 clear shift+ctrl+alt+f431"
      });
    }
    /* homepage-round639：課堂三百六十九分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage639QnovemsexagintatrecentvdcState) {
      var e639 = window.__homepage639QnovemsexagintatrecentvdcState();
      items.push({
        title: e639.open
          ? "關閉課堂三百六十九分位距比（目前 " + e639.numberText + "）"
          : "開啟課堂三百六十九分位距比（大圖依 x 分低半與高半，各算三百六十九分位距散布（組內殘差排好後 P99.729 減 P0.271，只看中間三百六十九分之三百六十七），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e639.numberText + "，" + e639.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "novemsexagintatrecentvdc-toggle",
        hay: "novemsexagintatrecentvdc novemsexagintatrecentile range 三百六十九分位距 P0.271 P99.729 中間三百六十九分之三百六十七 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f432"
      });
      items.push({
        title: "清除三百六十九分位距比練習成績（" + e639.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "novemsexagintatrecentvdc-clear",
        hay: "novemsexagintatrecentvdc novemsexagintatrecentile range 三百六十九分位距 P0.271 P99.729 組內 清除 成績 練習 clear shift+ctrl+alt+f432"
      });
    }
    /* homepage-round640：課堂三百七十分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage640QseptuagintatrecentvdcState) {
      var e640 = window.__homepage640QseptuagintatrecentvdcState();
      items.push({
        title: e640.open
          ? "關閉課堂三百七十分位距比（目前 " + e640.numberText + "）"
          : "開啟課堂三百七十分位距比（大圖依 x 分低半與高半，各算三百七十分位距散布（組內殘差排好後 P99.730 減 P0.270，只看中間三百七十分之三百六十八），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e640.numberText + "，" + e640.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "septuagintatrecentvdc-toggle",
        hay: "septuagintatrecentvdc septuagintatrecentile range 三百七十分位距 P0.270 P99.730 中間三百七十分之三百六十八 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f433"
      });
      items.push({
        title: "清除三百七十分位距比練習成績（" + e640.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "septuagintatrecentvdc-clear",
        hay: "septuagintatrecentvdc septuagintatrecentile range 三百七十分位距 P0.270 P99.730 組內 清除 成績 練習 clear shift+ctrl+alt+f433"
      });
    }
    /* homepage-round641：課堂三百七十一分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage641QunseptuagintatrecentvdcState) {
      var e641 = window.__homepage641QunseptuagintatrecentvdcState();
      items.push({
        title: e641.open
          ? "關閉課堂三百七十一分位距比（目前 " + e641.numberText + "）"
          : "開啟課堂三百七十一分位距比（大圖依 x 分低半與高半，各算三百七十一分位距散布（組內殘差排好後 P99.730 減 P0.270，只看中間三百七十一分之三百六十九），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e641.numberText + "，" + e641.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "unseptuagintatrecentvdc-toggle",
        hay: "unseptuagintatrecentvdc unseptuagintatrecentile range 三百七十一分位距 P0.270 P99.730 中間三百七十一分之三百六十九 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f434"
      });
      items.push({
        title: "清除三百七十一分位距比練習成績（" + e641.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "unseptuagintatrecentvdc-clear",
        hay: "unseptuagintatrecentvdc unseptuagintatrecentile range 三百七十一分位距 P0.270 P99.730 組內 清除 成績 練習 clear shift+ctrl+alt+f434"
      });
    }
    /* homepage-round642：課堂三百七十二分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage642QduoseptuagintatrecentvdcState) {
      var e642 = window.__homepage642QduoseptuagintatrecentvdcState();
      items.push({
        title: e642.open
          ? "關閉課堂三百七十二分位距比（目前 " + e642.numberText + "）"
          : "開啟課堂三百七十二分位距比（大圖依 x 分低半與高半，各算三百七十二分位距散布（組內殘差排好後 P99.731 減 P0.269，只看中間三百七十二分之三百七十），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e642.numberText + "，" + e642.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "duoseptuagintatrecentvdc-toggle",
        hay: "duoseptuagintatrecentvdc duoseptuagintatrecentile range 三百七十二分位距 P0.269 P99.731 中間三百七十二分之三百七十 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f435"
      });
      items.push({
        title: "清除三百七十二分位距比練習成績（" + e642.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "duoseptuagintatrecentvdc-clear",
        hay: "duoseptuagintatrecentvdc duoseptuagintatrecentile range 三百七十二分位距 P0.269 P99.731 組內 清除 成績 練習 clear shift+ctrl+alt+f435"
      });
    }
    /* homepage-round659：課堂三百八十九分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage659QnovemoctogintatrecentvdcState) {
      var e659 = window.__homepage659QnovemoctogintatrecentvdcState();
      items.push({
        title: e659.open
          ? "關閉課堂三百八十九分位距比（目前 " + e659.numberText + "）"
          : "開啟課堂三百八十九分位距比（大圖依 x 分低半與高半，各算三百八十九分位距散布（組內殘差排好後 P99.743 減 P0.257，只看中間三百八十九分之三百八十七），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e659.numberText + "，" + e659.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "novemoctogintatrecentvdc-toggle",
        hay: "novemoctogintatrecentvdc novemoctogintatrecentile range 三百八十九分位距 P0.257 P99.743 中間三百八十九分之三百八十七 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f452"
      });
      items.push({
        title: "清除三百八十九分位距比練習成績（" + e659.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "novemoctogintatrecentvdc-clear",
        hay: "novemoctogintatrecentvdc novemoctogintatrecentile range 三百八十九分位距 P0.257 P99.743 組內 清除 成績 練習 clear shift+ctrl+alt+f452"
      });
    }
    /* homepage-round660：課堂三百九十分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage660QnonagintatrecentvdcState) {
      var e660 = window.__homepage660QnonagintatrecentvdcState();
      items.push({
        title: e660.open
          ? "關閉課堂三百九十分位距比（目前 " + e660.numberText + "）"
          : "開啟課堂三百九十分位距比（大圖依 x 分低半與高半，各算三百九十分位距散布（組內殘差排好後 P99.744 減 P0.256，只看中間三百九十分之三百八十八），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e660.numberText + "，" + e660.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "nonagintatrecentvdc-toggle",
        hay: "nonagintatrecentvdc nonagintatrecentile range 三百九十分位距 P0.256 P99.744 中間三百九十分之三百八十八 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f453"
      });
      items.push({
        title: "清除三百九十分位距比練習成績（" + e660.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "nonagintatrecentvdc-clear",
        hay: "nonagintatrecentvdc nonagintatrecentile range 三百九十分位距 P0.256 P99.744 組內 清除 成績 練習 clear shift+ctrl+alt+f453"
      });
    }
    /* homepage-round661：課堂三百九十一分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage661QunnonagintatrecentvdcState) {
      var e661 = window.__homepage661QunnonagintatrecentvdcState();
      items.push({
        title: e661.open
          ? "關閉課堂三百九十一分位距比（目前 " + e661.numberText + "）"
          : "開啟課堂三百九十一分位距比（大圖依 x 分低半與高半，各算三百九十一分位距散布（組內殘差排好後 P99.744 減 P0.256，只看中間三百九十一分之三百八十九），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e661.numberText + "，" + e661.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "unnonagintatrecentvdc-toggle",
        hay: "unnonagintatrecentvdc unnonagintatrecentile range 三百九十一分位距 P0.256 P99.744 中間三百九十一分之三百八十九 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f454"
      });
      items.push({
        title: "清除三百九十一分位距比練習成績（" + e661.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "unnonagintatrecentvdc-clear",
        hay: "unnonagintatrecentvdc unnonagintatrecentile range 三百九十一分位距 P0.256 P99.744 組內 清除 成績 練習 clear shift+ctrl+alt+f454"
      });
    }
    /* homepage-round662：課堂三百九十二分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage662QduononagintatrecentvdcState) {
      var e662 = window.__homepage662QduononagintatrecentvdcState();
      items.push({
        title: e662.open
          ? "關閉課堂三百九十二分位距比（目前 " + e662.numberText + "）"
          : "開啟課堂三百九十二分位距比（大圖依 x 分低半與高半，各算三百九十二分位距散布（組內殘差排好後 P99.745 減 P0.255，只看中間三百九十二分之三百九十），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e662.numberText + "，" + e662.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "duononagintatrecentvdc-toggle",
        hay: "duononagintatrecentvdc duononagintatrecentile range 三百九十二分位距 P0.255 P99.745 中間三百九十二分之三百九十 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f455"
      });
      items.push({
        title: "清除三百九十二分位距比練習成績（" + e662.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "duononagintatrecentvdc-clear",
        hay: "duononagintatrecentvdc duononagintatrecentile range 三百九十二分位距 P0.255 P99.745 組內 清除 成績 練習 clear shift+ctrl+alt+f455"
      });
    }
    /* homepage-round663：課堂三百九十三分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage663QtrinonagintatrecentvdcState) {
      var e663 = window.__homepage663QtrinonagintatrecentvdcState();
      items.push({
        title: e663.open
          ? "關閉課堂三百九十三分位距比（目前 " + e663.numberText + "）"
          : "開啟課堂三百九十三分位距比（大圖依 x 分低半與高半，各算三百九十三分位距散布（組內殘差排好後 P99.746 減 P0.254，只看中間三百九十三分之三百九十一），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e663.numberText + "，" + e663.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "trinonagintatrecentvdc-toggle",
        hay: "trinonagintatrecentvdc trinonagintatrecentile range 三百九十三分位距 P0.254 P99.746 中間三百九十三分之三百九十一 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f456"
      });
      items.push({
        title: "清除三百九十三分位距比練習成績（" + e663.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "trinonagintatrecentvdc-clear",
        hay: "trinonagintatrecentvdc trinonagintatrecentile range 三百九十三分位距 P0.254 P99.746 組內 清除 成績 練習 clear shift+ctrl+alt+f456"
      });
    }
    /* homepage-round664：課堂三百九十四分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage664QquattuornonagintatrecentvdcState) {
      var e664 = window.__homepage664QquattuornonagintatrecentvdcState();
      items.push({
        title: e664.open
          ? "關閉課堂三百九十四分位距比（目前 " + e664.numberText + "）"
          : "開啟課堂三百九十四分位距比（大圖依 x 分低半與高半，各算三百九十四分位距散布（組內殘差排好後 P99.746 減 P0.254，只看中間三百九十四分之三百九十二），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e664.numberText + "，" + e664.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "quattuornonagintatrecentvdc-toggle",
        hay: "quattuornonagintatrecentvdc quattuornonagintatrecentile range 三百九十四分位距 P0.254 P99.746 中間三百九十四分之三百九十二 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f457"
      });
      items.push({
        title: "清除三百九十四分位距比練習成績（" + e664.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "quattuornonagintatrecentvdc-clear",
        hay: "quattuornonagintatrecentvdc quattuornonagintatrecentile range 三百九十四分位距 P0.254 P99.746 組內 清除 成績 練習 clear shift+ctrl+alt+f457"
      });
    }
    /* homepage-round665：課堂三百九十五分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage665QquinquenonagintatrecentvdcState) {
      var e665 = window.__homepage665QquinquenonagintatrecentvdcState();
      items.push({
        title: e665.open
          ? "關閉課堂三百九十五分位距比（目前 " + e665.numberText + "）"
          : "開啟課堂三百九十五分位距比（大圖依 x 分低半與高半，各算三百九十五分位距散布（組內殘差排好後 P99.747 減 P0.253，只看中間三百九十五分之三百九十三），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e665.numberText + "，" + e665.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "quinquenonagintatrecentvdc-toggle",
        hay: "quinquenonagintatrecentvdc quinquenonagintatrecentile range 三百九十五分位距 P0.253 P99.747 中間三百九十五分之三百九十三 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f458"
      });
      items.push({
        title: "清除三百九十五分位距比練習成績（" + e665.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "quinquenonagintatrecentvdc-clear",
        hay: "quinquenonagintatrecentvdc quinquenonagintatrecentile range 三百九十五分位距 P0.253 P99.747 組內 清除 成績 練習 clear shift+ctrl+alt+f458"
      });
    }
    /* homepage-round666：課堂三百九十六分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage666QsexnonagintatrecentvdcState) {
      var e666 = window.__homepage666QsexnonagintatrecentvdcState();
      items.push({
        title: e666.open
          ? "關閉課堂三百九十六分位距比（目前 " + e666.numberText + "）"
          : "開啟課堂三百九十六分位距比（大圖依 x 分低半與高半，各算三百九十六分位距散布（組內殘差排好後 P99.747 減 P0.253，只看中間三百九十六分之三百九十四），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e666.numberText + "，" + e666.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "sexnonagintatrecentvdc-toggle",
        hay: "sexnonagintatrecentvdc sexnonagintatrecentile range 三百九十六分位距 P0.253 P99.747 中間三百九十六分之三百九十四 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f459"
      });
      items.push({
        title: "清除三百九十六分位距比練習成績（" + e666.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "sexnonagintatrecentvdc-clear",
        hay: "sexnonagintatrecentvdc sexnonagintatrecentile range 三百九十六分位距 P0.253 P99.747 組內 清除 成績 練習 clear shift+ctrl+alt+f459"
      });
    }
    /* homepage-round667：課堂三百九十七分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage667QseptemnonagintatrecentvdcState) {
      var e667 = window.__homepage667QseptemnonagintatrecentvdcState();
      items.push({
        title: e667.open
          ? "關閉課堂三百九十七分位距比（目前 " + e667.numberText + "）"
          : "開啟課堂三百九十七分位距比（大圖依 x 分低半與高半，各算三百九十七分位距散布（組內殘差排好後 P99.748 減 P0.252，只看中間三百九十七分之三百九十五），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e667.numberText + "，" + e667.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "septemnonagintatrecentvdc-toggle",
        hay: "septemnonagintatrecentvdc septemnonagintatrecentile range 三百九十七分位距 P0.252 P99.748 中間三百九十七分之三百九十五 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f460"
      });
      items.push({
        title: "清除三百九十七分位距比練習成績（" + e667.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "septemnonagintatrecentvdc-clear",
        hay: "septemnonagintatrecentvdc septemnonagintatrecentile range 三百九十七分位距 P0.252 P99.748 組內 清除 成績 練習 clear shift+ctrl+alt+f460"
      });
    }
    /* homepage-round668：課堂三百九十八分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage668QoctononagintatrecentvdcState) {
      var e668 = window.__homepage668QoctononagintatrecentvdcState();
      items.push({
        title: e668.open
          ? "關閉課堂三百九十八分位距比（目前 " + e668.numberText + "）"
          : "開啟課堂三百九十八分位距比（大圖依 x 分低半與高半，各算三百九十八分位距散布（組內殘差排好後 P99.749 減 P0.251，只看中間三百九十八分之三百九十六），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e668.numberText + "，" + e668.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "octononagintatrecentvdc-toggle",
        hay: "octononagintatrecentvdc octononagintatrecentile range 三百九十八分位距 P0.251 P99.749 中間三百九十八分之三百九十六 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f461"
      });
      items.push({
        title: "清除三百九十八分位距比練習成績（" + e668.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "octononagintatrecentvdc-clear",
        hay: "octononagintatrecentvdc octononagintatrecentile range 三百九十八分位距 P0.251 P99.749 組內 清除 成績 練習 clear shift+ctrl+alt+f461"
      });
    }
    /* homepage-round669：課堂三百九十九分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage669QnovemnonagintatrecentvdcState) {
      var e669 = window.__homepage669QnovemnonagintatrecentvdcState();
      items.push({
        title: e669.open
          ? "關閉課堂三百九十九分位距比（目前 " + e669.numberText + "）"
          : "開啟課堂三百九十九分位距比（大圖依 x 分低半與高半，各算三百九十九分位距散布（組內殘差排好後 P99.749 減 P0.251，只看中間三百九十九分之三百九十七），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e669.numberText + "，" + e669.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "novemnonagintatrecentvdc-toggle",
        hay: "novemnonagintatrecentvdc novemnonagintatrecentile range 三百九十九分位距 P0.251 P99.749 中間三百九十九分之三百九十七 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f462"
      });
      items.push({
        title: "清除三百九十九分位距比練習成績（" + e669.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "novemnonagintatrecentvdc-clear",
        hay: "novemnonagintatrecentvdc novemnonagintatrecentile range 三百九十九分位距 P0.251 P99.749 組內 清除 成績 練習 clear shift+ctrl+alt+f462"
      });
    }
    /* homepage-round670：課堂四百分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage670QquadringentvdcState) {
      var e670 = window.__homepage670QquadringentvdcState();
      items.push({
        title: e670.open
          ? "關閉課堂四百分位距比（目前 " + e670.numberText + "）"
          : "開啟課堂四百分位距比（大圖依 x 分低半與高半，各算四百分位距散布（組內殘差排好後 P99.750 減 P0.250，只看中間四百分之三百九十八），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e670.numberText + "，" + e670.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "quadringentvdc-toggle",
        hay: "quadringentvdc quadringentile range 四百分位距 P0.250 P99.750 中間四百分之三百九十八 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f462"
      });
      items.push({
        title: "清除四百分位距比練習成績（" + e670.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "quadringentvdc-clear",
        hay: "quadringentvdc quadringentile range 四百分位距 P0.250 P99.750 組內 清除 成績 練習 clear shift+ctrl+alt+f462"
      });
    }
    /* homepage-round671：課堂四百零一分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage671QunquadringentvdcState) {
      var e671 = window.__homepage671QunquadringentvdcState();
      items.push({
        title: e671.open
          ? "關閉課堂四百零一分位距比（目前 " + e671.numberText + "）"
          : "開啟課堂四百零一分位距比（大圖依 x 分低半與高半，各算四百零一分位距散布（組內殘差排好後 P99.751 減 P0.249，只看中間四百零一分之三百九十九），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e671.numberText + "，" + e671.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "unquadringentvdc-toggle",
        hay: "unquadringentvdc unquadringentile range 四百零一分位距 P0.249 P99.751 中間四百零一分之三百九十九 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f464"
      });
      items.push({
        title: "清除四百零一分位距比練習成績（" + e671.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "unquadringentvdc-clear",
        hay: "unquadringentvdc unquadringentile range 四百零一分位距 P0.249 P99.751 組內 清除 成績 練習 clear shift+ctrl+alt+f464"
      });
    }
    /* homepage-round672：課堂四百零二分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage672QduoquadringentvdcState) {
      var e672 = window.__homepage672QduoquadringentvdcState();
      items.push({
        title: e672.open
          ? "關閉課堂四百零二分位距比（目前 " + e672.numberText + "）"
          : "開啟課堂四百零二分位距比（大圖依 x 分低半與高半，各算四百零二分位距散布（組內殘差排好後 P99.751 減 P0.249，只看中間四百零二分之四百），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e672.numberText + "，" + e672.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "duoquadringentvdc-toggle",
        hay: "duoquadringentvdc duoquadringentile range 四百零二分位距 P0.249 P99.751 中間四百零二分之四百 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f464"
      });
      items.push({
        title: "清除四百零二分位距比練習成績（" + e672.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "duoquadringentvdc-clear",
        hay: "duoquadringentvdc duoquadringentile range 四百零二分位距 P0.249 P99.751 組內 清除 成績 練習 clear shift+ctrl+alt+f464"
      });
    }
    /* homepage-round673：課堂四百零三分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage673QtriquadringentvdcState) {
      var e673 = window.__homepage673QtriquadringentvdcState();
      items.push({
        title: e673.open
          ? "關閉課堂四百零三分位距比（目前 " + e673.numberText + "）"
          : "開啟課堂四百零三分位距比（大圖依 x 分低半與高半，各算四百零三分位距散布（組內殘差排好後 P99.752 減 P0.248，只看中間四百零三分之四百零一），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e673.numberText + "，" + e673.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "triquadringentvdc-toggle",
        hay: "triquadringentvdc triquadringentile range 四百零三分位距 P0.248 P99.752 中間四百零三分之四百零一 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f466"
      });
      items.push({
        title: "清除四百零三分位距比練習成績（" + e673.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "triquadringentvdc-clear",
        hay: "triquadringentvdc triquadringentile range 四百零三分位距 P0.248 P99.752 組內 清除 成績 練習 clear shift+ctrl+alt+f466"
      });
    }
    /* homepage-round674：課堂四百零四分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage674QquattuorquadringentvdcState) {
      var e674 = window.__homepage674QquattuorquadringentvdcState();
      items.push({
        title: e674.open
          ? "關閉課堂四百零四分位距比（目前 " + e674.numberText + "）"
          : "開啟課堂四百零四分位距比（大圖依 x 分低半與高半，各算四百零四分位距散布（組內殘差排好後 P99.752 減 P0.248，只看中間四百零四分之四百零二），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e674.numberText + "，" + e674.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "quattuorquadringentvdc-toggle",
        hay: "quattuorquadringentvdc quattuorquadringentile range 四百零四分位距 P0.248 P99.752 中間四百零四分之四百零二 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f467"
      });
      items.push({
        title: "清除四百零四分位距比練習成績（" + e674.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "quattuorquadringentvdc-clear",
        hay: "quattuorquadringentvdc quattuorquadringentile range 四百零四分位距 P0.248 P99.752 組內 清除 成績 練習 clear shift+ctrl+alt+f467"
      });
    }
    /* homepage-round675：課堂四百零五分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage675QquinquequadringentvdcState) {
      var e675 = window.__homepage675QquinquequadringentvdcState();
      items.push({
        title: e675.open
          ? "關閉課堂四百零五分位距比（目前 " + e675.numberText + "）"
          : "開啟課堂四百零五分位距比（大圖依 x 分低半與高半，各算四百零五分位距散布（組內殘差排好後 P99.753 減 P0.247，只看中間四百零五分之四百零三），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e675.numberText + "，" + e675.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "quinquequadringentvdc-toggle",
        hay: "quinquequadringentvdc quinquequadringentile range 四百零五分位距 P0.247 P99.753 中間四百零五分之四百零三 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f468"
      });
      items.push({
        title: "清除四百零五分位距比練習成績（" + e675.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "quinquequadringentvdc-clear",
        hay: "quinquequadringentvdc quinquequadringentile range 四百零五分位距 P0.247 P99.753 組內 清除 成績 練習 clear shift+ctrl+alt+f468"
      });
    }
    /* homepage-round676：課堂四百零六分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage676QsexquadringentvdcState) {
      var e676 = window.__homepage676QsexquadringentvdcState();
      items.push({
        title: e676.open
          ? "關閉課堂四百零六分位距比（目前 " + e676.numberText + "）"
          : "開啟課堂四百零六分位距比（大圖依 x 分低半與高半，各算四百零六分位距散布（組內殘差排好後 P99.754 減 P0.246，只看中間四百零六分之四百零四），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e676.numberText + "，" + e676.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "sexquadringentvdc-toggle",
        hay: "sexquadringentvdc sexquadringentile range 四百零六分位距 P0.246 P99.754 中間四百零六分之四百零四 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f469"
      });
      items.push({
        title: "清除四百零六分位距比練習成績（" + e676.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "sexquadringentvdc-clear",
        hay: "sexquadringentvdc sexquadringentile range 四百零六分位距 P0.246 P99.754 組內 清除 成績 練習 clear shift+ctrl+alt+f469"
      });
    }
    /* homepage-round677：課堂四百零七分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage677QseptemquadringentvdcState) {
      var e677 = window.__homepage677QseptemquadringentvdcState();
      items.push({
        title: e677.open
          ? "關閉課堂四百零七分位距比（目前 " + e677.numberText + "）"
          : "開啟課堂四百零七分位距比（大圖依 x 分低半與高半，各算四百零七分位距散布（組內殘差排好後 P99.754 減 P0.246，只看中間四百零七分之四百零五），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e677.numberText + "，" + e677.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "septemquadringentvdc-toggle",
        hay: "septemquadringentvdc septemquadringentile range 四百零七分位距 P0.246 P99.754 中間四百零七分之四百零五 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f470"
      });
      items.push({
        title: "清除四百零七分位距比練習成績（" + e677.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "septemquadringentvdc-clear",
        hay: "septemquadringentvdc septemquadringentile range 四百零七分位距 P0.246 P99.754 組內 清除 成績 練習 clear shift+ctrl+alt+f470"
      });
    }
    /* homepage-round678：課堂四百零八分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage678QoctoquadringentvdcState) {
      var e678 = window.__homepage678QoctoquadringentvdcState();
      items.push({
        title: e678.open
          ? "關閉課堂四百零八分位距比（目前 " + e678.numberText + "）"
          : "開啟課堂四百零八分位距比（大圖依 x 分低半與高半，各算四百零八分位距散布（組內殘差排好後 P99.755 減 P0.245，只看中間四百零八分之四百零六），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e678.numberText + "，" + e678.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "octoquadringentvdc-toggle",
        hay: "octoquadringentvdc octoquadringentile range 四百零八分位距 P0.245 P99.755 中間四百零八分之四百零六 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f471"
      });
      items.push({
        title: "清除四百零八分位距比練習成績（" + e678.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "octoquadringentvdc-clear",
        hay: "octoquadringentvdc octoquadringentile range 四百零八分位距 P0.245 P99.755 組內 清除 成績 練習 clear shift+ctrl+alt+f471"
      });
    }
    /* homepage-round679：課堂四百零九分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage679QnovemquadringentvdcState) {
      var e679 = window.__homepage679QnovemquadringentvdcState();
      items.push({
        title: e679.open
          ? "關閉課堂四百零九分位距比（目前 " + e679.numberText + "）"
          : "開啟課堂四百零九分位距比（大圖依 x 分低半與高半，各算四百零九分位距散布（組內殘差排好後 P99.756 減 P0.244，只看中間四百零九分之四百零七），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e679.numberText + "，" + e679.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "novemquadringentvdc-toggle",
        hay: "novemquadringentvdc novemquadringentile range 四百零九分位距 P0.244 P99.756 中間四百零九分之四百零七 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f472"
      });
      items.push({
        title: "清除四百零九分位距比練習成績（" + e679.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "novemquadringentvdc-clear",
        hay: "novemquadringentvdc novemquadringentile range 四百零九分位距 P0.244 P99.756 組內 清除 成績 練習 clear shift+ctrl+alt+f472"
      });
    }
    /* homepage-round680：課堂四百一十分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage680QdecemquadringentvdcState) {
      var e680 = window.__homepage680QdecemquadringentvdcState();
      items.push({
        title: e680.open
          ? "關閉課堂四百一十分位距比（目前 " + e680.numberText + "）"
          : "開啟課堂四百一十分位距比（大圖依 x 分低半與高半，各算四百一十分位距散布（組內殘差排好後 P99.756 減 P0.244，只看中間四百一十分之四百零八），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e680.numberText + "，" + e680.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "decemquadringentvdc-toggle",
        hay: "decemquadringentvdc decemquadringentile range 四百一十分位距 P0.244 P99.756 中間四百一十分之四百零八 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f473"
      });
      items.push({
        title: "清除四百一十分位距比練習成績（" + e680.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "decemquadringentvdc-clear",
        hay: "decemquadringentvdc decemquadringentile range 四百一十分位距 P0.244 P99.756 組內 清除 成績 練習 clear shift+ctrl+alt+f473"
      });
    }
    /* homepage-round681：課堂四百一十一分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage681QundecimquadringentvdcState) {
      var e681 = window.__homepage681QundecimquadringentvdcState();
      items.push({
        title: e681.open
          ? "關閉課堂四百一十一分位距比（目前 " + e681.numberText + "）"
          : "開啟課堂四百一十一分位距比（大圖依 x 分低半與高半，各算四百一十一分位距散布（組內殘差排好後 P99.757 減 P0.243，只看中間四百一十一分之四百零九），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e681.numberText + "，" + e681.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "undecimquadringentvdc-toggle",
        hay: "undecimquadringentvdc undecimquadringentile range 四百一十一分位距 P0.243 P99.757 中間四百一十一分之四百零九 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f474"
      });
      items.push({
        title: "清除四百一十一分位距比練習成績（" + e681.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "undecimquadringentvdc-clear",
        hay: "undecimquadringentvdc undecimquadringentile range 四百一十一分位距 P0.243 P99.757 組內 清除 成績 練習 clear shift+ctrl+alt+f474"
      });
    }
    /* homepage-round682：課堂四百一十二分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage682QduodecimquadringentvdcState) {
      var e682 = window.__homepage682QduodecimquadringentvdcState();
      items.push({
        title: e682.open
          ? "關閉課堂四百一十二分位距比（目前 " + e682.numberText + "）"
          : "開啟課堂四百一十二分位距比（大圖依 x 分低半與高半，各算四百一十二分位距散布（組內殘差排好後 P99.757 減 P0.243，只看中間四百一十二分之四百一十），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e682.numberText + "，" + e682.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "duodecimquadringentvdc-toggle",
        hay: "duodecimquadringentvdc duodecimquadringentile range 四百一十二分位距 P0.243 P99.757 中間四百一十二分之四百一十 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f475"
      });
      items.push({
        title: "清除四百一十二分位距比練習成績（" + e682.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "duodecimquadringentvdc-clear",
        hay: "duodecimquadringentvdc duodecimquadringentile range 四百一十二分位距 P0.243 P99.757 組內 清除 成績 練習 clear shift+ctrl+alt+f475"
      });
    }
    /* homepage-round683：課堂四百一十三分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage683QtredecimquadringentvdcState) {
      var e683 = window.__homepage683QtredecimquadringentvdcState();
      items.push({
        title: e683.open
          ? "關閉課堂四百一十三分位距比（目前 " + e683.numberText + "）"
          : "開啟課堂四百一十三分位距比（大圖依 x 分低半與高半，各算四百一十三分位距散布（組內殘差排好後 P99.758 減 P0.242，只看中間四百一十三分之四百一十一），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e683.numberText + "，" + e683.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "tredecimquadringentvdc-toggle",
        hay: "tredecimquadringentvdc tredecimquadringentile range 四百一十三分位距 P0.242 P99.758 中間四百一十三分之四百一十一 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f476"
      });
      items.push({
        title: "清除四百一十三分位距比練習成績（" + e683.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "tredecimquadringentvdc-clear",
        hay: "tredecimquadringentvdc tredecimquadringentile range 四百一十三分位距 P0.242 P99.758 組內 清除 成績 練習 clear shift+ctrl+alt+f476"
      });
    }
    /* homepage-round684：課堂四百一十四分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage684QquattuordecimquadringentvdcState) {
      var e684 = window.__homepage684QquattuordecimquadringentvdcState();
      items.push({
        title: e684.open
          ? "關閉課堂四百一十四分位距比（目前 " + e684.numberText + "）"
          : "開啟課堂四百一十四分位距比（大圖依 x 分低半與高半，各算四百一十四分位距散布（組內殘差排好後 P99.758 減 P0.242，只看中間四百一十四分之四百一十二），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e684.numberText + "，" + e684.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "quattuordecimquadringentvdc-toggle",
        hay: "quattuordecimquadringentvdc quattuordecimquadringentile range 四百一十四分位距 P0.242 P99.758 中間四百一十四分之四百一十二 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f477"
      });
      items.push({
        title: "清除四百一十四分位距比練習成績（" + e684.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "quattuordecimquadringentvdc-clear",
        hay: "quattuordecimquadringentvdc quattuordecimquadringentile range 四百一十四分位距 P0.242 P99.758 組內 清除 成績 練習 clear shift+ctrl+alt+f477"
      });
    }
    /* homepage-round685：課堂四百一十五分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage685QquindecimquadringentvdcState) {
      var e685 = window.__homepage685QquindecimquadringentvdcState();
      items.push({
        title: e685.open
          ? "關閉課堂四百一十五分位距比（目前 " + e685.numberText + "）"
          : "開啟課堂四百一十五分位距比（大圖依 x 分低半與高半，各算四百一十五分位距散布（組內殘差排好後 P99.759 減 P0.241，只看中間四百一十五分之四百一十三），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e685.numberText + "，" + e685.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "quindecimquadringentvdc-toggle",
        hay: "quindecimquadringentvdc quindecimquadringentile range 四百一十五分位距 P0.241 P99.759 中間四百一十五分之四百一十三 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f478"
      });
      items.push({
        title: "清除四百一十五分位距比練習成績（" + e685.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "quindecimquadringentvdc-clear",
        hay: "quindecimquadringentvdc quindecimquadringentile range 四百一十五分位距 P0.241 P99.759 組內 清除 成績 練習 clear shift+ctrl+alt+f478"
      });
    }
    /* homepage-round686：課堂四百一十六分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage686QsedecimquadringentvdcState) {
      var e686 = window.__homepage686QsedecimquadringentvdcState();
      items.push({
        title: e686.open
          ? "關閉課堂四百一十六分位距比（目前 " + e686.numberText + "）"
          : "開啟課堂四百一十六分位距比（大圖依 x 分低半與高半，各算四百一十六分位距散布（組內殘差排好後 P99.760 減 P0.240，只看中間四百一十六分之四百一十四），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e686.numberText + "，" + e686.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "sedecimquadringentvdc-toggle",
        hay: "sedecimquadringentvdc sedecimquadringentile range 四百一十六分位距 P0.240 P99.760 中間四百一十六分之四百一十四 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f479"
      });
      items.push({
        title: "清除四百一十六分位距比練習成績（" + e686.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "sedecimquadringentvdc-clear",
        hay: "sedecimquadringentvdc sedecimquadringentile range 四百一十六分位距 P0.240 P99.760 組內 清除 成績 練習 clear shift+ctrl+alt+f479"
      });
    }
    /* homepage-round687：課堂四百一十七分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage687QseptendecimquadringentvdcState) {
      var e687 = window.__homepage687QseptendecimquadringentvdcState();
      items.push({
        title: e687.open
          ? "關閉課堂四百一十七分位距比（目前 " + e687.numberText + "）"
          : "開啟課堂四百一十七分位距比（大圖依 x 分低半與高半，各算四百一十七分位距散布（組內殘差排好後 P99.760 減 P0.240，只看中間四百一十七分之四百一十五），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e687.numberText + "，" + e687.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "septendecimquadringentvdc-toggle",
        hay: "septendecimquadringentvdc septendecimquadringentile range 四百一十七分位距 P0.240 P99.760 中間四百一十七分之四百一十五 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f480"
      });
      items.push({
        title: "清除四百一十七分位距比練習成績（" + e687.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "septendecimquadringentvdc-clear",
        hay: "septendecimquadringentvdc septendecimquadringentile range 四百一十七分位距 P0.240 P99.760 組內 清除 成績 練習 clear shift+ctrl+alt+f480"
      });
    }
    /* homepage-round688：課堂四百一十八分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage688QduodevigintiquadringentvdcState) {
      var e688 = window.__homepage688QduodevigintiquadringentvdcState();
      items.push({
        title: e688.open
          ? "關閉課堂四百一十八分位距比（目前 " + e688.numberText + "）"
          : "開啟課堂四百一十八分位距比（大圖依 x 分低半與高半，各算四百一十八分位距散布（組內殘差排好後 P99.761 減 P0.239，只看中間四百一十八分之四百一十六），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e688.numberText + "，" + e688.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "duodevigintiquadringentvdc-toggle",
        hay: "duodevigintiquadringentvdc duodevigintiquadringentile range 四百一十八分位距 P0.239 P99.761 中間四百一十八分之四百一十六 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f481"
      });
      items.push({
        title: "清除四百一十八分位距比練習成績（" + e688.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "duodevigintiquadringentvdc-clear",
        hay: "duodevigintiquadringentvdc duodevigintiquadringentile range 四百一十八分位距 P0.239 P99.761 組內 清除 成績 練習 clear shift+ctrl+alt+f481"
      });
    }
    /* homepage-round689：課堂四百一十九分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage689QundevigintiquadringentvdcState) {
      var e689 = window.__homepage689QundevigintiquadringentvdcState();
      items.push({
        title: e689.open
          ? "關閉課堂四百一十九分位距比（目前 " + e689.numberText + "）"
          : "開啟課堂四百一十九分位距比（大圖依 x 分低半與高半，各算四百一十九分位距散布（組內殘差排好後 P99.761 減 P0.239，只看中間四百一十九分之四百一十六），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e689.numberText + "，" + e689.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "undevigintiquadringentvdc-toggle",
        hay: "undevigintiquadringentvdc undevigintiquadringentile range 四百一十九分位距 P0.239 P99.761 中間四百一十九分之四百一十六 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f482"
      });
      items.push({
        title: "清除四百一十九分位距比練習成績（" + e689.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "undevigintiquadringentvdc-clear",
        hay: "undevigintiquadringentvdc undevigintiquadringentile range 四百一十九分位距 P0.239 P99.761 組內 清除 成績 練習 clear shift+ctrl+alt+f482"
      });
    }
    /* homepage-round690：課堂四百二十分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage690QvigintiquadringentvdcState) {
      var e690 = window.__homepage690QvigintiquadringentvdcState();
      items.push({
        title: e690.open
          ? "關閉課堂四百二十分位距比（目前 " + e690.numberText + "）"
          : "開啟課堂四百二十分位距比（大圖依 x 分低半與高半，各算四百二十分位距散布（組內殘差排好後 P99.762 減 P0.238，只看中間四百二十分之四百一十八），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e690.numberText + "，" + e690.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "vigintiquadringentvdc-toggle",
        hay: "vigintiquadringentvdc vigintiquadringentile range 四百二十分位距 P0.238 P99.762 中間四百二十分之四百一十八 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f483"
      });
      items.push({
        title: "清除四百二十分位距比練習成績（" + e690.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "vigintiquadringentvdc-clear",
        hay: "vigintiquadringentvdc vigintiquadringentile range 四百二十分位距 P0.238 P99.762 組內 清除 成績 練習 clear shift+ctrl+alt+f483"
      });
    }
    /* homepage-round695：課堂四百二十五分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage695QquinquevigintiquadringentvdcState) {
      var e695 = window.__homepage695QquinquevigintiquadringentvdcState();
      items.push({
        title: e695.open
          ? "關閉課堂四百二十五分位距比（目前 " + e695.numberText + "）"
          : "開啟課堂四百二十五分位距比（大圖依 x 分低半與高半，各算四百二十五分位距散布（組內殘差排好後 P99.765 減 P0.235，只看中間四百二十五分之四百二十三），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e695.numberText + "，" + e695.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "quinquevigintiquadringentvdc-toggle",
        hay: "quinquevigintiquadringentvdc quinquevigintiquadringentile range 四百二十五分位距 P0.235 P99.765 中間四百二十五分之四百二十三 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f488"
      });
      items.push({
        title: "清除四百二十五分位距比練習成績（" + e695.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "quinquevigintiquadringentvdc-clear",
        hay: "quinquevigintiquadringentvdc quinquevigintiquadringentile range 四百二十五分位距 P0.235 P99.765 組內 清除 成績 練習 clear shift+ctrl+alt+f488"
      });
    }
    /* homepage-round696：課堂四百二十六分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage696QsexvigintiquadringentvdcState) {
      var e696 = window.__homepage696QsexvigintiquadringentvdcState();
      items.push({
        title: e696.open
          ? "關閉課堂四百二十六分位距比（目前 " + e696.numberText + "）"
          : "開啟課堂四百二十六分位距比（大圖依 x 分低半與高半，各算四百二十六分位距散布（組內殘差排好後 P99.765 減 P0.235，只看中間四百二十六分之四百二十四），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e696.numberText + "，" + e696.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "sexvigintiquadringentvdc-toggle",
        hay: "sexvigintiquadringentvdc sexvigintiquadringentile range 四百二十六分位距 P0.235 P99.765 中間四百二十六分之四百二十四 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f489"
      });
      items.push({
        title: "清除四百二十六分位距比練習成績（" + e696.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "sexvigintiquadringentvdc-clear",
        hay: "sexvigintiquadringentvdc sexvigintiquadringentile range 四百二十六分位距 P0.235 P99.765 組內 清除 成績 練習 clear shift+ctrl+alt+f489"
      });
    }
    /* homepage-round710：課堂四百四十分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage710QquadragintiquadringentvdcState) {
      var e710 = window.__homepage710QquadragintiquadringentvdcState();
      items.push({
        title: e710.open
          ? "關閉課堂四百四十分位距比（目前 " + e710.numberText + "）"
          : "開啟課堂四百四十分位距比（大圖依 x 分低半與高半，各算四百四十分位距散布（組內殘差排好後 P99.773 減 P0.227，只看中間四百四十分之四百三十八），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e710.numberText + "，" + e710.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "quadragintiquadringentvdc-toggle",
        hay: "quadragintiquadringentvdc quadragintiquadringentile range 四百四十分位距 P0.227 P99.773 中間四百四十分之四百三十八 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f502"
      });
      items.push({
        title: "清除四百四十分位距比練習成績（" + e710.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "quadragintiquadringentvdc-clear",
        hay: "quadragintiquadringentvdc quadragintiquadringentile range 四百四十分位距 P0.227 P99.773 組內 清除 成績 練習 clear shift+ctrl+alt+f502"
      });
    }
    /* homepage-round709：課堂四百三十九分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage709QnovemtrigintiquadringentvdcState) {
      var e709 = window.__homepage709QnovemtrigintiquadringentvdcState();
      items.push({
        title: e709.open
          ? "關閉課堂四百三十九分位距比（目前 " + e709.numberText + "）"
          : "開啟課堂四百三十九分位距比（大圖依 x 分低半與高半，各算四百三十九分位距散布（組內殘差排好後 P99.772 減 P0.228，只看中間四百三十九分之四百三十七），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e709.numberText + "，" + e709.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "novemtrigintiquadringentvdc-toggle",
        hay: "novemtrigintiquadringentvdc novemtrigintiquadringentile range 四百三十九分位距 P0.228 P99.772 中間四百三十九分之四百三十七 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f502"
      });
      items.push({
        title: "清除四百三十九分位距比練習成績（" + e709.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "novemtrigintiquadringentvdc-clear",
        hay: "novemtrigintiquadringentvdc novemtrigintiquadringentile range 四百三十九分位距 P0.228 P99.772 組內 清除 成績 練習 clear shift+ctrl+alt+f502"
      });
    }
    /* homepage-round708：課堂四百三十八分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage708QoctotrigintiquadringentvdcState) {
      var e708 = window.__homepage708QoctotrigintiquadringentvdcState();
      items.push({
        title: e708.open
          ? "關閉課堂四百三十八分位距比（目前 " + e708.numberText + "）"
          : "開啟課堂四百三十八分位距比（大圖依 x 分低半與高半，各算四百三十八分位距散布（組內殘差排好後 P99.772 減 P0.228，只看中間四百三十八分之四百三十六），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e708.numberText + "，" + e708.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "octotrigintiquadringentvdc-toggle",
        hay: "octotrigintiquadringentvdc octotrigintiquadringentile range 四百三十八分位距 P0.228 P99.772 中間四百三十八分之四百三十六 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f501"
      });
      items.push({
        title: "清除四百三十八分位距比練習成績（" + e708.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "octotrigintiquadringentvdc-clear",
        hay: "octotrigintiquadringentvdc octotrigintiquadringentile range 四百三十八分位距 P0.228 P99.772 組內 清除 成績 練習 clear shift+ctrl+alt+f501"
      });
    }
    /* homepage-round707：課堂四百三十七分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage707QseptentrigintiquadringentvdcState) {
      var e707 = window.__homepage707QseptentrigintiquadringentvdcState();
      items.push({
        title: e707.open
          ? "關閉課堂四百三十七分位距比（目前 " + e707.numberText + "）"
          : "開啟課堂四百三十七分位距比（大圖依 x 分低半與高半，各算四百三十七分位距散布（組內殘差排好後 P99.771 減 P0.229，只看中間四百三十七分之四百三十五），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e707.numberText + "，" + e707.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "septentrigintiquadringentvdc-toggle",
        hay: "septentrigintiquadringentvdc septentrigintiquadringentile range 四百三十七分位距 P0.229 P99.771 中間四百三十七分之四百三十五 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f499"
      });
      items.push({
        title: "清除四百三十七分位距比練習成績（" + e707.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "septentrigintiquadringentvdc-clear",
        hay: "septentrigintiquadringentvdc septentrigintiquadringentile range 四百三十七分位距 P0.229 P99.771 組內 清除 成績 練習 clear shift+ctrl+alt+f499"
      });
    }
    /* homepage-round706：課堂四百三十六分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage706QsextrigintiquadringentvdcState) {
      var e706 = window.__homepage706QsextrigintiquadringentvdcState();
      items.push({
        title: e706.open
          ? "關閉課堂四百三十六分位距比（目前 " + e706.numberText + "）"
          : "開啟課堂四百三十六分位距比（大圖依 x 分低半與高半，各算四百三十六分位距散布（組內殘差排好後 P99.771 減 P0.229，只看中間四百三十六分之四百三十四），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e706.numberText + "，" + e706.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "sextrigintiquadringentvdc-toggle",
        hay: "sextrigintiquadringentvdc sextrigintiquadringentile range 四百三十六分位距 P0.229 P99.771 中間四百三十六分之四百三十四 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f499"
      });
      items.push({
        title: "清除四百三十六分位距比練習成績（" + e706.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "sextrigintiquadringentvdc-clear",
        hay: "sextrigintiquadringentvdc sextrigintiquadringentile range 四百三十六分位距 P0.229 P99.771 組內 清除 成績 練習 clear shift+ctrl+alt+f499"
      });
    }
    /* homepage-round705：課堂四百三十五分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage705QquinquetrigintiquadringentvdcState) {
      var e705 = window.__homepage705QquinquetrigintiquadringentvdcState();
      items.push({
        title: e705.open
          ? "關閉課堂四百三十五分位距比（目前 " + e705.numberText + "）"
          : "開啟課堂四百三十五分位距比（大圖依 x 分低半與高半，各算四百三十五分位距散布（組內殘差排好後 P99.770 減 P0.230，只看中間四百三十五分之四百三十三），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e705.numberText + "，" + e705.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "quinquetrigintiquadringentvdc-toggle",
        hay: "quinquetrigintiquadringentvdc quinquetrigintiquadringentile range 四百三十五分位距 P0.230 P99.770 中間四百三十五分之四百三十三 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f498"
      });
      items.push({
        title: "清除四百三十五分位距比練習成績（" + e705.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "quinquetrigintiquadringentvdc-clear",
        hay: "quinquetrigintiquadringentvdc quinquetrigintiquadringentile range 四百三十五分位距 P0.230 P99.770 組內 清除 成績 練習 clear shift+ctrl+alt+f498"
      });
    }
    /* homepage-round704：課堂四百三十四分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage704QquattuortrigintiquadringentvdcState) {
      var e704 = window.__homepage704QquattuortrigintiquadringentvdcState();
      items.push({
        title: e704.open
          ? "關閉課堂四百三十四分位距比（目前 " + e704.numberText + "）"
          : "開啟課堂四百三十四分位距比（大圖依 x 分低半與高半，各算四百三十四分位距散布（組內殘差排好後 P99.770 減 P0.230，只看中間四百三十四分之四百三十二），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e704.numberText + "，" + e704.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "quattuortrigintiquadringentvdc-toggle",
        hay: "quattuortrigintiquadringentvdc quattuortrigintiquadringentile range 四百三十四分位距 P0.230 P99.770 中間四百三十四分之四百三十二 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f497"
      });
      items.push({
        title: "清除四百三十四分位距比練習成績（" + e704.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "quattuortrigintiquadringentvdc-clear",
        hay: "quattuortrigintiquadringentvdc quattuortrigintiquadringentile range 四百三十四分位距 P0.230 P99.770 組內 清除 成績 練習 clear shift+ctrl+alt+f497"
      });
    }
    /* homepage-round703：課堂四百三十三分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage703QtritrigintiquadringentvdcState) {
      var e703 = window.__homepage703QtritrigintiquadringentvdcState();
      items.push({
        title: e703.open
          ? "關閉課堂四百三十三分位距比（目前 " + e703.numberText + "）"
          : "開啟課堂四百三十三分位距比（大圖依 x 分低半與高半，各算四百三十三分位距散布（組內殘差排好後 P99.769 減 P0.231，只看中間四百三十三分之四百三十一），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e703.numberText + "，" + e703.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "tritrigintiquadringentvdc-toggle",
        hay: "tritrigintiquadringentvdc tritrigintiquadringentile range 四百三十三分位距 P0.231 P99.769 中間四百三十三分之四百三十一 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f496"
      });
      items.push({
        title: "清除四百三十三分位距比練習成績（" + e703.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "tritrigintiquadringentvdc-clear",
        hay: "tritrigintiquadringentvdc tritrigintiquadringentile range 四百三十三分位距 P0.231 P99.769 組內 清除 成績 練習 clear shift+ctrl+alt+f496"
      });
    }
    /* homepage-round702：課堂四百三十二分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage702QduotrigintiquadringentvdcState) {
      var e702 = window.__homepage702QduotrigintiquadringentvdcState();
      items.push({
        title: e702.open
          ? "關閉課堂四百三十二分位距比（目前 " + e702.numberText + "）"
          : "開啟課堂四百三十二分位距比（大圖依 x 分低半與高半，各算四百三十二分位距散布（組內殘差排好後 P99.769 減 P0.231，只看中間四百三十二分之四百三十），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e702.numberText + "，" + e702.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "duotrigintiquadringentvdc-toggle",
        hay: "duotrigintiquadringentvdc duotrigintiquadringentile range 四百三十二分位距 P0.231 P99.769 中間四百三十二分之四百三十 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f495"
      });
      items.push({
        title: "清除四百三十二分位距比練習成績（" + e702.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "duotrigintiquadringentvdc-clear",
        hay: "duotrigintiquadringentvdc duotrigintiquadringentile range 四百三十二分位距 P0.231 P99.769 組內 清除 成績 練習 clear shift+ctrl+alt+f495"
      });
    }
    /* homepage-round701：課堂四百三十一分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage701QuntrigintiquadringentvdcState) {
      var e701 = window.__homepage701QuntrigintiquadringentvdcState();
      items.push({
        title: e701.open
          ? "關閉課堂四百三十一分位距比（目前 " + e701.numberText + "）"
          : "開啟課堂四百三十一分位距比（大圖依 x 分低半與高半，各算四百三十一分位距散布（組內殘差排好後 P99.768 減 P0.232，只看中間四百三十一分之四百二十九），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e701.numberText + "，" + e701.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "untrigintiquadringentvdc-toggle",
        hay: "untrigintiquadringentvdc untrigintiquadringentile range 四百三十一分位距 P0.232 P99.768 中間四百三十一分之四百二十九 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f494"
      });
      items.push({
        title: "清除四百三十一分位距比練習成績（" + e701.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "untrigintiquadringentvdc-clear",
        hay: "untrigintiquadringentvdc untrigintiquadringentile range 四百三十一分位距 P0.232 P99.768 組內 清除 成績 練習 clear shift+ctrl+alt+f494"
      });
    }
    /* homepage-round700：課堂四百三十分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage700QtrigintiquadringentvdcState) {
      var e700 = window.__homepage700QtrigintiquadringentvdcState();
      items.push({
        title: e700.open
          ? "關閉課堂四百三十分位距比（目前 " + e700.numberText + "）"
          : "開啟課堂四百三十分位距比（大圖依 x 分低半與高半，各算四百三十分位距散布（組內殘差排好後 P99.767 減 P0.233，只看中間四百三十分之四百二十八），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e700.numberText + "，" + e700.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "trigintiquadringentvdc-toggle",
        hay: "trigintiquadringentvdc trigintiquadringentile range 四百三十分位距 P0.233 P99.767 中間四百三十分之四百二十八 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f493"
      });
      items.push({
        title: "清除四百三十分位距比練習成績（" + e700.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "trigintiquadringentvdc-clear",
        hay: "trigintiquadringentvdc trigintiquadringentile range 四百三十分位距 P0.233 P99.767 組內 清除 成績 練習 clear shift+ctrl+alt+f493"
      });
    }
    /* homepage-round699：課堂四百二十九分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage699QundetrigintiquadringentvdcState) {
      var e699 = window.__homepage699QundetrigintiquadringentvdcState();
      items.push({
        title: e699.open
          ? "關閉課堂四百二十九分位距比（目前 " + e699.numberText + "）"
          : "開啟課堂四百二十九分位距比（大圖依 x 分低半與高半，各算四百二十九分位距散布（組內殘差排好後 P99.767 減 P0.233，只看中間四百二十九分之四百二十七），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e699.numberText + "，" + e699.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "undetrigintiquadringentvdc-toggle",
        hay: "undetrigintiquadringentvdc undetrigintiquadringentile range 四百二十九分位距 P0.233 P99.767 中間四百二十九分之四百二十七 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f492"
      });
      items.push({
        title: "清除四百二十九分位距比練習成績（" + e699.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "undetrigintiquadringentvdc-clear",
        hay: "undetrigintiquadringentvdc undetrigintiquadringentile range 四百二十九分位距 P0.233 P99.767 組內 清除 成績 練習 clear shift+ctrl+alt+f492"
      });
    }
    /* homepage-round698：課堂四百二十八分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage698QduodetrigintiquadringentvdcState) {
      var e698 = window.__homepage698QduodetrigintiquadringentvdcState();
      items.push({
        title: e698.open
          ? "關閉課堂四百二十八分位距比（目前 " + e698.numberText + "）"
          : "開啟課堂四百二十八分位距比（大圖依 x 分低半與高半，各算四百二十八分位距散布（組內殘差排好後 P99.766 減 P0.234，只看中間四百二十八分之四百二十六），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e698.numberText + "，" + e698.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "duodetrigintiquadringentvdc-toggle",
        hay: "duodetrigintiquadringentvdc duodetrigintiquadringentile range 四百二十八分位距 P0.234 P99.766 中間四百二十八分之四百二十六 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f491"
      });
      items.push({
        title: "清除四百二十八分位距比練習成績（" + e698.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "duodetrigintiquadringentvdc-clear",
        hay: "duodetrigintiquadringentvdc duodetrigintiquadringentile range 四百二十八分位距 P0.234 P99.766 組內 清除 成績 練習 clear shift+ctrl+alt+f491"
      });
    }
    /* homepage-round697：課堂四百二十七分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage697QseptemvigintiquadringentvdcState) {
      var e697 = window.__homepage697QseptemvigintiquadringentvdcState();
      items.push({
        title: e697.open
          ? "關閉課堂四百二十七分位距比（目前 " + e697.numberText + "）"
          : "開啟課堂四百二十七分位距比（大圖依 x 分低半與高半，各算四百二十七分位距散布（組內殘差排好後 P99.766 減 P0.234，只看中間四百二十七分之四百二十五），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e697.numberText + "，" + e697.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "septemvigintiquadringentvdc-toggle",
        hay: "septemvigintiquadringentvdc septemvigintiquadringentile range 四百二十七分位距 P0.234 P99.766 中間四百二十七分之四百二十五 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f490"
      });
      items.push({
        title: "清除四百二十七分位距比練習成績（" + e697.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "septemvigintiquadringentvdc-clear",
        hay: "septemvigintiquadringentvdc septemvigintiquadringentile range 四百二十七分位距 P0.234 P99.766 組內 清除 成績 練習 clear shift+ctrl+alt+f490"
      });
    }
    /* homepage-round694：課堂四百二十四分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage694QquattuorvigintiquadringentvdcState) {
      var e694 = window.__homepage694QquattuorvigintiquadringentvdcState();
      items.push({
        title: e694.open
          ? "關閉課堂四百二十四分位距比（目前 " + e694.numberText + "）"
          : "開啟課堂四百二十四分位距比（大圖依 x 分低半與高半，各算四百二十四分位距散布（組內殘差排好後 P99.764 減 P0.236，只看中間四百二十四分之四百二十二），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e694.numberText + "，" + e694.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "quattuorvigintiquadringentvdc-toggle",
        hay: "quattuorvigintiquadringentvdc quattuorvigintiquadringentile range 四百二十四分位距 P0.236 P99.764 中間四百二十四分之四百二十二 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f487"
      });
      items.push({
        title: "清除四百二十四分位距比練習成績（" + e694.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "quattuorvigintiquadringentvdc-clear",
        hay: "quattuorvigintiquadringentvdc quattuorvigintiquadringentile range 四百二十四分位距 P0.236 P99.764 組內 清除 成績 練習 clear shift+ctrl+alt+f487"
      });
    }
    /* homepage-round693：課堂四百二十三分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage693QtrevigintiquadringentvdcState) {
      var e693 = window.__homepage693QtrevigintiquadringentvdcState();
      items.push({
        title: e693.open
          ? "關閉課堂四百二十三分位距比（目前 " + e693.numberText + "）"
          : "開啟課堂四百二十三分位距比（大圖依 x 分低半與高半，各算四百二十三分位距散布（組內殘差排好後 P99.764 減 P0.236，只看中間四百二十三分之四百二十一），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e693.numberText + "，" + e693.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "trevigintiquadringentvdc-toggle",
        hay: "trevigintiquadringentvdc trevigintiquadringentile range 四百二十三分位距 P0.236 P99.764 中間四百二十三分之四百二十一 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f486"
      });
      items.push({
        title: "清除四百二十三分位距比練習成績（" + e693.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "trevigintiquadringentvdc-clear",
        hay: "trevigintiquadringentvdc trevigintiquadringentile range 四百二十三分位距 P0.236 P99.764 組內 清除 成績 練習 clear shift+ctrl+alt+f486"
      });
    }
    /* homepage-round692：課堂四百二十二分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage692QduovigintiquadringentvdcState) {
      var e692 = window.__homepage692QduovigintiquadringentvdcState();
      items.push({
        title: e692.open
          ? "關閉課堂四百二十二分位距比（目前 " + e692.numberText + "）"
          : "開啟課堂四百二十二分位距比（大圖依 x 分低半與高半，各算四百二十二分位距散布（組內殘差排好後 P99.763 減 P0.237，只看中間四百二十二分之四百二十），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e692.numberText + "，" + e692.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "duovigintiquadringentvdc-toggle",
        hay: "duovigintiquadringentvdc duovigintiquadringentile range 四百二十二分位距 P0.237 P99.763 中間四百二十二分之四百二十 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f485"
      });
      items.push({
        title: "清除四百二十二分位距比練習成績（" + e692.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "duovigintiquadringentvdc-clear",
        hay: "duovigintiquadringentvdc duovigintiquadringentile range 四百二十二分位距 P0.237 P99.763 組內 清除 成績 練習 clear shift+ctrl+alt+f485"
      });
    }
    /* homepage-round691：課堂四百二十一分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage691QunvigintiquadringentvdcState) {
      var e691 = window.__homepage691QunvigintiquadringentvdcState();
      items.push({
        title: e691.open
          ? "關閉課堂四百二十一分位距比（目前 " + e691.numberText + "）"
          : "開啟課堂四百二十一分位距比（大圖依 x 分低半與高半，各算四百二十一分位距散布（組內殘差排好後 P99.762 減 P0.238，只看中間四百二十一一分之四百一十九），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e691.numberText + "，" + e691.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "unvigintiquadringentvdc-toggle",
        hay: "unvigintiquadringentvdc unvigintiquadringentile range 四百二十一分位距 P0.238 P99.762 中間四百二十一一分之四百一十九 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f484"
      });
      items.push({
        title: "清除四百二十一分位距比練習成績（" + e691.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "unvigintiquadringentvdc-clear",
        hay: "unvigintiquadringentvdc unvigintiquadringentile range 四百二十一分位距 P0.238 P99.762 組內 清除 成績 練習 clear shift+ctrl+alt+f484"
      });
    }
    /* homepage-round658：課堂三百八十八分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage658QoctooctogintatrecentvdcState) {
      var e657 = window.__homepage658QoctooctogintatrecentvdcState();
      items.push({
        title: e657.open
          ? "關閉課堂三百八十八分位距比（目前 " + e657.numberText + "）"
          : "開啟課堂三百八十八分位距比（大圖依 x 分低半與高半，各算三百八十八分位距散布（組內殘差排好後 P99.742 減 P0.258，只看中間三百八十八分之三百八十六），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e657.numberText + "，" + e657.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "octooctogintatrecentvdc-toggle",
        hay: "octooctogintatrecentvdc octooctogintatrecentile range 三百八十八分位距 P0.258 P99.742 中間三百八十八分之三百八十六 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f451"
      });
      items.push({
        title: "清除三百八十八分位距比練習成績（" + e657.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "octooctogintatrecentvdc-clear",
        hay: "octooctogintatrecentvdc octooctogintatrecentile range 三百八十八分位距 P0.258 P99.742 組內 清除 成績 練習 clear shift+ctrl+alt+f451"
      });
    }
    /* homepage-round657：課堂三百八十七分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage657QseptemoctogintatrecentvdcState) {
      var e656 = window.__homepage657QseptemoctogintatrecentvdcState();
      items.push({
        title: e656.open
          ? "關閉課堂三百八十七分位距比（目前 " + e656.numberText + "）"
          : "開啟課堂三百八十七分位距比（大圖依 x 分低半與高半，各算三百八十七分位距散布（組內殘差排好後 P99.742 減 P0.258，只看中間三百八十七分之三百八十五），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e656.numberText + "，" + e656.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "septemoctogintatrecentvdc-toggle",
        hay: "septemoctogintatrecentvdc septemoctogintatrecentile range 三百八十七分位距 P0.258 P99.742 中間三百八十七分之三百八十五 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f450"
      });
      items.push({
        title: "清除三百八十七分位距比練習成績（" + e656.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "septemoctogintatrecentvdc-clear",
        hay: "septemoctogintatrecentvdc septemoctogintatrecentile range 三百八十七分位距 P0.258 P99.742 組內 清除 成績 練習 clear shift+ctrl+alt+f450"
      });
    }
    /* homepage-round656：課堂三百八十六分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage656QsexoctogintatrecentvdcState) {
      var e655 = window.__homepage656QsexoctogintatrecentvdcState();
      items.push({
        title: e655.open
          ? "關閉課堂三百八十六分位距比（目前 " + e655.numberText + "）"
          : "開啟課堂三百八十六分位距比（大圖依 x 分低半與高半，各算三百八十六分位距散布（組內殘差排好後 P99.741 減 P0.259，只看中間三百八十六分之三百八十四），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e655.numberText + "，" + e655.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "sexoctogintatrecentvdc-toggle",
        hay: "sexoctogintatrecentvdc sexoctogintatrecentile range 三百八十六分位距 P0.259 P99.741 中間三百八十六分之三百八十四 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f449"
      });
      items.push({
        title: "清除三百八十六分位距比練習成績（" + e655.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "sexoctogintatrecentvdc-clear",
        hay: "sexoctogintatrecentvdc sexoctogintatrecentile range 三百八十六分位距 P0.259 P99.741 組內 清除 成績 練習 clear shift+ctrl+alt+f449"
      });
    }
    /* homepage-round655：課堂三百八十五分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage655QquinqueoctogintatrecentvdcState) {
      var e654 = window.__homepage655QquinqueoctogintatrecentvdcState();
      items.push({
        title: e654.open
          ? "關閉課堂三百八十五分位距比（目前 " + e654.numberText + "）"
          : "開啟課堂三百八十五分位距比（大圖依 x 分低半與高半，各算三百八十五分位距散布（組內殘差排好後 P99.740 減 P0.260，只看中間三百八十五分之三百八十三），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e654.numberText + "，" + e654.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "quinqueoctogintatrecentvdc-toggle",
        hay: "quinqueoctogintatrecentvdc quinqueoctogintatrecentile range 三百八十五分位距 P0.260 P99.740 中間三百八十五分之三百八十三 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f448"
      });
      items.push({
        title: "清除三百八十五分位距比練習成績（" + e654.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "quinqueoctogintatrecentvdc-clear",
        hay: "quinqueoctogintatrecentvdc quinqueoctogintatrecentile range 三百八十五分位距 P0.260 P99.740 組內 清除 成績 練習 clear shift+ctrl+alt+f448"
      });
    }
    /* homepage-round654：課堂三百八十四分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage654QquattuoroctogintatrecentvdcState) {
      var e654 = window.__homepage654QquattuoroctogintatrecentvdcState();
      items.push({
        title: e654.open
          ? "關閉課堂三百八十四分位距比（目前 " + e654.numberText + "）"
          : "開啟課堂三百八十四分位距比（大圖依 x 分低半與高半，各算三百八十四分位距散布（組內殘差排好後 P99.740 減 P0.260，只看中間三百八十四分之三百八十二），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e654.numberText + "，" + e654.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "quattuoroctogintatrecentvdc-toggle",
        hay: "quattuoroctogintatrecentvdc quattuoroctogintatrecentile range 三百八十四分位距 P0.260 P99.740 中間三百八十四分之三百八十二 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f447"
      });
      items.push({
        title: "清除三百八十四分位距比練習成績（" + e654.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "quattuoroctogintatrecentvdc-clear",
        hay: "quattuoroctogintatrecentvdc quattuoroctogintatrecentile range 三百八十四分位距 P0.260 P99.740 組內 清除 成績 練習 clear shift+ctrl+alt+f447"
      });
    }
    /* homepage-round653：課堂三百八十三分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage653QtrioctogintatrecentvdcState) {
      var e653 = window.__homepage653QtrioctogintatrecentvdcState();
      items.push({
        title: e653.open
          ? "關閉課堂三百八十三分位距比（目前 " + e653.numberText + "）"
          : "開啟課堂三百八十三分位距比（大圖依 x 分低半與高半，各算三百八十三分位距散布（組內殘差排好後 P99.739 減 P0.261，只看中間三百八十三分之三百八十一），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e653.numberText + "，" + e653.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "trioctogintatrecentvdc-toggle",
        hay: "trioctogintatrecentvdc trioctogintatrecentile range 三百八十三分位距 P0.261 P99.739 中間三百八十三分之三百八十一 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f446"
      });
      items.push({
        title: "清除三百八十三分位距比練習成績（" + e653.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "trioctogintatrecentvdc-clear",
        hay: "trioctogintatrecentvdc trioctogintatrecentile range 三百八十三分位距 P0.261 P99.739 組內 清除 成績 練習 clear shift+ctrl+alt+f446"
      });
    }
    /* homepage-round652：課堂三百八十二分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage652QduooctogintatrecentvdcState) {
      var e652 = window.__homepage652QduooctogintatrecentvdcState();
      items.push({
        title: e652.open
          ? "關閉課堂三百八十二分位距比（目前 " + e652.numberText + "）"
          : "開啟課堂三百八十二分位距比（大圖依 x 分低半與高半，各算三百八十二分位距散布（組內殘差排好後 P99.738 減 P0.262，只看中間三百八十二分之三百八十），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e652.numberText + "，" + e652.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "duooctogintatrecentvdc-toggle",
        hay: "duooctogintatrecentvdc duooctogintatrecentile range 三百八十二分位距 P0.262 P99.738 中間三百八十二分之三百八十 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f445"
      });
      items.push({
        title: "清除三百八十二分位距比練習成績（" + e652.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "duooctogintatrecentvdc-clear",
        hay: "duooctogintatrecentvdc duooctogintatrecentile range 三百八十二分位距 P0.262 P99.738 組內 清除 成績 練習 clear shift+ctrl+alt+f445"
      });
    }
    /* homepage-round651：課堂三百八十一分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage651QunoctogintatrecentvdcState) {
      var e651 = window.__homepage651QunoctogintatrecentvdcState();
      items.push({
        title: e651.open
          ? "關閉課堂三百八十一分位距比（目前 " + e651.numberText + "）"
          : "開啟課堂三百八十一分位距比（大圖依 x 分低半與高半，各算三百八十一分位距散布（組內殘差排好後 P99.738 減 P0.262，只看中間三百八十一分之三百七十九），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e651.numberText + "，" + e651.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "unoctogintatrecentvdc-toggle",
        hay: "unoctogintatrecentvdc unoctogintatrecentile range 三百八十一分位距 P0.262 P99.738 中間三百八十一分之三百七十九 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f444"
      });
      items.push({
        title: "清除三百八十一分位距比練習成績（" + e651.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "unoctogintatrecentvdc-clear",
        hay: "unoctogintatrecentvdc unoctogintatrecentile range 三百八十一分位距 P0.262 P99.738 組內 清除 成績 練習 clear shift+ctrl+alt+f444"
      });
    }
    /* homepage-round650：課堂三百八十分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage650QoctogintatrecentvdcState) {
      var e650 = window.__homepage650QoctogintatrecentvdcState();
      items.push({
        title: e650.open
          ? "關閉課堂三百八十分位距比（目前 " + e650.numberText + "）"
          : "開啟課堂三百八十分位距比（大圖依 x 分低半與高半，各算三百八十分位距散布（組內殘差排好後 P99.737 減 P0.263，只看中間三百八十分之三百七十八），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e650.numberText + "，" + e650.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "octogintatrecentvdc-toggle",
        hay: "octogintatrecentvdc octogintatrecentile range 三百八十分位距 P0.263 P99.737 中間三百八十分之三百七十八 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f443"
      });
      items.push({
        title: "清除三百八十分位距比練習成績（" + e650.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "octogintatrecentvdc-clear",
        hay: "octogintatrecentvdc octogintatrecentile range 三百八十分位距 P0.263 P99.737 組內 清除 成績 練習 clear shift+ctrl+alt+f443"
      });
    }
    /* homepage-round649：課堂三百七十九分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage649QnovemseptuagintatrecentvdcState) {
      var e649 = window.__homepage649QnovemseptuagintatrecentvdcState();
      items.push({
        title: e649.open
          ? "關閉課堂三百七十九分位距比（目前 " + e649.numberText + "）"
          : "開啟課堂三百七十九分位距比（大圖依 x 分低半與高半，各算三百七十九分位距散布（組內殘差排好後 P99.736 減 P0.264，只看中間三百七十九分之三百七十七），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e649.numberText + "，" + e649.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "novemseptuagintatrecentvdc-toggle",
        hay: "novemseptuagintatrecentvdc novemseptuagintatrecentile range 三百七十九分位距 P0.264 P99.736 中間三百七十九分之三百七十七 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f442"
      });
      items.push({
        title: "清除三百七十九分位距比練習成績（" + e649.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "novemseptuagintatrecentvdc-clear",
        hay: "novemseptuagintatrecentvdc novemseptuagintatrecentile range 三百七十九分位距 P0.264 P99.736 組內 清除 成績 練習 clear shift+ctrl+alt+f442"
      });
    }
    /* homepage-round648：課堂三百七十八分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage648QoctoseptuagintatrecentvdcState) {
      var e648 = window.__homepage648QoctoseptuagintatrecentvdcState();
      items.push({
        title: e648.open
          ? "關閉課堂三百七十八分位距比（目前 " + e648.numberText + "）"
          : "開啟課堂三百七十八分位距比（大圖依 x 分低半與高半，各算三百七十八分位距散布（組內殘差排好後 P99.735 減 P0.265，只看中間三百七十八分之三百七十六），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e648.numberText + "，" + e648.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "octoseptuagintatrecentvdc-toggle",
        hay: "octoseptuagintatrecentvdc octoseptuagintatrecentile range 三百七十八分位距 P0.265 P99.735 中間三百七十八分之三百七十六 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f441"
      });
      items.push({
        title: "清除三百七十八分位距比練習成績（" + e648.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "octoseptuagintatrecentvdc-clear",
        hay: "octoseptuagintatrecentvdc octoseptuagintatrecentile range 三百七十八分位距 P0.265 P99.735 組內 清除 成績 練習 clear shift+ctrl+alt+f441"
      });
    }
    /* homepage-round647：課堂三百七十七分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage647QseptemseptuagintatrecentvdcState) {
      var e647 = window.__homepage647QseptemseptuagintatrecentvdcState();
      items.push({
        title: e647.open
          ? "關閉課堂三百七十七分位距比（目前 " + e647.numberText + "）"
          : "開啟課堂三百七十七分位距比（大圖依 x 分低半與高半，各算三百七十七分位距散布（組內殘差排好後 P99.735 減 P0.265，只看中間三百七十七分之三百七十五），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e647.numberText + "，" + e647.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "septemseptuagintatrecentvdc-toggle",
        hay: "septemseptuagintatrecentvdc septemseptuagintatrecentile range 三百七十七分位距 P0.265 P99.735 中間三百七十七分之三百七十五 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f439"
      });
      items.push({
        title: "清除三百七十七分位距比練習成績（" + e647.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "septemseptuagintatrecentvdc-clear",
        hay: "septemseptuagintatrecentvdc septemseptuagintatrecentile range 三百七十七分位距 P0.265 P99.735 組內 清除 成績 練習 clear shift+ctrl+alt+f439"
      });
    }
    /* homepage-round646：課堂三百七十六分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage646QsexseptuagintatrecentvdcState) {
      var e646 = window.__homepage646QsexseptuagintatrecentvdcState();
      items.push({
        title: e646.open
          ? "關閉課堂三百七十六分位距比（目前 " + e646.numberText + "）"
          : "開啟課堂三百七十六分位距比（大圖依 x 分低半與高半，各算三百七十六分位距散布（組內殘差排好後 P99.734 減 P0.266，只看中間三百七十六分之三百七十四），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e646.numberText + "，" + e646.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "sexseptuagintatrecentvdc-toggle",
        hay: "sexseptuagintatrecentvdc sexseptuagintatrecentile range 三百七十六分位距 P0.266 P99.734 中間三百七十六分之三百七十四 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f439"
      });
      items.push({
        title: "清除三百七十六分位距比練習成績（" + e646.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "sexseptuagintatrecentvdc-clear",
        hay: "sexseptuagintatrecentvdc sexseptuagintatrecentile range 三百七十六分位距 P0.266 P99.734 組內 清除 成績 練習 clear shift+ctrl+alt+f439"
      });
    }
    /* homepage-round645：課堂三百七十五分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage645QquinqueseptuagintatrecentvdcState) {
      var e645 = window.__homepage645QquinqueseptuagintatrecentvdcState();
      items.push({
        title: e645.open
          ? "關閉課堂三百七十五分位距比（目前 " + e645.numberText + "）"
          : "開啟課堂三百七十五分位距比（大圖依 x 分低半與高半，各算三百七十五分位距散布（組內殘差排好後 P99.733 減 P0.267，只看中間三百七十五分之三百七十三），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e645.numberText + "，" + e645.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "quinqueseptuagintatrecentvdc-toggle",
        hay: "quinqueseptuagintatrecentvdc quinqueseptuagintatrecentile range 三百七十五分位距 P0.267 P99.733 中間三百七十五分之三百七十三 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f438"
      });
      items.push({
        title: "清除三百七十五分位距比練習成績（" + e645.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "quinqueseptuagintatrecentvdc-clear",
        hay: "quinqueseptuagintatrecentvdc quinqueseptuagintatrecentile range 三百七十五分位距 P0.267 P99.733 組內 清除 成績 練習 clear shift+ctrl+alt+f438"
      });
    }
    /* homepage-round644：課堂三百七十四分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage644QquattuorseptuagintatrecentvdcState) {
      var e644 = window.__homepage644QquattuorseptuagintatrecentvdcState();
      items.push({
        title: e644.open
          ? "關閉課堂三百七十四分位距比（目前 " + e644.numberText + "）"
          : "開啟課堂三百七十四分位距比（大圖依 x 分低半與高半，各算三百七十四分位距散布（組內殘差排好後 P99.733 減 P0.267，只看中間三百七十四分之三百七十二），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e644.numberText + "，" + e644.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "quattuorseptuagintatrecentvdc-toggle",
        hay: "quattuorseptuagintatrecentvdc quattuorseptuagintatrecentile range 三百七十四分位距 P0.267 P99.733 中間三百七十四分之三百七十二 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f437"
      });
      items.push({
        title: "清除三百七十四分位距比練習成績（" + e644.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "quattuorseptuagintatrecentvdc-clear",
        hay: "quattuorseptuagintatrecentvdc quattuorseptuagintatrecentile range 三百七十四分位距 P0.267 P99.733 組內 清除 成績 練習 clear shift+ctrl+alt+f437"
      });
    }
    /* homepage-round643：課堂三百七十三分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage643QtreseptuagintatrecentvdcState) {
      var e643 = window.__homepage643QtreseptuagintatrecentvdcState();
      items.push({
        title: e643.open
          ? "關閉課堂三百七十三分位距比（目前 " + e643.numberText + "）"
          : "開啟課堂三百七十三分位距比（大圖依 x 分低半與高半，各算三百七十三分位距散布（組內殘差排好後 P99.732 減 P0.268，只看中間三百七十三分之三百七十一），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e643.numberText + "，" + e643.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "treseptuagintatrecentvdc-toggle",
        hay: "treseptuagintatrecentvdc treseptuagintatrecentile range 三百七十三分位距 P0.268 P99.732 中間三百七十三分之三百七十一 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f436"
      });
      items.push({
        title: "清除三百七十三分位距比練習成績（" + e643.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "treseptuagintatrecentvdc-clear",
        hay: "treseptuagintatrecentvdc treseptuagintatrecentile range 三百七十三分位距 P0.268 P99.732 組內 清除 成績 練習 clear shift+ctrl+alt+f436"
      });
    }
    /* homepage-round630：課堂三百六十分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage630QsexagintatrecentvdcState) {
      var e630 = window.__homepage630QsexagintatrecentvdcState();
      items.push({
        title: e630.open
          ? "關閉課堂三百六十分位距比（目前 " + e630.numberText + "）"
          : "開啟課堂三百六十分位距比（大圖依 x 分低半與高半，各算三百六十分位距散布（組內殘差排好後 P99.722 減 P0.278，只看中間三百六十分之三百五十八），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e630.numberText + "，" + e630.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "sexagintatrecentvdc-toggle",
        hay: "sexagintatrecentvdc sexagintatrecentile range 三百六十分位距 P0.278 P99.722 中間三百六十分之三百五十八 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f423"
      });
      items.push({
        title: "清除三百六十分位距比練習成績（" + e630.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "sexagintatrecentvdc-clear",
        hay: "sexagintatrecentvdc sexagintatrecentile range 三百六十分位距 P0.278 P99.722 組內 清除 成績 練習 clear shift+ctrl+alt+f423"
      });
    }
    /* homepage-round629：課堂三百五十九分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage629QnovemquinquagintatrecentvdcState) {
      var e629 = window.__homepage629QnovemquinquagintatrecentvdcState();
      items.push({
        title: e629.open
          ? "關閉課堂三百五十九分位距比（目前 " + e629.numberText + "）"
          : "開啟課堂三百五十九分位距比（大圖依 x 分低半與高半，各算三百五十九分位距散布（組內殘差排好後 P99.721 減 P0.279，只看中間三百五十九分之三百五十七），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e629.numberText + "，" + e629.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "novemquinquagintatrecentvdc-toggle",
        hay: "novemquinquagintatrecentvdc novemquinquagintatrecentile range 三百五十九分位距 P0.279 P99.721 中間三百五十九分之三百五十七 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f422"
      });
      items.push({
        title: "清除三百五十九分位距比練習成績（" + e629.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "novemquinquagintatrecentvdc-clear",
        hay: "novemquinquagintatrecentvdc novemquinquagintatrecentile range 三百五十九分位距 P0.279 P99.721 組內 清除 成績 練習 clear shift+ctrl+alt+f422"
      });
    }
    /* homepage-round628：課堂三百五十八分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage628QoctoquinquagintatrecentvdcState) {
      var e628 = window.__homepage628QoctoquinquagintatrecentvdcState();
      items.push({
        title: e628.open
          ? "關閉課堂三百五十八分位距比（目前 " + e628.numberText + "）"
          : "開啟課堂三百五十八分位距比（大圖依 x 分低半與高半，各算三百五十八分位距散布（組內殘差排好後 P99.721 減 P0.279，只看中間三百五十八分之三百五十六），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e628.numberText + "，" + e628.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "octoquinquagintatrecentvdc-toggle",
        hay: "octoquinquagintatrecentvdc octoquinquagintatrecentile range 三百五十八分位距 P0.279 P99.721 中間三百五十八分之三百五十六 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f421"
      });
      items.push({
        title: "清除三百五十八分位距比練習成績（" + e628.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "octoquinquagintatrecentvdc-clear",
        hay: "octoquinquagintatrecentvdc octoquinquagintatrecentile range 三百五十八分位距 P0.279 P99.721 組內 清除 成績 練習 clear shift+ctrl+alt+f421"
      });
    }
    /* homepage-round627：課堂三百五十七分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage627QseptemquinquagintatrecentvdcState) {
      var e627 = window.__homepage627QseptemquinquagintatrecentvdcState();
      items.push({
        title: e627.open
          ? "關閉課堂三百五十七分位距比（目前 " + e627.numberText + "）"
          : "開啟課堂三百五十七分位距比（大圖依 x 分低半與高半，各算三百五十七分位距散布（組內殘差排好後 P99.720 減 P0.280，只看中間三百五十七分之三百五十五），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e627.numberText + "，" + e627.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "septemquinquagintatrecentvdc-toggle",
        hay: "septemquinquagintatrecentvdc septemquinquagintatrecentile range 三百五十七分位距 P0.280 P99.720 中間三百五十七分之三百五十五 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f419"
      });
      items.push({
        title: "清除三百五十七分位距比練習成績（" + e627.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "septemquinquagintatrecentvdc-clear",
        hay: "septemquinquagintatrecentvdc septemquinquagintatrecentile range 三百五十七分位距 P0.280 P99.720 組內 清除 成績 練習 clear shift+ctrl+alt+f419"
      });
    }
    /* homepage-round626：課堂三百五十六分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage626QsexquinquagintatrecentvdcState) {
      var e626 = window.__homepage626QsexquinquagintatrecentvdcState();
      items.push({
        title: e626.open
          ? "關閉課堂三百五十六分位距比（目前 " + e626.numberText + "）"
          : "開啟課堂三百五十六分位距比（大圖依 x 分低半與高半，各算三百五十六分位距散布（組內殘差排好後 P99.719 減 P0.281，只看中間三百五十六分之三百五十四），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e626.numberText + "，" + e626.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "sexquinquagintatrecentvdc-toggle",
        hay: "sexquinquagintatrecentvdc sexquinquagintatrecentile range 三百五十六分位距 P0.281 P99.719 中間三百五十六分之三百五十四 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f419"
      });
      items.push({
        title: "清除三百五十六分位距比練習成績（" + e626.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "sexquinquagintatrecentvdc-clear",
        hay: "sexquinquagintatrecentvdc sexquinquagintatrecentile range 三百五十六分位距 P0.281 P99.719 組內 清除 成績 練習 clear shift+ctrl+alt+f419"
      });
    }
    /* homepage-round625：課堂三百五十五分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage625QquinquequinquagintatrecentvdcState) {
      var e625 = window.__homepage625QquinquequinquagintatrecentvdcState();
      items.push({
        title: e625.open
          ? "關閉課堂三百五十五分位距比（目前 " + e625.numberText + "）"
          : "開啟課堂三百五十五分位距比（大圖依 x 分低半與高半，各算三百五十五分位距散布（組內殘差排好後 P99.718 減 P0.282，只看中間三百五十五分之三百五十三），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e625.numberText + "，" + e625.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "quinquequinquagintatrecentvdc-toggle",
        hay: "quinquequinquagintatrecentvdc quinquequinquagintatrecentile range 三百五十五分位距 P0.282 P99.718 中間三百五十五分之三百五十三 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f418"
      });
      items.push({
        title: "清除三百五十五分位距比練習成績（" + e625.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "quinquequinquagintatrecentvdc-clear",
        hay: "quinquequinquagintatrecentvdc quinquequinquagintatrecentile range 三百五十五分位距 P0.282 P99.718 組內 清除 成績 練習 clear shift+ctrl+alt+f418"
      });
    }
    /* homepage-round624：課堂三百五十四分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage624QquattuorquinquagintatrecentvdcState) {
      var e624 = window.__homepage624QquattuorquinquagintatrecentvdcState();
      items.push({
        title: e624.open
          ? "關閉課堂三百五十四分位距比（目前 " + e624.numberText + "）"
          : "開啟課堂三百五十四分位距比（大圖依 x 分低半與高半，各算三百五十四分位距散布（組內殘差排好後 P99.718 減 P0.282，只看中間三百五十四分之三百五十二），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e624.numberText + "，" + e624.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "quattuorquinquagintatrecentvdc-toggle",
        hay: "quattuorquinquagintatrecentvdc quattuorquinquagintatrecentile range 三百五十四分位距 P0.282 P99.718 中間三百五十四分之三百五十二 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f417"
      });
      items.push({
        title: "清除三百五十四分位距比練習成績（" + e624.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "quattuorquinquagintatrecentvdc-clear",
        hay: "quattuorquinquagintatrecentvdc quattuorquinquagintatrecentile range 三百五十四分位距 P0.282 P99.718 組內 清除 成績 練習 clear shift+ctrl+alt+f417"
      });
    }
    /* homepage-round623：課堂三百五十三分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage623QtriquinquagintatrecentvdcState) {
      var e623 = window.__homepage623QtriquinquagintatrecentvdcState();
      items.push({
        title: e623.open
          ? "關閉課堂三百五十三分位距比（目前 " + e623.numberText + "）"
          : "開啟課堂三百五十三分位距比（大圖依 x 分低半與高半，各算三百五十三分位距散布（組內殘差排好後 P99.717 減 P0.283，只看中間三百五十三分之三百五十一），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e623.numberText + "，" + e623.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "triquinquagintatrecentvdc-toggle",
        hay: "triquinquagintatrecentvdc triquinquagintatrecentile range 三百五十三分位距 P0.283 P99.717 中間三百五十三分之三百五十一 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f416"
      });
      items.push({
        title: "清除三百五十三分位距比練習成績（" + e623.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "triquinquagintatrecentvdc-clear",
        hay: "triquinquagintatrecentvdc triquinquagintatrecentile range 三百五十三分位距 P0.283 P99.717 組內 清除 成績 練習 clear shift+ctrl+alt+f416"
      });
    }
    /* homepage-round622：課堂三百五十二分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage622QduoquinquagintatrecentvdcState) {
      var e622 = window.__homepage622QduoquinquagintatrecentvdcState();
      items.push({
        title: e622.open
          ? "關閉課堂三百五十二分位距比（目前 " + e622.numberText + "）"
          : "開啟課堂三百五十二分位距比（大圖依 x 分低半與高半，各算三百五十二分位距散布（組內殘差排好後 P99.716 減 P0.284，只看中間三百五十二分之三百五十），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e622.numberText + "，" + e622.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "duoquinquagintatrecentvdc-toggle",
        hay: "duoquinquagintatrecentvdc duoquinquagintatrecentile range 三百五十二分位距 P0.284 P99.716 中間三百五十二分之三百五十 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f415"
      });
      items.push({
        title: "清除三百五十二分位距比練習成績（" + e622.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "duoquinquagintatrecentvdc-clear",
        hay: "duoquinquagintatrecentvdc duoquinquagintatrecentile range 三百五十二分位距 P0.284 P99.716 組內 清除 成績 練習 clear shift+ctrl+alt+f415"
      });
    }
    /* homepage-round621：課堂三百五十一分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage621QunquinquagintatrecentvdcState) {
      var e621 = window.__homepage621QunquinquagintatrecentvdcState();
      items.push({
        title: e621.open
          ? "關閉課堂三百五十一分位距比（目前 " + e621.numberText + "）"
          : "開啟課堂三百五十一分位距比（大圖依 x 分低半與高半，各算三百五十一分位距散布（組內殘差排好後 P99.715 減 P0.285，只看中間三百五十一分之三百四十九），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e621.numberText + "，" + e621.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "unquinquagintatrecentvdc-toggle",
        hay: "unquinquagintatrecentvdc unquinquagintatrecentile range 三百五十一分位距 P0.285 P99.715 中間三百五十一分之三百四十九 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f414"
      });
      items.push({
        title: "清除三百五十一分位距比練習成績（" + e621.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "unquinquagintatrecentvdc-clear",
        hay: "unquinquagintatrecentvdc unquinquagintatrecentile range 三百五十一分位距 P0.285 P99.715 組內 清除 成績 練習 clear shift+ctrl+alt+f414"
      });
    }
    /* homepage-round620：課堂三百五十分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage620QquinquagintatrecentvdcState) {
      var e620 = window.__homepage620QquinquagintatrecentvdcState();
      items.push({
        title: e620.open
          ? "關閉課堂三百五十分位距比（目前 " + e620.numberText + "）"
          : "開啟課堂三百五十分位距比（大圖依 x 分低半與高半，各算三百五十分位距散布（組內殘差排好後 P99.714 減 P0.286，只看中間三百五十分之三百四十八），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e620.numberText + "，" + e620.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "quinquagintatrecentvdc-toggle",
        hay: "quinquagintatrecentvdc quinquagintatrecentile range 三百五十分位距 P0.286 P99.714 中間三百五十分之三百四十八 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f413"
      });
      items.push({
        title: "清除三百五十分位距比練習成績（" + e620.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "quinquagintatrecentvdc-clear",
        hay: "quinquagintatrecentvdc quinquagintatrecentile range 三百五十分位距 P0.286 P99.714 組內 清除 成績 練習 clear shift+ctrl+alt+f413"
      });
    }
    /* homepage-round619：課堂三百四十九分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage619QnovemquadragintatrecentvdcState) {
      var e619 = window.__homepage619QnovemquadragintatrecentvdcState();
      items.push({
        title: e619.open
          ? "關閉課堂三百四十九分位距比（目前 " + e619.numberText + "）"
          : "開啟課堂三百四十九分位距比（大圖依 x 分低半與高半，各算三百四十九分位距散布（組內殘差排好後 P99.713 減 P0.287，只看中間三百四十九分之三百四十七），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e619.numberText + "，" + e619.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "novemquadragintatrecentvdc-toggle",
        hay: "novemquadragintatrecentvdc novemquadragintatrecentile range 三百四十九分位距 P0.287 P99.713 中間三百四十九分之三百四十七 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f411"
      });
      items.push({
        title: "清除三百四十九分位距比練習成績（" + e619.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "novemquadragintatrecentvdc-clear",
        hay: "novemquadragintatrecentvdc novemquadragintatrecentile range 三百四十九分位距 P0.287 P99.713 組內 清除 成績 練習 clear shift+ctrl+alt+f411"
      });
    }
    /* homepage-round618：課堂三百四十八分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage618QoctoquadragintatrecentvdcState) {
      var e618 = window.__homepage618QoctoquadragintatrecentvdcState();
      items.push({
        title: e618.open
          ? "關閉課堂三百四十八分位距比（目前 " + e618.numberText + "）"
          : "開啟課堂三百四十八分位距比（大圖依 x 分低半與高半，各算三百四十八分位距散布（組內殘差排好後 P99.713 減 P0.287，只看中間三百四十八分之三百四十六），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e618.numberText + "，" + e618.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "octoquadragintatrecentvdc-toggle",
        hay: "octoquadragintatrecentvdc octoquadragintatrecentile range 三百四十八分位距 P0.287 P99.713 中間三百四十八分之三百四十六 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f411"
      });
      items.push({
        title: "清除三百四十八分位距比練習成績（" + e618.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "octoquadragintatrecentvdc-clear",
        hay: "octoquadragintatrecentvdc octoquadragintatrecentile range 三百四十八分位距 P0.287 P99.713 組內 清除 成績 練習 clear shift+ctrl+alt+f411"
      });
    }
    /* homepage-round617：課堂三百四十七分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage617QseptemquadragintatrecentvdcState) {
      var e617 = window.__homepage617QseptemquadragintatrecentvdcState();
      items.push({
        title: e617.open
          ? "關閉課堂三百四十七分位距比（目前 " + e617.numberText + "）"
          : "開啟課堂三百四十七分位距比（大圖依 x 分低半與高半，各算三百四十七分位距散布（組內殘差排好後 P99.712 減 P0.288，只看中間三百四十七分之三百四十五），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e617.numberText + "，" + e617.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "septemquadragintatrecentvdc-toggle",
        hay: "septemquadragintatrecentvdc septemquadragintatrecentile range 三百四十七分位距 P0.288 P99.712 中間三百四十七分之三百四十五 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f410"
      });
      items.push({
        title: "清除三百四十七分位距比練習成績（" + e617.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "septemquadragintatrecentvdc-clear",
        hay: "septemquadragintatrecentvdc septemquadragintatrecentile range 三百四十七分位距 P0.288 P99.712 組內 清除 成績 練習 clear shift+ctrl+alt+f410"
      });
    }
    /* homepage-round616：課堂三百四十六分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage616QsexquadragintatrecentvdcState) {
      var e616 = window.__homepage616QsexquadragintatrecentvdcState();
      items.push({
        title: e616.open
          ? "關閉課堂三百四十六分位距比（目前 " + e616.numberText + "）"
          : "開啟課堂三百四十六分位距比（大圖依 x 分低半與高半，各算三百四十六分位距散布（組內殘差排好後 P99.711 減 P0.289，只看中間三百四十六分之三百四十四），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e616.numberText + "，" + e616.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "sexquadragintatrecentvdc-toggle",
        hay: "sexquadragintatrecentvdc sexquadragintatrecentile range 三百四十六分位距 P0.289 P99.711 中間三百四十六分之三百四十四 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f409"
      });
      items.push({
        title: "清除三百四十六分位距比練習成績（" + e616.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "sexquadragintatrecentvdc-clear",
        hay: "sexquadragintatrecentvdc sexquadragintatrecentile range 三百四十六分位距 P0.289 P99.711 組內 清除 成績 練習 clear shift+ctrl+alt+f409"
      });
    }
    /* homepage-round615：課堂三百四十五分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage615QquinquequadragintatrecentvdcState) {
      var e615 = window.__homepage615QquinquequadragintatrecentvdcState();
      items.push({
        title: e615.open
          ? "關閉課堂三百四十五分位距比（目前 " + e615.numberText + "）"
          : "開啟課堂三百四十五分位距比（大圖依 x 分低半與高半，各算三百四十五分位距散布（組內殘差排好後 P99.710 減 P0.290，只看中間三百四十五分之三百四十三），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e615.numberText + "，" + e615.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "quinquequadragintatrecentvdc-toggle",
        hay: "quinquequadragintatrecentvdc quinquequadragintatrecentile range 三百四十五分位距 P0.290 P99.710 中間三百四十五分之三百四十三 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f408"
      });
      items.push({
        title: "清除三百四十五分位距比練習成績（" + e615.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "quinquequadragintatrecentvdc-clear",
        hay: "quinquequadragintatrecentvdc quinquequadragintatrecentile range 三百四十五分位距 P0.290 P99.710 組內 清除 成績 練習 clear shift+ctrl+alt+f408"
      });
    }
    /* homepage-round614：課堂三百四十四分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage614QquattuorquadragintatrecentvdcState) {
      var e614 = window.__homepage614QquattuorquadragintatrecentvdcState();
      items.push({
        title: e614.open
          ? "關閉課堂三百四十四分位距比（目前 " + e614.numberText + "）"
          : "開啟課堂三百四十四分位距比（大圖依 x 分低半與高半，各算三百四十四分位距散布（組內殘差排好後 P99.709 減 P0.291，只看中間三百四十四分之三百四十二），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e614.numberText + "，" + e614.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "quattuorquadragintatrecentvdc-toggle",
        hay: "quattuorquadragintatrecentvdc quattuorquadragintatrecentile range 三百四十四分位距 P0.291 P99.709 中間三百四十四分之三百四十二 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f407"
      });
      items.push({
        title: "清除三百四十四分位距比練習成績（" + e614.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "quattuorquadragintatrecentvdc-clear",
        hay: "quattuorquadragintatrecentvdc quattuorquadragintatrecentile range 三百四十四分位距 P0.291 P99.709 組內 清除 成績 練習 clear shift+ctrl+alt+f407"
      });
    }
    /* homepage-round613：課堂三百四十三分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage613QtriquadragintatrecentvdcState) {
      var e613 = window.__homepage613QtriquadragintatrecentvdcState();
      items.push({
        title: e613.open
          ? "關閉課堂三百四十三分位距比（目前 " + e613.numberText + "）"
          : "開啟課堂三百四十三分位距比（大圖依 x 分低半與高半，各算三百四十三分位距散布（組內殘差排好後 P99.708 減 P0.292，只看中間三百四十三分之三百四十一），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e613.numberText + "，" + e613.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "triquadragintatrecentvdc-toggle",
        hay: "triquadragintatrecentvdc triquadragintatrecentile range 三百四十三分位距 P0.292 P99.708 中間三百四十三分之三百四十一 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f406"
      });
      items.push({
        title: "清除三百四十三分位距比練習成績（" + e613.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "triquadragintatrecentvdc-clear",
        hay: "triquadragintatrecentvdc triquadragintatrecentile range 三百四十三分位距 P0.292 P99.708 組內 清除 成績 練習 clear shift+ctrl+alt+f406"
      });
    }
    /* homepage-round612：課堂三百四十二分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage612QduoquadragintatrecentvdcState) {
      var e612 = window.__homepage612QduoquadragintatrecentvdcState();
      items.push({
        title: e612.open
          ? "關閉課堂三百四十二分位距比（目前 " + e612.numberText + "）"
          : "開啟課堂三百四十二分位距比（大圖依 x 分低半與高半，各算三百四十二分位距散布（組內殘差排好後 P99.708 減 P0.292，只看中間三百四十二分之三百四十），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e612.numberText + "，" + e612.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "duoquadragintatrecentvdc-toggle",
        hay: "duoquadragintatrecentvdc duoquadragintatrecentile range 三百四十二分位距 P0.292 P99.708 中間三百四十二分之三百四十 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f405"
      });
      items.push({
        title: "清除三百四十二分位距比練習成績（" + e612.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "duoquadragintatrecentvdc-clear",
        hay: "duoquadragintatrecentvdc duoquadragintatrecentile range 三百四十二分位距 P0.292 P99.708 組內 清除 成績 練習 clear shift+ctrl+alt+f405"
      });
    }
    /* homepage-round611：課堂三百四十一分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage611QunquadragintatrecentvdcState) {
      var e611 = window.__homepage611QunquadragintatrecentvdcState();
      items.push({
        title: e611.open
          ? "關閉課堂三百四十一分位距比（目前 " + e611.numberText + "）"
          : "開啟課堂三百四十一分位距比（大圖依 x 分低半與高半，各算三百四十一分位距散布（組內殘差排好後 P99.707 減 P0.293，只看中間三百四十一分之三百三十九），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e611.numberText + "，" + e611.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "unquadragintatrecentvdc-toggle",
        hay: "unquadragintatrecentvdc unquadragintatrecentile range 三百四十一分位距 P0.293 P99.707 中間三百四十一分之三百三十九 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f404"
      });
      items.push({
        title: "清除三百四十一分位距比練習成績（" + e611.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "unquadragintatrecentvdc-clear",
        hay: "unquadragintatrecentvdc unquadragintatrecentile range 三百四十一分位距 P0.293 P99.707 組內 清除 成績 練習 clear shift+ctrl+alt+f404"
      });
    }
    /* homepage-round610：課堂三百四十分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage610QquadragintatrecentvdcState) {
      var e610 = window.__homepage610QquadragintatrecentvdcState();
      items.push({
        title: e610.open
          ? "關閉課堂三百四十分位距比（目前 " + e610.numberText + "）"
          : "開啟課堂三百四十分位距比（大圖依 x 分低半與高半，各算三百四十分位距散布（組內殘差排好後 P99.706 減 P0.294，只看中間三百四十分之三百三十八），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e610.numberText + "，" + e610.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "quadragintatrecentvdc-toggle",
        hay: "quadragintatrecentvdc quadragintatrecentile range 三百四十分位距 P0.294 P99.706 中間三百四十分之三百三十八 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f403"
      });
      items.push({
        title: "清除三百四十分位距比練習成績（" + e610.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "quadragintatrecentvdc-clear",
        hay: "quadragintatrecentvdc quadragintatrecentile range 三百四十分位距 P0.294 P99.706 組內 清除 成績 練習 clear shift+ctrl+alt+f403"
      });
    }
    /* homepage-round609：課堂三百三十九分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage609QnovemtrigintatrecentvdcState) {
      var e609 = window.__homepage609QnovemtrigintatrecentvdcState();
      items.push({
        title: e609.open
          ? "關閉課堂三百三十九分位距比（目前 " + e609.numberText + "）"
          : "開啟課堂三百三十九分位距比（大圖依 x 分低半與高半，各算三百三十九分位距散布（組內殘差排好後 P99.705 減 P0.295，只看中間三百三十九分之三百三十七），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e609.numberText + "，" + e609.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "novemtrigintatrecentvdc-toggle",
        hay: "novemtrigintatrecentvdc novemtrigintatrecentile range 三百三十九分位距 P0.295 P99.705 中間三百三十九分之三百三十七 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f402"
      });
      items.push({
        title: "清除三百三十九分位距比練習成績（" + e609.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "novemtrigintatrecentvdc-clear",
        hay: "novemtrigintatrecentvdc novemtrigintatrecentile range 三百三十九分位距 P0.295 P99.705 組內 清除 成績 練習 clear shift+ctrl+alt+f402"
      });
    }
    /* homepage-round608：課堂三百三十八分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage608QoctotrigintatrecentvdcState) {
      var e608 = window.__homepage608QoctotrigintatrecentvdcState();
      items.push({
        title: e608.open
          ? "關閉課堂三百三十八分位距比（目前 " + e608.numberText + "）"
          : "開啟課堂三百三十八分位距比（大圖依 x 分低半與高半，各算三百三十八分位距散布（組內殘差排好後 P99.704 減 P0.296，只看中間三百三十八分之三百三十六），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e608.numberText + "，" + e608.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "octotrigintatrecentvdc-toggle",
        hay: "octotrigintatrecentvdc octotrigintatrecentile range 三百三十八分位距 P0.296 P99.704 中間三百三十八分之三百三十六 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f401"
      });
      items.push({
        title: "清除三百三十八分位距比練習成績（" + e608.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "octotrigintatrecentvdc-clear",
        hay: "octotrigintatrecentvdc octotrigintatrecentile range 三百三十八分位距 P0.296 P99.704 組內 清除 成績 練習 clear shift+ctrl+alt+f401"
      });
    }
    /* homepage-round607：課堂三百三十七分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage607QseptemtrigintatrecentvdcState) {
      var e607 = window.__homepage607QseptemtrigintatrecentvdcState();
      items.push({
        title: e607.open
          ? "關閉課堂三百三十七分位距比（目前 " + e607.numberText + "）"
          : "開啟課堂三百三十七分位距比（大圖依 x 分低半與高半，各算三百三十七分位距散布（組內殘差排好後 P99.703 減 P0.297，只看中間三百三十七分之三百三十五），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e607.numberText + "，" + e607.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "septemtrigintatrecentvdc-toggle",
        hay: "septemtrigintatrecentvdc septemtrigintatrecentile range 三百三十七分位距 P0.297 P99.703 中間三百三十七分之三百三十五 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f400"
      });
      items.push({
        title: "清除三百三十七分位距比練習成績（" + e607.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "septemtrigintatrecentvdc-clear",
        hay: "septemtrigintatrecentvdc septemtrigintatrecentile range 三百三十七分位距 P0.297 P99.703 組內 清除 成績 練習 clear shift+ctrl+alt+f400"
      });
    }
    /* homepage-round606：課堂三百三十六分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage606QsextrigintatrecentvdcState) {
      var e606 = window.__homepage606QsextrigintatrecentvdcState();
      items.push({
        title: e606.open
          ? "關閉課堂三百三十六分位距比（目前 " + e606.numberText + "）"
          : "開啟課堂三百三十六分位距比（大圖依 x 分低半與高半，各算三百三十六分位距散布（組內殘差排好後 P99.702 減 P0.298，只看中間三百三十六分之三百三十四），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e606.numberText + "，" + e606.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "sextrigintatrecentvdc-toggle",
        hay: "sextrigintatrecentvdc sextrigintatrecentile range 三百三十六分位距 P0.298 P99.702 中間三百三十六分之三百三十四 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f398"
      });
      items.push({
        title: "清除三百三十六分位距比練習成績（" + e606.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "sextrigintatrecentvdc-clear",
        hay: "sextrigintatrecentvdc sextrigintatrecentile range 三百三十六分位距 P0.298 P99.702 組內 清除 成績 練習 clear shift+ctrl+alt+f398"
      });
    }
    /* homepage-round605：課堂三百三十五分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage605QquinquetrigintatrecentvdcState) {
      var e605 = window.__homepage605QquinquetrigintatrecentvdcState();
      items.push({
        title: e605.open
          ? "關閉課堂三百三十五分位距比（目前 " + e605.numberText + "）"
          : "開啟課堂三百三十五分位距比（大圖依 x 分低半與高半，各算三百三十五分位距散布（組內殘差排好後 P99.701 減 P0.299，只看中間三百三十五分之三百三十三），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e605.numberText + "，" + e605.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "quinquetrigintatrecentvdc-toggle",
        hay: "quinquetrigintatrecentvdc quinquetrigintatrecentile range 三百三十五分位距 P0.299 P99.701 中間三百三十五分之三百三十三 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f398"
      });
      items.push({
        title: "清除三百三十五分位距比練習成績（" + e605.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "quinquetrigintatrecentvdc-clear",
        hay: "quinquetrigintatrecentvdc quinquetrigintatrecentile range 三百三十五分位距 P0.299 P99.701 組內 清除 成績 練習 clear shift+ctrl+alt+f398"
      });
    }
    /* homepage-round604：課堂三百三十四分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage604QquattuortrigintatrecentvdcState) {
      var e604 = window.__homepage604QquattuortrigintatrecentvdcState();
      items.push({
        title: e604.open
          ? "關閉課堂三百三十四分位距比（目前 " + e604.numberText + "）"
          : "開啟課堂三百三十四分位距比（大圖依 x 分低半與高半，各算三百三十四分位距散布（組內殘差排好後 P99.701 減 P0.299，只看中間三百三十四分之三百三十二），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e604.numberText + "，" + e604.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "quattuortrigintatrecentvdc-toggle",
        hay: "quattuortrigintatrecentvdc quattuortrigintatrecentile range 三百三十四分位距 P0.299 P99.701 中間三百三十四分之三百三十二 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f397"
      });
      items.push({
        title: "清除三百三十四分位距比練習成績（" + e604.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "quattuortrigintatrecentvdc-clear",
        hay: "quattuortrigintatrecentvdc quattuortrigintatrecentile range 三百三十四分位距 P0.299 P99.701 組內 清除 成績 練習 clear shift+ctrl+alt+f397"
      });
    }
    /* homepage-round603：課堂三百三十三分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage603QtretrigintatrecentvdcState) {
      var e603 = window.__homepage603QtretrigintatrecentvdcState();
      items.push({
        title: e603.open
          ? "關閉課堂三百三十三分位距比（目前 " + e603.numberText + "）"
          : "開啟課堂三百三十三分位距比（大圖依 x 分低半與高半，各算三百三十三分位距散布（組內殘差排好後 P99.700 減 P0.300，只看中間三百三十三分之三百三十一），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e603.numberText + "，" + e603.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "tretrigintatrecentvdc-toggle",
        hay: "tretrigintatrecentvdc tretrigintatrecentile range 三百三十三分位距 P0.300 P99.700 中間三百三十三分之三百三十一 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f396"
      });
      items.push({
        title: "清除三百三十三分位距比練習成績（" + e603.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "tretrigintatrecentvdc-clear",
        hay: "tretrigintatrecentvdc tretrigintatrecentile range 三百三十三分位距 P0.300 P99.700 組內 清除 成績 練習 clear shift+ctrl+alt+f396"
      });
    }
    /* homepage-round602：課堂三百三十二分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage602QduotrigintatrecentvdcState) {
      var e602 = window.__homepage602QduotrigintatrecentvdcState();
      items.push({
        title: e602.open
          ? "關閉課堂三百三十二分位距比（目前 " + e602.numberText + "）"
          : "開啟課堂三百三十二分位距比（大圖依 x 分低半與高半，各算三百三十二分位距散布（組內殘差排好後 P99.699 減 P0.301，只看中間三百三十二分之三百三十），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e602.numberText + "，" + e602.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "duotrigintatrecentvdc-toggle",
        hay: "duotrigintatrecentvdc duotrigintatrecentile range 三百三十二分位距 P0.301 P99.699 中間三百三十二分之三百三十 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f395"
      });
      items.push({
        title: "清除三百三十二分位距比練習成績（" + e602.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "duotrigintatrecentvdc-clear",
        hay: "duotrigintatrecentvdc duotrigintatrecentile range 三百三十二分位距 P0.301 P99.699 組內 清除 成績 練習 clear shift+ctrl+alt+f395"
      });
    }
    /* homepage-round601：課堂三百三十一分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage601QuntrigintatrecentvdcState) {
      var e601 = window.__homepage601QuntrigintatrecentvdcState();
      items.push({
        title: e601.open
          ? "關閉課堂三百三十一分位距比（目前 " + e601.numberText + "）"
          : "開啟課堂三百三十一分位距比（大圖依 x 分低半與高半，各算三百三十一分位距散布（組內殘差排好後 P99.698 減 P0.302，只看中間三百三十一分之三百二十九），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e601.numberText + "，" + e601.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "untrigintatrecentvdc-toggle",
        hay: "untrigintatrecentvdc untrigintatrecentile range 三百三十一分位距 P0.302 P99.698 中間三百三十一分之三百二十九 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f394"
      });
      items.push({
        title: "清除三百三十一分位距比練習成績（" + e601.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "untrigintatrecentvdc-clear",
        hay: "untrigintatrecentvdc untrigintatrecentile range 三百三十一分位距 P0.302 P99.698 組內 清除 成績 練習 clear shift+ctrl+alt+f394"
      });
    }
    /* homepage-round600：課堂三百三十分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage600QtrigintatrecentvdcState) {
      var e600 = window.__homepage600QtrigintatrecentvdcState();
      items.push({
        title: e600.open
          ? "關閉課堂三百三十分位距比（目前 " + e600.numberText + "）"
          : "開啟課堂三百三十分位距比（大圖依 x 分低半與高半，各算三百三十分位距散布（組內殘差排好後 P99.697 減 P0.303，只看中間三百三十分之三百二十八），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e600.numberText + "，" + e600.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "trigintatrecentvdc-toggle",
        hay: "trigintatrecentvdc trigintatrecentile range 三百三十分位距 P0.303 P99.697 中間三百三十分之三百二十八 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f393"
      });
      items.push({
        title: "清除三百三十分位距比練習成績（" + e600.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "trigintatrecentvdc-clear",
        hay: "trigintatrecentvdc trigintatrecentile range 三百三十分位距 P0.303 P99.697 組內 清除 成績 練習 clear shift+ctrl+alt+f393"
      });
    }
    /* homepage-round408：課堂一百三十八分位距比也搜得到（動作由第 407 輪 script 提供） */
    /* homepage-round423：課堂一百五十三分位距比也搜得到（動作由第 422 輪 script 提供） */
    /* homepage-round583：課堂三百一十三分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage583QtredecimtrecentvdcState) {
      var e583 = window.__homepage583QtredecimtrecentvdcState();
      items.push({
        title: e583.open
          ? "關閉課堂三百一十三分位距比（目前 " + e583.numberText + "）"
          : "開啟課堂三百一十三分位距比（大圖依 x 分低半與高半，各算三百一十三分位距散布（組內殘差排好後 P99.681 減 P0.319，只看中間三百一十三分之三百一十一），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e583.numberText + "，" + e583.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "tredecimtrecentvdc-toggle",
        hay: "tredecimtrecentvdc tredecimtrecentile range 三百一十三分位距 P0.319 P99.681 中間三百一十三分之三百一十一 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f376"
      });
      items.push({
        title: "清除三百一十三分位距比練習成績（" + e583.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "tredecimtrecentvdc-clear",
        hay: "tredecimtrecentvdc tredecimtrecentile range 三百一十三分位距 P0.319 P99.681 組內 清除 成績 練習 clear shift+ctrl+alt+f376"
      });
    }
    /* homepage-round408：課堂一百三十八分位距比也搜得到（動作由第 407 輪 script 提供） */
    /* homepage-round423：課堂一百五十三分位距比也搜得到（動作由第 422 輪 script 提供） */
    /* homepage-round584：課堂三百一十四分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage584QquattuordecimtrecentvdcState) {
      var e584 = window.__homepage584QquattuordecimtrecentvdcState();
      items.push({
        title: e584.open
          ? "關閉課堂三百一十四分位距比（目前 " + e584.numberText + "）"
          : "開啟課堂三百一十四分位距比（大圖依 x 分低半與高半，各算三百一十四分位距散布（組內殘差排好後 P99.682 減 P0.318，只看中間三百一十四分之三百一十二），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e584.numberText + "，" + e584.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "quattuordecimtrecentvdc-toggle",
        hay: "quattuordecimtrecentvdc quattuordecimtrecentile range 三百一十四分位距 P0.318 P99.682 中間三百一十四分之三百一十二 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f377"
      });
      items.push({
        title: "清除三百一十四分位距比練習成績（" + e584.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "quattuordecimtrecentvdc-clear",
        hay: "quattuordecimtrecentvdc quattuordecimtrecentile range 三百一十四分位距 P0.318 P99.682 組內 清除 成績 練習 clear shift+ctrl+alt+f377"
      });
    }
    /* homepage-round408：課堂一百三十八分位距比也搜得到（動作由第 407 輪 script 提供） */
    /* homepage-round423：課堂一百五十三分位距比也搜得到（動作由第 422 輪 script 提供） */
    /* homepage-round585：課堂三百一十五分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage585QquindecimtrecentvdcState) {
      var e585 = window.__homepage585QquindecimtrecentvdcState();
      items.push({
        title: e585.open
          ? "關閉課堂三百一十五分位距比（目前 " + e585.numberText + "）"
          : "開啟課堂三百一十五分位距比（大圖依 x 分低半與高半，各算三百一十五分位距散布（組內殘差排好後 P99.683 減 P0.317，只看中間三百一十五分之三百一十三），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e585.numberText + "，" + e585.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "quindecimtrecentvdc-toggle",
        hay: "quindecimtrecentvdc quindecimtrecentile range 三百一十五分位距 P0.317 P99.683 中間三百一十五分之三百一十三 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f378"
      });
      items.push({
        title: "清除三百一十五分位距比練習成績（" + e585.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "quindecimtrecentvdc-clear",
        hay: "quindecimtrecentvdc quindecimtrecentile range 三百一十五分位距 P0.317 P99.683 組內 清除 成績 練習 clear shift+ctrl+alt+f378"
      });
    }
    /* homepage-round408：課堂一百三十八分位距比也搜得到（動作由第 407 輪 script 提供） */
    /* homepage-round423：課堂一百五十三分位距比也搜得到（動作由第 422 輪 script 提供） */
    /* homepage-round586：課堂三百一十六分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage586QsedecimtrecentvdcState) {
      var e586 = window.__homepage586QsedecimtrecentvdcState();
      items.push({
        title: e586.open
          ? "關閉課堂三百一十六分位距比（目前 " + e586.numberText + "）"
          : "開啟課堂三百一十六分位距比（大圖依 x 分低半與高半，各算三百一十六分位距散布（組內殘差排好後 P99.684 減 P0.316，只看中間三百一十六分之三百一十四），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e586.numberText + "，" + e586.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "sedecimtrecentvdc-toggle",
        hay: "sedecimtrecentvdc sedecimtrecentile range 三百一十六分位距 P0.316 P99.684 中間三百一十六分之三百一十四 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f379"
      });
      items.push({
        title: "清除三百一十六分位距比練習成績（" + e586.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "sedecimtrecentvdc-clear",
        hay: "sedecimtrecentvdc sedecimtrecentile range 三百一十六分位距 P0.316 P99.684 組內 清除 成績 練習 clear shift+ctrl+alt+f379"
      });
    }
    /* homepage-round587：課堂三百一十七分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage587QseptendecimtrecentvdcState) {
      var e587 = window.__homepage587QseptendecimtrecentvdcState();
      items.push({
        title: e587.open
          ? "關閉課堂三百一十七分位距比（目前 " + e587.numberText + "）"
          : "開啟課堂三百一十七分位距比（大圖依 x 分低半與高半，各算三百一十七分位距散布（組內殘差排好後 P99.685 減 P0.315，只看中間三百一十七分之三百一十五），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e587.numberText + "，" + e587.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "septendecimtrecentvdc-toggle",
        hay: "septendecimtrecentvdc septendecimtrecentile range 三百一十七分位距 P0.315 P99.685 中間三百一十七分之三百一十五 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f380"
      });
      items.push({
        title: "清除三百一十七分位距比練習成績（" + e587.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "septendecimtrecentvdc-clear",
        hay: "septendecimtrecentvdc septendecimtrecentile range 三百一十七分位距 P0.315 P99.685 組內 清除 成績 練習 clear shift+ctrl+alt+f380"
      });
    }
    /* homepage-round588：課堂三百一十八分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage588QoctodecimtrecentvdcState) {
      var e588 = window.__homepage588QoctodecimtrecentvdcState();
      items.push({
        title: e588.open
          ? "關閉課堂三百一十八分位距比（目前 " + e588.numberText + "）"
          : "開啟課堂三百一十八分位距比（大圖依 x 分低半與高半，各算三百一十八分位距散布（組內殘差排好後 P99.686 減 P0.314，只看中間三百一十八分之三百一十六），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e588.numberText + "，" + e588.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "octodecimtrecentvdc-toggle",
        hay: "octodecimtrecentvdc octodecimtrecentile range 三百一十八分位距 P0.314 P99.686 中間三百一十八分之三百一十六 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f380"
      });
      items.push({
        title: "清除三百一十八分位距比練習成績（" + e588.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "octodecimtrecentvdc-clear",
        hay: "octodecimtrecentvdc octodecimtrecentile range 三百一十八分位距 P0.314 P99.686 組內 清除 成績 練習 clear shift+ctrl+alt+f380"
      });
    }
    /* homepage-round589：課堂三百一十九分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage589QnovemdecimtrecentvdcState) {
      var e589 = window.__homepage589QnovemdecimtrecentvdcState();
      items.push({
        title: e589.open
          ? "關閉課堂三百一十九分位距比（目前 " + e589.numberText + "）"
          : "開啟課堂三百一十九分位距比（大圖依 x 分低半與高半，各算三百一十九分位距散布（組內殘差排好後 P99.687 減 P0.313，只看中間三百一十九分之三百一十七），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e589.numberText + "，" + e589.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "novemdecimtrecentvdc-toggle",
        hay: "novemdecimtrecentvdc novemdecimtrecentile range 三百一十九分位距 P0.313 P99.687 中間三百一十九分之三百一十七 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f382"
      });
      items.push({
        title: "清除三百一十九分位距比練習成績（" + e589.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "novemdecimtrecentvdc-clear",
        hay: "novemdecimtrecentvdc novemdecimtrecentile range 三百一十九分位距 P0.313 P99.687 組內 清除 成績 練習 clear shift+ctrl+alt+f382"
      });
    }
    /* homepage-round590：課堂三百二十分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage590QvigintitrecentvdcState) {
      var e590 = window.__homepage590QvigintitrecentvdcState();
      items.push({
        title: e590.open
          ? "關閉課堂三百二十分位距比（目前 " + e590.numberText + "）"
          : "開啟課堂三百二十分位距比（大圖依 x 分低半與高半，各算三百二十分位距散布（組內殘差排好後 P99.688 減 P0.313，只看中間三百二十分之三百一十八），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e590.numberText + "，" + e590.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "vigintitrecentvdc-toggle",
        hay: "vigintitrecentvdc vigintitrecentile range 三百二十分位距 P0.313 P99.688 中間三百二十分之三百一十八 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f383"
      });
      items.push({
        title: "清除三百二十分位距比練習成績（" + e590.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "vigintitrecentvdc-clear",
        hay: "vigintitrecentvdc vigintitrecentile range 三百二十分位距 P0.313 P99.688 組內 清除 成績 練習 clear shift+ctrl+alt+f383"
      });
    }
    /* homepage-round408：課堂一百三十八分位距比也搜得到（動作由第 407 輪 script 提供） */
    /* homepage-round423：課堂一百五十三分位距比也搜得到（動作由第 422 輪 script 提供） */
    /* homepage-round408：課堂一百三十八分位距比也搜得到（動作由第 407 輪 script 提供） */
    /* homepage-round423：課堂一百五十三分位距比也搜得到（動作由第 422 輪 script 提供） */
    /* homepage-round533：課堂二百六十三分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage533QtrisexagintaducentvdcState) {
      var e533 = window.__homepage533QtrisexagintaducentvdcState();
      items.push({
        title: e533.open
          ? "關閉課堂二百六十三分位距比（目前 " + e533.numberText + "）"
          : "開啟課堂二百六十三分位距比（大圖依 x 分低半與高半，各算二百六十三分位距散布（組內殘差排好後 P99.620 減 P0.380，只看中間二百六十三分之二百六十一），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e533.numberText + "，" + e533.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "trisexagintaducentvdc-toggle",
        hay: "trisexagintaducentvdc trisexagintaducentile range 二百六十三分位距 P0.380 P99.620 中間二百六十三分之二百六十一 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f326"
      });
      items.push({
        title: "清除二百六十三分位距比練習成績（" + e533.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "trisexagintaducentvdc-clear",
        hay: "trisexagintaducentvdc trisexagintaducentile range 二百六十三分位距 P0.380 P99.620 組內 清除 成績 練習 clear shift+ctrl+alt+f326"
      });
    }
    /* homepage-round408：課堂一百三十八分位距比也搜得到（動作由第 407 輪 script 提供） */
    /* homepage-round423：課堂一百五十三分位距比也搜得到（動作由第 422 輪 script 提供） */
    /* homepage-round535：課堂二百六十五分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage535QquinquesexagintaducentvdcState) {
      var e535 = window.__homepage535QquinquesexagintaducentvdcState();
      items.push({
        title: e535.open
          ? "關閉課堂二百六十五分位距比（目前 " + e535.numberText + "）"
          : "開啟課堂二百六十五分位距比（大圖依 x 分低半與高半，各算二百六十五分位距散布（組內殘差排好後 P99.623 減 P0.377，只看中間二百六十五分之二百六十三），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e535.numberText + "，" + e535.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "quinquesexagintaducentvdc-toggle",
        hay: "quinquesexagintaducentvdc quinquesexagintaducentile range 二百六十五分位距 P0.377 P99.623 中間二百六十五分之二百六十三 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f328"
      });
      items.push({
        title: "清除二百六十五分位距比練習成績（" + e535.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "quinquesexagintaducentvdc-clear",
        hay: "quinquesexagintaducentvdc quinquesexagintaducentile range 二百六十五分位距 P0.377 P99.623 組內 清除 成績 練習 clear shift+ctrl+alt+f328"
      });
    }
    /* homepage-round408：課堂一百三十八分位距比也搜得到（動作由第 407 輪 script 提供） */
    /* homepage-round423：課堂一百五十三分位距比也搜得到（動作由第 422 輪 script 提供） */
    /* homepage-round536：課堂二百六十六分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage536QsexsexagintaducentvdcState) {
      var e536 = window.__homepage536QsexsexagintaducentvdcState();
      items.push({
        title: e536.open
          ? "關閉課堂二百六十六分位距比（目前 " + e536.numberText + "）"
          : "開啟課堂二百六十六分位距比（大圖依 x 分低半與高半，各算二百六十六分位距散布（組內殘差排好後 P99.624 減 P0.376，只看中間二百六十六分之二百六十四），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e536.numberText + "，" + e536.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "sexsexagintaducentvdc-toggle",
        hay: "sexsexagintaducentvdc sexsexagintaducentile range 二百六十六分位距 P0.376 P99.624 中間二百六十六分之二百六十四 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f329"
      });
      items.push({
        title: "清除二百六十六分位距比練習成績（" + e536.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "sexsexagintaducentvdc-clear",
        hay: "sexsexagintaducentvdc sexsexagintaducentile range 二百六十六分位距 P0.376 P99.624 組內 清除 成績 練習 clear shift+ctrl+alt+f329"
      });
    }
    /* homepage-round537：課堂二百六十七分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage537QseptemsexagintaducentvdcState) {
      var e537 = window.__homepage537QseptemsexagintaducentvdcState();
      items.push({
        title: e537.open
          ? "關閉課堂二百六十七分位距比（目前 " + e537.numberText + "）"
          : "開啟課堂二百六十七分位距比（大圖依 x 分低半與高半，各算二百六十七分位距散布（組內殘差排好後 P99.625 減 P0.375，只看中間二百六十七分之二百六十五），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e537.numberText + "，" + e537.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "septemsexagintaducentvdc-toggle",
        hay: "septemsexagintaducentvdc septemsexagintaducentile range 二百六十七分位距 P0.375 P99.625 中間二百六十七分之二百六十五 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f329"
      });
      items.push({
        title: "清除二百六十七分位距比練習成績（" + e537.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "septemsexagintaducentvdc-clear",
        hay: "septemsexagintaducentvdc septemsexagintaducentile range 二百六十七分位距 P0.375 P99.625 組內 清除 成績 練習 clear shift+ctrl+alt+f329"
      });
    }
    /* homepage-round538：課堂二百六十八分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage538QoctosexagintaducentvdcState) {
      var e538 = window.__homepage538QoctosexagintaducentvdcState();
      items.push({
        title: e538.open
          ? "關閉課堂二百六十八分位距比（目前 " + e538.numberText + "）"
          : "開啟課堂二百六十八分位距比（大圖依 x 分低半與高半，各算二百六十八分位距散布（組內殘差排好後 P99.627 減 P0.373，只看中間二百六十八分之二百六十六），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e538.numberText + "，" + e538.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "octosexagintaducentvdc-toggle",
        hay: "octosexagintaducentvdc octosexagintaducentile range 二百六十八分位距 P0.373 P99.627 中間二百六十八分之二百六十六 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f331"
      });
      items.push({
        title: "清除二百六十八分位距比練習成績（" + e538.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "octosexagintaducentvdc-clear",
        hay: "octosexagintaducentvdc octosexagintaducentile range 二百六十八分位距 P0.373 P99.627 組內 清除 成績 練習 clear shift+ctrl+alt+f331"
      });
    }
    /* homepage-round408：課堂一百三十八分位距比也搜得到（動作由第 407 輪 script 提供） */
    /* homepage-round423：課堂一百五十三分位距比也搜得到（動作由第 422 輪 script 提供） */
    /* homepage-round408：課堂一百三十八分位距比也搜得到（動作由第 407 輪 script 提供） */
    /* homepage-round423：課堂一百五十三分位距比也搜得到（動作由第 422 輪 script 提供） */
    /* homepage-round534：課堂二百六十四分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage534QquattuorsexagintaducentvdcState) {
      var e534 = window.__homepage534QquattuorsexagintaducentvdcState();
      items.push({
        title: e534.open
          ? "關閉課堂二百六十四分位距比（目前 " + e534.numberText + "）"
          : "開啟課堂二百六十四分位距比（大圖依 x 分低半與高半，各算二百六十四分位距散布（組內殘差排好後 P99.621 減 P0.379，只看中間二百六十四分之二百六十二），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e534.numberText + "，" + e534.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "quattuorsexagintaducentvdc-toggle",
        hay: "quattuorsexagintaducentvdc quattuorsexagintaducentile range 二百六十四分位距 P0.379 P99.621 中間二百六十四分之二百六十二 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f327"
      });
      items.push({
        title: "清除二百六十四分位距比練習成績（" + e534.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "quattuorsexagintaducentvdc-clear",
        hay: "quattuorsexagintaducentvdc quattuorsexagintaducentile range 二百六十四分位距 P0.379 P99.621 組內 清除 成績 練習 clear shift+ctrl+alt+f327"
      });
    }
    /* homepage-round408：課堂一百三十八分位距比也搜得到（動作由第 407 輪 script 提供） */
    /* homepage-round423：課堂一百五十三分位距比也搜得到（動作由第 422 輪 script 提供） */
    if (window.__homepage423QtriquinquaginticentvdcState) {
      var e423 = window.__homepage423QtriquinquaginticentvdcState();
      items.push({
        title: e423.open
          ? "關閉課堂一百五十三分位距比（目前 " + e423.numberText + "）"
          : "開啟課堂一百五十三分位距比（大圖依 x 分低半與高半，各算一百五十三分位距散布（組內殘差排好後 P99.35 減 P0.65，只看中間一百五十三分之一百五十二），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e423.numberText + "，" + e423.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "triquinquaginticentvdc-toggle",
        hay: "triquinquaginticentvdc triquinquaginticentile range 一百五十三分位距 P0.65 P99.35 中間一百五十三分之一百五十二 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f216"
      });
      items.push({
        title: "清除一百五十三分位距比練習成績（" + e423.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "triquinquaginticentvdc-clear",
        hay: "triquinquaginticentvdc triquinquaginticentile range 一百五十三分位距 P0.65 P99.35 組內 清除 成績 練習 clear shift+ctrl+alt+f216"
      });
    }
    /* homepage-round424：課堂一百五十四分位距比也搜得到（動作由第 423 輪 script 提供） */
    if (window.__homepage424QquadriquinquaginticentvdcState) {
      var e424 = window.__homepage424QquadriquinquaginticentvdcState();
      items.push({
        title: e424.open
          ? "關閉課堂一百五十四分位距比（目前 " + e424.numberText + "）"
          : "開啟課堂一百五十四分位距比（大圖依 x 分低半與高半，各算一百五十四分位距散布（組內殘差排好後 P99.35 減 P0.65，只看中間一百五十四分之一百五十一三），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e424.numberText + "，" + e424.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "quadriquinquaginticentvdc-toggle",
        hay: "quadriquinquaginticentvdc quadriquinquaginticentile range 一百五十四分位距 P0.65 P99.35 中間一百五十四分之一百五十一三 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f217"
      });
      items.push({
        title: "清除一百五十四分位距比練習成績（" + e424.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "quadriquinquaginticentvdc-clear",
        hay: "quadriquinquaginticentvdc quadriquinquaginticentile range 一百五十四分位距 P0.65 P99.35 組內 清除 成績 練習 clear shift+ctrl+alt+f217"
      });
    }
    /* homepage-round425：課堂一百五十五分位距比也搜得到（動作由第 424 輪 script 提供） */
    if (window.__homepage425QquinquiquinquaginticentvdcState) {
      var e425 = window.__homepage425QquinquiquinquaginticentvdcState();
      items.push({
        title: e425.open
          ? "關閉課堂一百五十五分位距比（目前 " + e425.numberText + "）"
          : "開啟課堂一百五十五分位距比（大圖依 x 分低半與高半，各算一百五十五分位距散布（組內殘差排好後 P99.35 減 P0.65，只看中間一百五十五分之一百五十三），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e425.numberText + "，" + e425.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "quinquiquinquaginticentvdc-toggle",
        hay: "quinquiquinquaginticentvdc quinquiquinquaginticentile range 一百五十五分位距 P0.65 P99.35 中間一百五十五分之一百五十三 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f218"
      });
      items.push({
        title: "清除一百五十五分位距比練習成績（" + e425.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "quinquiquinquaginticentvdc-clear",
        hay: "quinquiquinquaginticentvdc quinquiquinquaginticentile range 一百五十五分位距 P0.65 P99.35 組內 清除 成績 練習 clear shift+ctrl+alt+f218"
      });
    }
    /* homepage-round426：課堂一百五十六分位距比也搜得到（動作由第 425 輪 script 提供） */
    if (window.__homepage426QsexquinquaginticentvdcState) {
      var e426 = window.__homepage426QsexquinquaginticentvdcState();
      items.push({
        title: e426.open
          ? "關閉課堂一百五十六分位距比（目前 " + e426.numberText + "）"
          : "開啟課堂一百五十六分位距比（大圖依 x 分低半與高半，各算一百五十六分位距散布（組內殘差排好後 P99.36 減 P0.64，只看中間一百五十六分之一百五十四），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e426.numberText + "，" + e426.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "sexquinquaginticentvdc-toggle",
        hay: "sexquinquaginticentvdc sexquinquaginticentile range 一百五十六分位距 P0.64 P99.36 中間一百五十六分之一百五十四 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f219"
      });
      items.push({
        title: "清除一百五十六分位距比練習成績（" + e426.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "sexquinquaginticentvdc-clear",
        hay: "sexquinquaginticentvdc sexquinquaginticentile range 一百五十六分位距 P0.64 P99.36 組內 清除 成績 練習 clear shift+ctrl+alt+f219"
      });
    }
    /* homepage-round427：課堂一百五十七分位距比也搜得到（動作由第 426 輪 script 提供） */
    if (window.__homepage427QseptemquinquaginticentvdcState) {
      var e427 = window.__homepage427QseptemquinquaginticentvdcState();
      items.push({
        title: e427.open
          ? "關閉課堂一百五十七分位距比（目前 " + e427.numberText + "）"
          : "開啟課堂一百五十七分位距比（大圖依 x 分低半與高半，各算一百五十七分位距散布（組內殘差排好後 P99.36 減 P0.64，只看中間一百五十七分之一百五十五），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e427.numberText + "，" + e427.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "septemquinquaginticentvdc-toggle",
        hay: "septemquinquaginticentvdc septemquinquaginticentile range 一百五十七分位距 P0.64 P99.36 中間一百五十七分之一百五十五 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f220"
      });
      items.push({
        title: "清除一百五十七分位距比練習成績（" + e427.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "septemquinquaginticentvdc-clear",
        hay: "septemquinquaginticentvdc septemquinquaginticentile range 一百五十七分位距 P0.64 P99.36 組內 清除 成績 練習 clear shift+ctrl+alt+f220"
      });
    }
    /* homepage-round428：課堂一百五十八分位距比也搜得到（動作由第 427 輪 script 提供） */
    if (window.__homepage428QoctoquinquaginticentvdcState) {
      var e428 = window.__homepage428QoctoquinquaginticentvdcState();
      items.push({
        title: e428.open
          ? "關閉課堂一百五十八分位距比（目前 " + e428.numberText + "）"
          : "開啟課堂一百五十八分位距比（大圖依 x 分低半與高半，各算一百五十八分位距散布（組內殘差排好後 P99.37 減 P0.63，只看中間一百五十八分之一百五十六），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e428.numberText + "，" + e428.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "octoquinquaginticentvdc-toggle",
        hay: "octoquinquaginticentvdc octoquinquaginticentile range 一百五十八分位距 P0.63 P99.37 中間一百五十八分之一百五十六 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f221"
      });
      items.push({
        title: "清除一百五十八分位距比練習成績（" + e428.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "octoquinquaginticentvdc-clear",
        hay: "octoquinquaginticentvdc octoquinquaginticentile range 一百五十八分位距 P0.63 P99.37 組內 清除 成績 練習 clear shift+ctrl+alt+f221"
      });
    }
    /* homepage-round429：課堂一百五十九分位距比也搜得到（動作由第 428 輪 script 提供） */
    if (window.__homepage429QnovemquinquaginticentvdcState) {
      var e429 = window.__homepage429QnovemquinquaginticentvdcState();
      items.push({
        title: e429.open
          ? "關閉課堂一百五十九分位距比（目前 " + e429.numberText + "）"
          : "開啟課堂一百五十九分位距比（大圖依 x 分低半與高半，各算一百五十九分位距散布（組內殘差排好後 P99.37 減 P0.63，只看中間一百五十九分之一百五十七），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e429.numberText + "，" + e429.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "novemquinquaginticentvdc-toggle",
        hay: "novemquinquaginticentvdc novemquinquaginticentile range 一百五十九分位距 P0.63 P99.37 中間一百五十九分之一百五十七 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f222"
      });
      items.push({
        title: "清除一百五十九分位距比練習成績（" + e429.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "novemquinquaginticentvdc-clear",
        hay: "novemquinquaginticentvdc novemquinquaginticentile range 一百五十九分位距 P0.63 P99.37 組內 清除 成績 練習 clear shift+ctrl+alt+f222"
      });
    }
    /* homepage-round430：課堂一百六十分位距比也搜得到（動作由第 430 輪 script 提供） */
    if (window.__homepage430QsexaginticentvdcState) {
      var e430 = window.__homepage430QsexaginticentvdcState();
      items.push({
        title: e430.open
          ? "關閉課堂一百六十分位距比（目前 " + e430.numberText + "）"
          : "開啟課堂一百六十分位距比（大圖依 x 分低半與高半，各算一百六十分位距散布（組內殘差排好後 P99.38 減 P0.63，只看中間一百六十分之一百五十八），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e430.numberText + "，" + e430.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "sexaginticentvdc-toggle",
        hay: "sexaginticentvdc sexaginticentile range 一百六十分位距 P0.63 P99.38 中間一百六十分之一百五十八 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f223"
      });
      items.push({
        title: "清除一百六十分位距比練習成績（" + e430.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "sexaginticentvdc-clear",
        hay: "sexaginticentvdc sexaginticentile range 一百六十分位距 P0.63 P99.38 組內 清除 成績 練習 clear shift+ctrl+alt+f223"
      });
    }
    /* homepage-round431：課堂一百六十一分位距比也搜得到（動作由第 431 輪 script 提供） */
    if (window.__homepage431QunsexaginticentvdcState) {
      var e431 = window.__homepage431QunsexaginticentvdcState();
      items.push({
        title: e431.open
          ? "關閉課堂一百六十一分位距比（目前 " + e431.numberText + "）"
          : "開啟課堂一百六十一分位距比（大圖依 x 分低半與高半，各算一百六十一分位距散布（組內殘差排好後 P99.38 減 P0.62，只看中間一百六十一分之一百五十九），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e431.numberText + "，" + e431.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "unsexaginticentvdc-toggle",
        hay: "unsexaginticentvdc unsexaginticentile range 一百六十一分位距 P0.62 P99.38 中間一百六十一分之一百五十九 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f224"
      });
      items.push({
        title: "清除一百六十一分位距比練習成績（" + e431.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "unsexaginticentvdc-clear",
        hay: "unsexaginticentvdc unsexaginticentile range 一百六十一分位距 P0.62 P99.38 組內 清除 成績 練習 clear shift+ctrl+alt+f224"
      });
    }
    /* homepage-round432：課堂一百六十二分位距比也搜得到（動作由第 431 輪 script 提供） */
    if (window.__homepage432QduosexaginticentvdcState) {
      var e432 = window.__homepage432QduosexaginticentvdcState();
      items.push({
        title: e432.open
          ? "關閉課堂一百六十二分位距比（目前 " + e432.numberText + "）"
          : "開啟課堂一百六十二分位距比（大圖依 x 分低半與高半，各算一百六十二分位距散布（組內殘差排好後 P99.38 減 P0.62，只看中間一百六十二分之一百六十），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e432.numberText + "，" + e432.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "duosexaginticentvdc-toggle",
        hay: "duosexaginticentvdc duosexaginticentile range 一百六十二分位距 P0.62 P99.38 中間一百六十二分之一百六十 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f224"
      });
      items.push({
        title: "清除一百六十二分位距比練習成績（" + e432.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "duosexaginticentvdc-clear",
        hay: "duosexaginticentvdc duosexaginticentile range 一百六十二分位距 P0.62 P99.38 組內 清除 成績 練習 clear shift+ctrl+alt+f224"
      });
    }
    /* homepage-round433：課堂一百六十三分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage433QtresexaginticentvdcState) {
      var e433 = window.__homepage433QtresexaginticentvdcState();
      items.push({
        title: e433.open
          ? "關閉課堂一百六十三分位距比（目前 " + e433.numberText + "）"
          : "開啟課堂一百六十三分位距比（大圖依 x 分低半與高半，各算一百六十三分位距散布（組內殘差排好後 P99.39 減 P0.61，只看中間一百六十三分之一百六十一），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e433.numberText + "，" + e433.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "tresexaginticentvdc-toggle",
        hay: "tresexaginticentvdc tresexaginticentile range 一百六十三分位距 P0.61 P99.39 中間一百六十三分之一百六十一 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f226"
      });
      items.push({
        title: "清除一百六十三分位距比練習成績（" + e433.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "tresexaginticentvdc-clear",
        hay: "tresexaginticentvdc tresexaginticentile range 一百六十三分位距 P0.61 P99.39 組內 清除 成績 練習 clear shift+ctrl+alt+f226"
      });
    }
    /* homepage-round434：課堂一百六十四分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage434QquattuorsexaginticentvdcState) {
      var e434 = window.__homepage434QquattuorsexaginticentvdcState();
      items.push({
        title: e434.open
          ? "關閉課堂一百六十四分位距比（目前 " + e434.numberText + "）"
          : "開啟課堂一百六十四分位距比（大圖依 x 分低半與高半，各算一百六十四分位距散布（組內殘差排好後 P99.39 減 P0.61，只看中間一百六十四分之一百六十二），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e434.numberText + "，" + e434.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "quattuorsexaginticentvdc-toggle",
        hay: "quattuorsexaginticentvdc quattuorsexaginticentile range 一百六十四分位距 P0.61 P99.39 中間一百六十四分之一百六十二 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f227"
      });
      items.push({
        title: "清除一百六十四分位距比練習成績（" + e434.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "quattuorsexaginticentvdc-clear",
        hay: "quattuorsexaginticentvdc quattuorsexaginticentile range 一百六十四分位距 P0.61 P99.39 組內 清除 成績 練習 clear shift+ctrl+alt+f227"
      });
    }
    /* homepage-round435：課堂一百六十五分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage435QquinquesexaginticentvdcState) {
      var e435 = window.__homepage435QquinquesexaginticentvdcState();
      items.push({
        title: e435.open
          ? "關閉課堂一百六十五分位距比（目前 " + e435.numberText + "）"
          : "開啟課堂一百六十五分位距比（大圖依 x 分低半與高半，各算一百六十五分位距散布（組內殘差排好後 P99.39 減 P0.61，只看中間一百六十五分之一百六十三），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e435.numberText + "，" + e435.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "quinquesexaginticentvdc-toggle",
        hay: "quinquesexaginticentvdc quinquesexaginticentile range 一百六十五分位距 P0.61 P99.39 中間一百六十五分之一百六十三 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f228"
      });
      items.push({
        title: "清除一百六十五分位距比練習成績（" + e435.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "quinquesexaginticentvdc-clear",
        hay: "quinquesexaginticentvdc quinquesexaginticentile range 一百六十五分位距 P0.61 P99.39 組內 清除 成績 練習 clear shift+ctrl+alt+f228"
      });
    }
    /* homepage-round436：課堂一百六十六分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage436QsexsexaginticentvdcState) {
      var e436 = window.__homepage436QsexsexaginticentvdcState();
      items.push({
        title: e436.open
          ? "關閉課堂一百六十六分位距比（目前 " + e436.numberText + "）"
          : "開啟課堂一百六十六分位距比（大圖依 x 分低半與高半，各算一百六十六分位距散布（組內殘差排好後 P99.40 減 P0.60，只看中間一百六十六分之一百六十四），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e436.numberText + "，" + e436.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "sexsexaginticentvdc-toggle",
        hay: "sexsexaginticentvdc sexsexaginticentile range 一百六十六分位距 P0.60 P99.40 中間一百六十六分之一百六十四 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f229"
      });
      items.push({
        title: "清除一百六十六分位距比練習成績（" + e436.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "sexsexaginticentvdc-clear",
        hay: "sexsexaginticentvdc sexsexaginticentile range 一百六十六分位距 P0.60 P99.40 組內 清除 成績 練習 clear shift+ctrl+alt+f229"
      });
    }
    /* homepage-round437：課堂一百六十七分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage437QseptemsexaginticentvdcState) {
      var e437 = window.__homepage437QseptemsexaginticentvdcState();
      items.push({
        title: e437.open
          ? "關閉課堂一百六十七分位距比（目前 " + e437.numberText + "）"
          : "開啟課堂一百六十七分位距比（大圖依 x 分低半與高半，各算一百六十七分位距散布（組內殘差排好後 P99.401 減 P0.599，只看中間一百六十七分之一百六十五），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e437.numberText + "，" + e437.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "septemsexaginticentvdc-toggle",
        hay: "septemsexaginticentvdc septemsexaginticentile range 一百六十七分位距 P0.599 P99.401 中間一百六十七分之一百六十五 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f230"
      });
      items.push({
        title: "清除一百六十七分位距比練習成績（" + e437.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "septemsexaginticentvdc-clear",
        hay: "septemsexaginticentvdc septemsexaginticentile range 一百六十七分位距 P0.599 P99.401 組內 清除 成績 練習 clear shift+ctrl+alt+f230"
      });
    }
    /* homepage-round438：課堂一百六十八分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage438QoctosexaginticentvdcState) {
      var e438 = window.__homepage438QoctosexaginticentvdcState();
      items.push({
        title: e438.open
          ? "關閉課堂一百六十八分位距比（目前 " + e438.numberText + "）"
          : "開啟課堂一百六十八分位距比（大圖依 x 分低半與高半，各算一百六十八分位距散布（組內殘差排好後 P99.405 減 P0.595，只看中間一百六十八分之一百六十六），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e438.numberText + "，" + e438.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "octosexaginticentvdc-toggle",
        hay: "octosexaginticentvdc octosexaginticentile range 一百六十八分位距 P0.595 P99.405 中間一百六十八分之一百六十六 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f231"
      });
      items.push({
        title: "清除一百六十八分位距比練習成績（" + e438.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "octosexaginticentvdc-clear",
        hay: "octosexaginticentvdc octosexaginticentile range 一百六十八分位距 P0.595 P99.405 組內 清除 成績 練習 clear shift+ctrl+alt+f231"
      });
    }
    /* homepage-round439：課堂一百六十九分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage439QnovemsexaginticentvdcState) {
      var e439 = window.__homepage439QnovemsexaginticentvdcState();
      items.push({
        title: e439.open
          ? "關閉課堂一百六十九分位距比（目前 " + e439.numberText + "）"
          : "開啟課堂一百六十九分位距比（大圖依 x 分低半與高半，各算一百六十九分位距散布（組內殘差排好後 P99.408 減 P0.592，只看中間一百六十九分之一百六十七），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e439.numberText + "，" + e439.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "novemsexaginticentvdc-toggle",
        hay: "novemsexaginticentvdc novemsexaginticentile range 一百六十九分位距 P0.592 P99.408 中間一百六十九分之一百六十七 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f232"
      });
      items.push({
        title: "清除一百六十九分位距比練習成績（" + e439.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "novemsexaginticentvdc-clear",
        hay: "novemsexaginticentvdc novemsexaginticentile range 一百六十九分位距 P0.592 P99.408 組內 清除 成績 練習 clear shift+ctrl+alt+f232"
      });
    }
    /* homepage-round440：課堂一百七十分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage440QseptuaginticentvdcState) {
      var e440 = window.__homepage440QseptuaginticentvdcState();
      items.push({
        title: e440.open
          ? "關閉課堂一百七十分位距比（目前 " + e440.numberText + "）"
          : "開啟課堂一百七十分位距比（大圖依 x 分低半與高半，各算一百七十分位距散布（組內殘差排好後 P99.412 減 P0.588，只看中間一百七十分之一百六十八），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e440.numberText + "，" + e440.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "septuaginticentvdc-toggle",
        hay: "septuaginticentvdc septuaginticentile range 一百七十分位距 P0.588 P99.412 中間一百七十分之一百六十八 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f233"
      });
      items.push({
        title: "清除一百七十分位距比練習成績（" + e440.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "septuaginticentvdc-clear",
        hay: "septuaginticentvdc septuaginticentile range 一百七十分位距 P0.588 P99.412 組內 清除 成績 練習 clear shift+ctrl+alt+f233"
      });
    }
    /* homepage-round441：課堂一百七十一分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage441QunseptuaginticentvdcState) {
      var e441 = window.__homepage441QunseptuaginticentvdcState();
      items.push({
        title: e441.open
          ? "關閉課堂一百七十一分位距比（目前 " + e441.numberText + "）"
          : "開啟課堂一百七十一分位距比（大圖依 x 分低半與高半，各算一百七十一分位距散布（組內殘差排好後 P99.415 減 P0.585，只看中間一百七十一分之一百六十九），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e441.numberText + "，" + e441.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "unseptuaginticentvdc-toggle",
        hay: "unseptuaginticentvdc unseptuaginticentile range 一百七十一分位距 P0.585 P99.415 中間一百七十一分之一百六十九 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f234"
      });
      items.push({
        title: "清除一百七十一分位距比練習成績（" + e441.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "unseptuaginticentvdc-clear",
        hay: "unseptuaginticentvdc unseptuaginticentile range 一百七十一分位距 P0.585 P99.415 組內 清除 成績 練習 clear shift+ctrl+alt+f234"
      });
    }
    /* homepage-round442：課堂一百七十二分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage442QduoseptuaginticentvdcState) {
      var e442 = window.__homepage442QduoseptuaginticentvdcState();
      items.push({
        title: e442.open
          ? "關閉課堂一百七十二分位距比（目前 " + e442.numberText + "）"
          : "開啟課堂一百七十二分位距比（大圖依 x 分低半與高半，各算一百七十二分位距散布（組內殘差排好後 P99.419 減 P0.581，只看中間一百七十二分之一百七十），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e442.numberText + "，" + e442.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "duoseptuaginticentvdc-toggle",
        hay: "duoseptuaginticentvdc duoseptuaginticentile range 一百七十二分位距 P0.581 P99.419 中間一百七十二分之一百七十 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f235"
      });
      items.push({
        title: "清除一百七十二分位距比練習成績（" + e442.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "duoseptuaginticentvdc-clear",
        hay: "duoseptuaginticentvdc duoseptuaginticentile range 一百七十二分位距 P0.581 P99.419 組內 清除 成績 練習 clear shift+ctrl+alt+f235"
      });
    }
    /* homepage-round443：課堂一百七十三分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage443QtreseptuaginticentvdcState) {
      var e443 = window.__homepage443QtreseptuaginticentvdcState();
      items.push({
        title: e443.open
          ? "關閉課堂一百七十三分位距比（目前 " + e443.numberText + "）"
          : "開啟課堂一百七十三分位距比（大圖依 x 分低半與高半，各算一百七十三分位距散布（組內殘差排好後 P99.422 減 P0.578，只看中間一百七十三分之一百七十一），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e443.numberText + "，" + e443.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "treseptuaginticentvdc-toggle",
        hay: "treseptuaginticentvdc treseptuaginticentile range 一百七十三分位距 P0.578 P99.422 中間一百七十三分之一百七十一 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f236"
      });
      items.push({
        title: "清除一百七十三分位距比練習成績（" + e443.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "treseptuaginticentvdc-clear",
        hay: "treseptuaginticentvdc treseptuaginticentile range 一百七十三分位距 P0.578 P99.422 組內 清除 成績 練習 clear shift+ctrl+alt+f236"
      });
    }
    /* homepage-round444：課堂一百七十四分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage444QquattuorseptuaginticentvdcState) {
      var e444 = window.__homepage444QquattuorseptuaginticentvdcState();
      items.push({
        title: e444.open
          ? "關閉課堂一百七十四分位距比（目前 " + e444.numberText + "）"
          : "開啟課堂一百七十四分位距比（大圖依 x 分低半與高半，各算一百七十四分位距散布（組內殘差排好後 P99.425 減 P0.575，只看中間一百七十四分之一百七十二），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e444.numberText + "，" + e444.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "quattuorseptuaginticentvdc-toggle",
        hay: "quattuorseptuaginticentvdc quattuorseptuaginticentile range 一百七十四分位距 P0.575 P99.425 中間一百七十四分之一百七十二 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f237"
      });
      items.push({
        title: "清除一百七十四分位距比練習成績（" + e444.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "quattuorseptuaginticentvdc-clear",
        hay: "quattuorseptuaginticentvdc quattuorseptuaginticentile range 一百七十四分位距 P0.575 P99.425 組內 清除 成績 練習 clear shift+ctrl+alt+f237"
      });
    }
    /* homepage-round445：課堂一百七十五分位距比也搜得到（動作由本輪 script 提供） */
    if (window.__homepage445QquinqueseptuaginticentvdcState) {
      var e445 = window.__homepage445QquinqueseptuaginticentvdcState();
      items.push({
        title: e445.open
          ? "關閉課堂一百七十五分位距比（目前 " + e445.numberText + "）"
          : "開啟課堂一百七十五分位距比（大圖依 x 分低半與高半，各算一百七十五分位距散布（組內殘差排好後 P99.429 減 P0.571，只看中間一百七十五分之一百七十四），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e445.numberText + "，" + e445.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "quinqueseptuaginticentvdc-toggle",
        hay: "quinqueseptuaginticentvdc quinqueseptuaginticentile range 一百七十五分位距 P0.571 P99.429 中間一百七十五分之一百七十四 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f238"
      });
      items.push({
        title: "清除一百七十五分位距比練習成績（" + e445.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "quinqueseptuaginticentvdc-clear",
        hay: "quinqueseptuaginticentvdc quinqueseptuaginticentile range 一百七十五分位距 P0.571 P99.429 組內 清除 成績 練習 clear shift+ctrl+alt+f238"
      });
    }
    /* homepage-round408：課堂一百三十八分位距比也搜得到（動作由第 407 輪 script 提供） */
    if (window.__homepage408QoctotriginticentvdcState) {
      var e408 = window.__homepage408QoctotriginticentvdcState();
      items.push({
        title: e408.open
          ? "關閉課堂一百三十八分位距比（目前 " + e408.numberText + "）"
          : "開啟課堂一百三十八分位距比（大圖依 x 分低半與高半，各算一百三十八分位距散布（組內殘差排好後 P99.28 減 P0.72，只看中間一百三十八分之一百三十六），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e408.numberText + "，" + e408.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "octotriginticentvdc-toggle",
        hay: "octotriginticentvdc octotriginticentile range 一百三十八分位距 P0.72 P99.28 中間一百三十八分之一百三十六 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f201"
      });
      items.push({
        title: "清除一百三十八分位距比練習成績（" + e408.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "octotriginticentvdc-clear",
        hay: "octotriginticentvdc octotriginticentile range 一百三十八分位距 P0.72 P99.28 組內 清除 成績 練習 clear shift+ctrl+alt+f201"
      });
    }
    /* homepage-round407：課堂一百三十七分位距比也搜得到（動作由第 406 輪 script 提供） */
    if (window.__homepage407QseptentriginticentvdcState) {
      var e407 = window.__homepage407QseptentriginticentvdcState();
      items.push({
        title: e407.open
          ? "關閉課堂一百三十七分位距比（目前 " + e407.numberText + "）"
          : "開啟課堂一百三十七分位距比（大圖依 x 分低半與高半，各算一百三十七分位距散布（組內殘差排好後 P99.27 減 P0.73，只看中間一百三十七分之一百三十五），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e407.numberText + "，" + e407.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "septentriginticentvdc-toggle",
        hay: "septentriginticentvdc septentriginticentile range 一百三十七分位距 P0.73 P99.27 中間一百三十七分之一百三十五 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f200"
      });
      items.push({
        title: "清除一百三十七分位距比練習成績（" + e407.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "septentriginticentvdc-clear",
        hay: "septentriginticentvdc septentriginticentile range 一百三十七分位距 P0.73 P99.27 組內 清除 成績 練習 clear shift+ctrl+alt+f200"
      });
    }
    /* homepage-round406：課堂一百三十六分位距比也搜得到（動作由第 406 輪 script 提供） */
    if (window.__homepage406QsextriginticentvdcState) {
      var e406 = window.__homepage406QsextriginticentvdcState();
      items.push({
        title: e406.open
          ? "關閉課堂一百三十六分位距比（目前 " + e406.numberText + "）"
          : "開啟課堂一百三十六分位距比（大圖依 x 分低半與高半，各算一百三十六分位距散布（組內殘差排好後 P99.26 減 P0.74，只看中間一百三十六分之一百三十四），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e406.numberText + "，" + e406.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "sextriginticentvdc-toggle",
        hay: "sextriginticentvdc sextriginticentile range 一百三十六分位距 P0.74 P99.26 中間一百三十六分之一百三十四 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f199"
      });
      items.push({
        title: "清除一百三十六分位距比練習成績（" + e406.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "sextriginticentvdc-clear",
        hay: "sextriginticentvdc sextriginticentile range 一百三十六分位距 P0.74 P99.26 組內 清除 成績 練習 clear shift+ctrl+alt+f199"
      });
    }
    /* homepage-round405：課堂一百三十五分位距比也搜得到（動作由第 405 輪 script 提供） */
    if (window.__homepage405QquinquetriginticentvdcState) {
      var e405 = window.__homepage405QquinquetriginticentvdcState();
      items.push({
        title: e405.open
          ? "關閉課堂一百三十五分位距比（目前 " + e405.numberText + "）"
          : "開啟課堂一百三十五分位距比（大圖依 x 分低半與高半，各算一百三十五分位距散布（組內殘差排好後 P99.26 減 P0.74，只看中間一百三十五分之一百三十三），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e405.numberText + "，" + e405.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "quinquetriginticentvdc-toggle",
        hay: "quinquetriginticentvdc quinquetriginticentile range 一百三十五分位距 P0.74 P99.26 中間一百三十五分之一百三十三 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f198"
      });
      items.push({
        title: "清除一百三十五分位距比練習成績（" + e405.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "quinquetriginticentvdc-clear",
        hay: "quinquetriginticentvdc quinquetriginticentile range 一百三十五分位距 P0.74 P99.26 組內 清除 成績 練習 clear shift+ctrl+alt+f198"
      });
    }
    /* homepage-round404：課堂一百三十四分位距比也搜得到（動作由第 404 輪 script 提供） */
    if (window.__homepage404QquattuortriginticentvdcState) {
      var e404 = window.__homepage404QquattuortriginticentvdcState();
      items.push({
        title: e404.open
          ? "關閉課堂一百三十四分位距比（目前 " + e404.numberText + "）"
          : "開啟課堂一百三十四分位距比（大圖依 x 分低半與高半，各算一百三十四分位距散布（組內殘差排好後 P99.25 減 P0.75，只看中間一百三十四分之一百三十四），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e404.numberText + "，" + e404.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "quattuortriginticentvdc-toggle",
        hay: "quattuortriginticentvdc quattuortriginticentile range 一百三十四分位距 P0.75 P99.25 中間一百三十四分之一百三十四 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f196"
      });
      items.push({
        title: "清除一百三十四分位距比練習成績（" + e404.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "quattuortriginticentvdc-clear",
        hay: "quattuortriginticentvdc quattuortriginticentile range 一百三十四分位距 P0.75 P99.25 組內 清除 成績 練習 clear shift+ctrl+alt+f196"
      });
    }
    /* homepage-round403：課堂一百三十三分位距比也搜得到（動作由第 402 輪 script 提供） */
    if (window.__homepage403QtretriginticentvdcState) {
      var e403 = window.__homepage403QtretriginticentvdcState();
      items.push({
        title: e403.open
          ? "關閉課堂一百三十三分位距比（目前 " + e403.numberText + "）"
          : "開啟課堂一百三十三分位距比（大圖依 x 分低半與高半，各算一百三十三分位距散布（組內殘差排好後 P99.25 減 P0.75，只看中間一百三十三分之一百三十二），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e403.numberText + "，" + e403.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "tretriginticentvdc-toggle",
        hay: "tretriginticentvdc tretriginticentile range 一百三十三分位距 P0.75 P99.25 中間一百三十三分之一百三十二 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f196"
      });
      items.push({
        title: "清除一百三十三分位距比練習成績（" + e403.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "tretriginticentvdc-clear",
        hay: "tretriginticentvdc tretriginticentile range 一百三十三分位距 P0.75 P99.25 組內 清除 成績 練習 clear shift+ctrl+alt+f196"
      });
    }
    /* homepage-round402：課堂一百三十二分位距比也搜得到（動作由第 402 輪 script 提供） */
    if (window.__homepage402QduotriginticentvdcState) {
      var e402 = window.__homepage402QduotriginticentvdcState();
      items.push({
        title: e402.open
          ? "關閉課堂一百三十二分位距比（目前 " + e402.numberText + "）"
          : "開啟課堂一百三十二分位距比（大圖依 x 分低半與高半，各算一百三十二分位距散布（組內殘差排好後 P99.24 減 P0.76，只看中間一百三十二分之一百三十），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e402.numberText + "，" + e402.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "duotriginticentvdc-toggle",
        hay: "duotriginticentvdc duotriginticentile range 一百三十二分位距 P0.76 P99.24 中間一百三十二分之一百三十 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f194"
      });
      items.push({
        title: "清除一百三十二分位距比練習成績（" + e402.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "duotriginticentvdc-clear",
        hay: "duotriginticentvdc duotriginticentile range 一百三十二分位距 P0.76 P99.24 組內 清除 成績 練習 clear shift+ctrl+alt+f194"
      });
    }
    /* homepage-round400：課堂一百三十一分位距比也搜得到（動作由第 400 輪 script 提供） */
    /* homepage-round401：課堂一百三十一分位距比也搜得到（動作由第 401 輪 script 提供） */
    if (window.__homepage401QuntriginticentvdcState) {
      var e401 = window.__homepage401QuntriginticentvdcState();
      items.push({
        title: e401.open
          ? "關閉課堂一百三十一分位距比（目前 " + e401.numberText + "）"
          : "開啟課堂一百三十一分位距比（大圖依 x 分低半與高半，各算一百三十一分位距散布（組內殘差排好後 P99.24 減 P0.76，只看中間一百三十一分之一百二十九），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e401.numberText + "，" + e401.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "untriginticentvdc-toggle",
        hay: "untriginticentvdc untriginticentile range 一百三十一分位距 P0.76 P99.24 中間一百三十一分之一百二十九 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f194"
      });
      items.push({
        title: "清除一百三十一分位距比練習成績（" + e401.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "untriginticentvdc-clear",
        hay: "untriginticentvdc untriginticentile range 一百三十一分位距 P0.76 P99.24 組內 清除 成績 練習 clear shift+ctrl+alt+f194"
      });
    }
    /* homepage-round400：課堂一百三十分位距比也搜得到（動作由第 400 輪 script 提供） */
    if (window.__homepage400QtriginticentvdcState) {
      var e400 = window.__homepage400QtriginticentvdcState();
      items.push({
        title: e400.open
          ? "關閉課堂一百三十分位距比（目前 " + e400.numberText + "）"
          : "開啟課堂一百三十分位距比（大圖依 x 分低半與高半，各算一百三十分位距散布（組內殘差排好後 P99.23 減 P0.77，只看中間一百三十分之一百二十八），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e400.numberText + "，" + e400.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "triginticentvdc-toggle",
        hay: "triginticentvdc triginticentile range 一百三十分位距 P0.77 P99.23 中間一百三十分之一百二十八 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f193"
      });
      items.push({
        title: "清除一百三十分位距比練習成績（" + e400.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "triginticentvdc-clear",
        hay: "triginticentvdc triginticentile range 一百三十分位距 P0.77 P99.23 組內 清除 成績 練習 clear shift+ctrl+alt+f193"
      });
    }
    /* homepage-round398：課堂一百二十八分位距比也搜得到（動作由第 398 輪 script 提供） */
    if (window.__homepage398QoctoviginticentvdcState) {
      var e398 = window.__homepage398QoctoviginticentvdcState();
      items.push({
        title: e398.open
          ? "關閉課堂一百二十八分位距比（目前 " + e398.numberText + "）"
          : "開啟課堂一百二十八分位距比（大圖依 x 分低半與高半，各算一百二十八分位距散布（組內殘差排好後 P99.22 減 P0.78，只看中間一百二十八分之一百二十六），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e398.numberText + "，" + e398.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "octoviginticentvdc-toggle",
        hay: "octoviginticentvdc octoviginticentile range 一百二十八分位距 P0.78 P99.22 中間一百二十八分之一百二十六 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f191"
      });
      items.push({
        title: "清除一百二十八分位距比練習成績（" + e398.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "octoviginticentvdc-clear",
        hay: "octoviginticentvdc octoviginticentile range 一百二十八分位距 P0.78 P99.22 組內 清除 成績 練習 clear shift+ctrl+alt+f191"
      });
    }
    /* homepage-round389：課堂一百一十九分位距比也搜得到（動作由第 389 輪 script 提供） */
    if (window.__homepage389QnovemdecentvdcState) {
      var e389 = window.__homepage389QnovemdecentvdcState();
      items.push({
        title: e389.open
          ? "關閉課堂一百一十九分位距比（目前 " + e389.numberText + "）"
          : "開啟課堂一百一十九分位距比（大圖依 x 分低半與高半，各算一百一十九分位距散布（組內殘差排好後 P99.16 減 P0.84，只看中間一百一十九分之一百一十七），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e389.numberText + "，" + e389.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "novemdecentvdc-toggle",
        hay: "novemdecentvdc novemdecentile range 一百一十九分位距 P0.84 P99.16 中間一百一十九分之一百一十七 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f182"
      });
      items.push({
        title: "清除一百一十九分位距比練習成績（" + e389.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "novemdecentvdc-clear",
        hay: "novemdecentvdc novemdecentile range 一百一十九分位距 P0.84 P99.16 組內 清除 成績 練習 clear shift+ctrl+alt+f182"
      });
    }
    /* homepage-round297：課堂二十六分位距比也搜得到（動作由第 296 輪 script 提供） */
    if (window.__homepage297SvdcState) {
      var e296 = window.__homepage297SvdcState();
      items.push({
        title: e296.open
          ? "關閉課堂二十六分位距比（目前 " + e296.numberText + "）"
          : "開啟課堂二十六分位距比（大圖依 x 分低半與高半，各算二十六分位距散布（組內殘差排好後 P96.2 減 P3.8，只看中間二十六分之二十四），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e296.numberText + "，" + e296.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "svdc-toggle",
        hay: "svdc sexvigintile range 二十六分位距 P3.8 P96.2 中間二十六分之二十四 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f90"
      });
      items.push({
        title: "清除二十六分位距比練習成績（" + e296.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "svdc-clear",
        hay: "svdc sexvigintile range 二十六分位距 P3.8 P96.2 組內 清除 成績 練習 clear shift+ctrl+alt+f90"
      });
    }
    /* homepage-round296：課堂二十五分位距比也搜得到（動作由第 295 輪 script 提供） */
    if (window.__homepage296QivdcState) {
      var e295 = window.__homepage296QivdcState();
      items.push({
        title: e295.open
          ? "關閉課堂二十五分位距比（目前 " + e295.numberText + "）"
          : "開啟課堂二十五分位距比（大圖依 x 分低半與高半，各算二十五分位距散布（組內殘差排好後 P96 減 P4，只看中間二十五分之二十三），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e295.numberText + "，" + e295.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "qivdc-toggle",
        hay: "qivdc quinquevigintile range 二十五分位距 P4 P96 中間二十五分之二十三 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f89"
      });
      items.push({
        title: "清除二十五分位距比練習成績（" + e295.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "qivdc-clear",
        hay: "qivdc quinquevigintile range 二十五分位距 P4 P96 組內 清除 成績 練習 clear shift+ctrl+alt+f89"
      });
    }
    /* homepage-round293：課堂二十二分位距比也搜得到（動作由第 293 輪 script 提供） */
    if (window.__homepage293UdvdcState) {
      var e292 = window.__homepage293UdvdcState();
      items.push({
        title: e292.open
          ? "關閉課堂二十二分位距比（目前 " + e292.numberText + "）"
          : "開啟課堂二十二分位距比（大圖依 x 分低半與高半，各算二十二分位距散布（組內殘差排好後 P95.5 減 P4.5，只看中間二十二分之二十），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e292.numberText + "，" + e292.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "dvdc-toggle",
        hay: "dvdc duovigintile range 二十二分位距 P4.5 P95.5 中間二十二分之二十 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f86"
      });
      items.push({
        title: "清除二十二分位距比練習成績（" + e292.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "dvdc-clear",
        hay: "dvdc duovigintile range 二十二分位距 P4.5 P95.5 組內 清除 成績 練習 clear shift+ctrl+alt+f86"
      });
    }
    /* homepage-round292：課堂二十一分位距比也搜得到（動作由第 292 輪 script 提供） */
    if (window.__homepage292UuvdcState) {
      var e291 = window.__homepage292UuvdcState();
      items.push({
        title: e291.open
          ? "關閉課堂二十一分位距比（目前 " + e291.numberText + "）"
          : "開啟課堂二十一分位距比（大圖依 x 分低半與高半，各算二十一分位距散布（組內殘差排好後 P95.2 減 P4.8，只看中間二十一分之十九），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e291.numberText + "，" + e291.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "uvdc-toggle",
        hay: "uvdc unvigintile range 二十一分位距 P4.8 P95.2 中間二十一分之十九 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f85"
      });
      items.push({
        title: "清除二十一分位距比練習成績（" + e291.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "uvdc-clear",
        hay: "uvdc unvigintile range 二十一分位距 P4.8 P95.2 組內 清除 成績 練習 clear shift+ctrl+alt+f85"
      });
    }
    /* homepage-round290：課堂十九分位距比也搜得到（動作由第 290 輪 script 提供） */
    if (window.__homepage290NdcState) {
      var e289 = window.__homepage290NdcState();
      items.push({
        title: e289.open
          ? "關閉課堂十九分位距比（目前 " + e289.numberText + "）"
          : "開啟課堂十九分位距比（大圖依 x 分低半與高半，各算十九分位距散布（組內殘差排好後 P94.7 減 P5.3，只看中間十九分之十七），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e289.numberText + "，" + e289.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "ndc-toggle",
        hay: "ndc novemdecile range 十九分位距 P5.3 P94.7 中間十九分之十七 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f83"
      });
      items.push({
        title: "清除十九分位距比練習成績（" + e289.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "ndc-clear",
        hay: "ndc novemdecile range 十九分位距 P5.3 P94.7 組內 清除 成績 練習 clear shift+ctrl+alt+f83"
      });
    }
    /* homepage-round289：課堂十八分位距比也搜得到（動作由第 289 輪 script 提供） */
    if (window.__homepage289OdcState) {
      var e288 = window.__homepage289OdcState();
      items.push({
        title: e288.open
          ? "關閉課堂十八分位距比（目前 " + e288.numberText + "）"
          : "開啟課堂十八分位距比（大圖依 x 分低半與高半，各算十八分位距散布（組內殘差排好後 P94.4 減 P5.6，只看中間十八分之十六），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e288.numberText + "，" + e288.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "odc-toggle",
        hay: "odc octodecile range 十八分位距 P5.6 P94.4 中間十八分之十六 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f82"
      });
      items.push({
        title: "清除十八分位距比練習成績（" + e288.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "odc-clear",
        hay: "odc octodecile range 十八分位距 P5.6 P94.4 組內 清除 成績 練習 clear shift+ctrl+alt+f82"
      });
    }
    /* homepage-round288：課堂十七分位距比也搜得到（動作由第 288 輪 script 提供） */
    if (window.__homepage288SpdcState) {
      var e287 = window.__homepage288SpdcState();
      items.push({
        title: e287.open
          ? "關閉課堂十七分位距比（目前 " + e287.numberText + "）"
          : "開啟課堂十七分位距比（大圖依 x 分低半與高半，各算十七分位距散布（組內殘差排好後 P94.1 減 P5.9，只看中間十七分之十五），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e287.numberText + "，" + e287.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "spdc-toggle",
        hay: "spdc septendecile range 十七分位距 P5.9 P94.1 中間十七分之十五 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f81"
      });
      items.push({
        title: "清除十七分位距比練習成績（" + e287.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "spdc-clear",
        hay: "spdc septendecile range 十七分位距 P5.9 P94.1 組內 清除 成績 練習 clear shift+ctrl+alt+f81"
      });
    }
    /* homepage-round287：課堂十六分位距比也搜得到（動作由第 287 輪 script 提供） */
    if (window.__homepage287SdcState) {
      var e286 = window.__homepage287SdcState();
      items.push({
        title: e286.open
          ? "關閉課堂十六分位距比（目前 " + e286.numberText + "）"
          : "開啟課堂十六分位距比（大圖依 x 分低半與高半，各算十六分位距散布（組內殘差排好後 P93.75 減 P6.25，只看中間十六分之十四），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e286.numberText + "，" + e286.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "sdc-toggle",
        hay: "sdc sexadecile range 十六分位距 P6.25 P93.75 中間十六分之十四 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f80"
      });
      items.push({
        title: "清除十六分位距比練習成績（" + e286.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "sdc-clear",
        hay: "sdc sexadecile range 十六分位距 P6.25 P93.75 組內 清除 成績 練習 clear shift+ctrl+alt+f80"
      });
    }
    /* homepage-round286：課堂十五分位距比也搜得到（動作由第 286 輪 script 提供） */
    if (window.__homepage286QdcState) {
      var e285 = window.__homepage286QdcState();
      items.push({
        title: e285.open
          ? "關閉課堂十五分位距比（目前 " + e285.numberText + "）"
          : "開啟課堂十五分位距比（大圖依 x 分低半與高半，各算十五分位距散布（組內殘差排好後 P93.3 減 P6.7，只看中間十五分之十三），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e285.numberText + "，" + e285.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "qdc-toggle",
        hay: "qdc quindecile range 十五分位距 P6.7 P93.3 中間十五分之十三 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f79"
      });
      items.push({
        title: "清除十五分位距比練習成績（" + e285.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "qdc-clear",
        hay: "qdc quindecile range 十五分位距 P6.7 P93.3 組內 清除 成績 練習 clear shift+ctrl+alt+f79"
      });
    }
    /* homepage-round285：課堂十四分位距比也搜得到（動作由第 285 輪 script 提供） */
    if (window.__homepage285TetState) {
      var e284 = window.__homepage285TetState();
      items.push({
        title: e284.open
          ? "關閉課堂十四分位距比（目前 " + e284.numberText + "）"
          : "開啟課堂十四分位距比（大圖依 x 分低半與高半，各算十四分位距散布（組內殘差排好後 P92.9 減 P7.1，只看中間十四分之十二），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e284.numberText + "，" + e284.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "tet-toggle",
        hay: "tet tetradecile range 十四分位距 P7.1 P92.9 中間十四分之十二 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f78"
      });
      items.push({
        title: "清除十四分位距比練習成績（" + e284.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "tet-clear",
        hay: "tet tetradecile range 十四分位距 P7.1 P92.9 組內 清除 成績 練習 clear shift+ctrl+alt+f78"
      });
    }
    /* homepage-round284：課堂十三分位距比也搜得到（動作由第 284 輪 script 提供） */
    if (window.__homepage284TrdState) {
      var e283 = window.__homepage284TrdState();
      items.push({
        title: e283.open
          ? "關閉課堂十三分位距比（目前 " + e283.numberText + "）"
          : "開啟課堂十三分位距比（大圖依 x 分低半與高半，各算十三分位距散布（組內殘差排好後 P92.3 減 P7.7，只看中間十三分之十一），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e283.numberText + "，" + e283.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "trd-toggle",
        hay: "trd tridecile range 十三分位距 P7.7 P92.3 中間十三分之十一 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f77"
      });
      items.push({
        title: "清除十三分位距比練習成績（" + e283.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "trd-clear",
        hay: "trd tridecile range 十三分位距 P7.7 P92.3 組內 清除 成績 練習 clear shift+ctrl+alt+f77"
      });
    }
    /* homepage-round283：課堂十二分位距比也搜得到（動作由第 283 輪 script 提供） */
    if (window.__homepage283DuoState) {
      var e282 = window.__homepage283DuoState();
      items.push({
        title: e282.open
          ? "關閉課堂十二分位距比（目前 " + e282.numberText + "）"
          : "開啟課堂十二分位距比（大圖依 x 分低半與高半，各算十二分位距散布（組內殘差排好後 P91.7 減 P8.3，只看中間十二分之十），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e282.numberText + "，" + e282.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "duo-toggle",
        hay: "duo duodecile range 十二分位距 P8.3 P91.7 中間十二分之十 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f76"
      });
      items.push({
        title: "清除十二分位距比練習成績（" + e282.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "duo-clear",
        hay: "duo duodecile range 十二分位距 P8.3 P91.7 組內 清除 成績 練習 clear shift+ctrl+alt+f76"
      });
    }
    /* homepage-round282：課堂十一分位距比也搜得到（動作由第 282 輪 script 提供） */
    if (window.__homepage282UndState) {
      var e281 = window.__homepage282UndState();
      items.push({
        title: e281.open
          ? "關閉課堂十一分位距比（目前 " + e281.numberText + "）"
          : "開啟課堂十一分位距比（大圖依 x 分低半與高半，各算十一分位距散布（組內殘差排好後 P90.9 減 P9.1，只看中間十一分之九），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e281.numberText + "，" + e281.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "und-toggle",
        hay: "und undecile range 十一分位距 P9.1 P90.9 中間十一分之九 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f76"
      });
      items.push({
        title: "清除十一分位距比練習成績（" + e281.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "und-clear",
        hay: "und undecile range 十一分位距 P9.1 P90.9 組內 清除 成績 練習 clear shift+ctrl+alt+f76"
      });
    }
    /* homepage-round281：課堂九分位距比也搜得到（動作由第 281 輪 script 提供） */
    if (window.__homepage281NonState) {
      var e280 = window.__homepage281NonState();
      items.push({
        title: e280.open
          ? "關閉課堂九分位距比（目前 " + e280.numberText + "）"
          : "開啟課堂九分位距比（大圖依 x 分低半與高半，各算九分位距散布（組內殘差排好後 P88.9 減 P11.1，只看中間九分之七），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e280.numberText + "，" + e280.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "non-toggle",
        hay: "sep nonile range 九分位距 P11.1 P88.9 中間九分之七 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f74"
      });
      items.push({
        title: "清除九分位距比練習成績（" + e280.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "non-clear",
        hay: "sep nonile range 九分位距 P11.1 P88.9 組內 清除 成績 練習 clear shift+ctrl+alt+f74"
      });
    }
    /* homepage-round280：課堂七分位距比也搜得到（動作由第 280 輪 script 提供） */
    if (window.__homepage280SepState) {
      var e279 = window.__homepage280SepState();
      items.push({
        title: e279.open
          ? "關閉課堂七分位距比（目前 " + e279.numberText + "）"
          : "開啟課堂七分位距比（大圖依 x 分低半與高半，各算七分位距散布（組內殘差排好後 P85.7 減 P14.3，只看中間七分之五），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e279.numberText + "，" + e279.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "sep-toggle",
        hay: "sep septile range 七分位距 P14.3 P85.7 中間七分之五 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f73"
      });
      items.push({
        title: "清除七分位距比練習成績（" + e279.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "sep-clear",
        hay: "sep septile range 七分位距 P14.3 P85.7 組內 清除 成績 練習 clear shift+ctrl+alt+f73"
      });
    }
    /* homepage-round279：課堂六分位距比也搜得到（動作由第 279 輪 script 提供） */
    if (window.__homepage279SexState) {
      var e278 = window.__homepage279SexState();
      items.push({
        title: e278.open
          ? "關閉課堂六分位距比（目前 " + e278.numberText + "）"
          : "開啟課堂六分位距比（大圖依 x 分低半與高半，各算六分位距散布（組內殘差排好後 P83.3 減 P16.7，只看中間三分之二），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e278.numberText + "，" + e278.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "sex-toggle",
        hay: "sex sextile range 六分位距 P16.7 P83.3 中間三分之二 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f72"
      });
      items.push({
        title: "清除六分位距比練習成績（" + e278.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "sex-clear",
        hay: "sex sextile range 六分位距 P16.7 P83.3 組內 清除 成績 練習 clear shift+ctrl+alt+f72"
      });
    }
    /* homepage-round278：課堂五分位距比也搜得到（動作由第 277 輪 script 提供） */
    if (window.__homepage278QuiState) {
      var e277 = window.__homepage278QuiState();
      items.push({
        title: e277.open
          ? "關閉課堂五分位距比（目前 " + e277.numberText + "）"
          : "開啟課堂五分位距比（大圖依 x 分低半與高半，各算五分位距散布（組內殘差排好後 P80 減 P20，只看中間六成），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e277.numberText + "，" + e277.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "qui-toggle",
        hay: "qui quintile range 五分位距 P20 P80 中間六成 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f70"
      });
      items.push({
        title: "清除五分位距比練習成績（" + e277.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "qui-clear",
        hay: "qui quintile range 五分位距 P20 P80 組內 清除 成績 練習 clear shift+ctrl+alt+f70"
      });
    }
    /* homepage-round277：課堂三分位距比也搜得到（動作由第 277 輪 script 提供） */
    if (window.__homepage277TerState) {
      var e277 = window.__homepage277TerState();
      items.push({
        title: e277.open
          ? "關閉課堂三分位距比（目前 " + e277.numberText + "）"
          : "開啟課堂三分位距比（大圖依 x 分低半與高半，各算三分位距散布（組內殘差排好後 P66.7 減 P33.3，只看中間三分之一），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e277.numberText + "，" + e277.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "ter-toggle",
        hay: "ter tertile range 三分位距 P33.3 P66.7 中間三分之一 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f70"
      });
      items.push({
        title: "清除三分位距比練習成績（" + e277.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "ter-clear",
        hay: "ter tertile range 三分位距 P33.3 P66.7 組內 清除 成績 練習 clear shift+ctrl+alt+f70"
      });
    }
    /* homepage-round276：課堂八分位距比也搜得到（動作由第 276 輪 script 提供） */
    if (window.__homepage276OtrState) {
      var e276 = window.__homepage276OtrState();
      items.push({
        title: e276.open
          ? "關閉課堂八分位距比（目前 " + e276.numberText + "）"
          : "開啟課堂八分位距比（大圖依 x 分低半與高半，各算八分位距散布（組內殘差排好後 P87.5 減 P12.5，只看中間七成五），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e276.numberText + "，" + e276.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "otr-toggle",
        hay: "otr octile range 八分位距 P12.5 P87.5 中間七成五 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f69"
      });
      items.push({
        title: "清除八分位距比練習成績（" + e276.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "otr-clear",
        hay: "otr octile range 八分位距 P12.5 P87.5 組內 清除 成績 練習 clear shift+ctrl+alt+f69"
      });
    }
    /* homepage-round275：課堂九成八百分位距比也搜得到（動作由第 275 輪 script 提供） */
    if (window.__homepage275NprState) {
      var e275 = window.__homepage275NprState();
      items.push({
        title: e275.open
          ? "關閉課堂九成八百分位距比（目前 " + e275.numberText + "）"
          : "開啟課堂九成八百分位距比（大圖依 x 分低半與高半，各算九成八百分位距散布（組內殘差排好後 P99 減 P1，只看中間九成八），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e275.numberText + "，" + e275.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "npr-toggle",
        hay: "npr 98 percent range 九成八百分位距 P1 P99 中間九成八 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f68"
      });
      items.push({
        title: "清除九成八百分位距比練習成績（" + e275.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "npr-clear",
        hay: "npr 98 percent range 九成八百分位距 P1 P99 組內 清除 成績 練習 clear shift+ctrl+alt+f68"
      });
    }
    /* homepage-round274：課堂九成五百分位距比也搜得到（動作由第 274 輪 script 提供） */
    if (window.__homepage274FprState) {
      var e274 = window.__homepage274FprState();
      items.push({
        title: e274.open
          ? "關閉課堂九成五百分位距比（目前 " + e274.numberText + "）"
          : "開啟課堂九成五百分位距比（大圖依 x 分低半與高半，各算九成五百分位距散布（組內殘差排好後 P97.5 減 P2.5，只看中間九成五），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e274.numberText + "，" + e274.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "fpr-toggle",
        hay: "fpr 95 percent range 九成五百分位距 P2.5 P97.5 中間九成五 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f67"
      });
      items.push({
        title: "清除九成五百分位距比練習成績（" + e274.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "fpr-clear",
        hay: "fpr 95 percent range 九成五百分位距 P2.5 P97.5 組內 清除 成績 練習 clear shift+ctrl+alt+f67"
      });
    }
    /* homepage-round273：課堂百分位距比也搜得到（動作由第 273 輪 script 提供） */
    if (window.__homepage273IprState) {
      var e273 = window.__homepage273IprState();
      items.push({
        title: e273.open
          ? "關閉課堂百分位距比（目前 " + e273.numberText + "）"
          : "開啟課堂百分位距比（大圖依 x 分低半與高半，各算百分位距散布（組內殘差排好後 P95 減 P5，只看中間九成），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e273.numberText + "，" + e273.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "ipr-toggle",
        hay: "ipr interpercentile range 百分位距 P5 P95 中間九成 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f66"
      });
      items.push({
        title: "清除百分位距比練習成績（" + e273.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "ipr-clear",
        hay: "ipr interpercentile range 百分位距 P5 P95 組內 清除 成績 練習 clear shift+ctrl+alt+f66"
      });
    }
    /* homepage-round272：課堂十分位距比也搜得到（動作由第 272 輪 script 提供） */
    if (window.__homepage272IdrState) {
      var e272 = window.__homepage272IdrState();
      items.push({
        title: e272.open
          ? "關閉課堂十分位距比（目前 " + e272.numberText + "）"
          : "開啟課堂十分位距比（大圖依 x 分低半與高半，各算十分位距散布（組內殘差排好後 P90 減 P10，只看中間八成），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e272.numberText + "，" + e272.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "idr-toggle",
        hay: "idr interdecile range 十分位距 P10 P90 中間八成 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f65"
      });
      items.push({
        title: "清除十分位距比練習成績（" + e272.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "idr-clear",
        hay: "idr interdecile range 十分位距 P10 P90 組內 清除 成績 練習 clear shift+ctrl+alt+f65"
      });
    }
    /* homepage-round271：課堂四分位距比也搜得到（動作由第 271 輪 script 提供） */
    if (window.__homepage271IqrState) {
      var e271 = window.__homepage271IqrState();
      items.push({
        title: e271.open
          ? "關閉課堂四分位距比（目前 " + e271.numberText + "）"
          : "開啟課堂四分位距比（大圖依 x 分低半與高半，各算四分位距散布（組內殘差排好後 Q3 減 Q1，只看中間一半），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e271.numberText + "，" + e271.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "iqr-toggle",
        hay: "iqr interquartile range 四分位距 Q1 Q3 中間一半 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f64"
      });
      items.push({
        title: "清除四分位距比練習成績（" + e271.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "iqr-clear",
        hay: "iqr interquartile range 四分位距 Q1 Q3 組內 清除 成績 練習 clear shift+ctrl+alt+f64"
      });
    }
    /* homepage-round270：課堂標準差比也搜得到（動作由第 270 輪 script 提供） */
    if (window.__homepage270SdrState) {
      var e270 = window.__homepage270SdrState();
      items.push({
        title: e270.open
          ? "關閉課堂標準差比（目前 " + e270.numberText + "）"
          : "開啟課堂標準差比（大圖依 x 分低半與高半，各算標準差散布（組內殘差離組內平均的偏差平方平均再開根號），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e270.numberText + "，" + e270.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "sdr-toggle",
        hay: "sd standard deviation 標準差 平方 開根號 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f63"
      });
      items.push({
        title: "清除標準差比練習成績（" + e270.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "sdr-clear",
        hay: "sd standard deviation 標準差 平方 開根號 組內 清除 成績 練習 clear shift+ctrl+alt+f63"
      });
    }
    /* homepage-round269：課堂極差比也搜得到（動作由第 269 輪 script 提供） */
    if (window.__homepage269RngState) {
      var e269 = window.__homepage269RngState();
      items.push({
        title: e269.open
          ? "關閉課堂極差比（目前 " + e269.numberText + "）"
          : "開啟課堂極差比（大圖依 x 分低半與高半，各算極差散布（組內離組內平均的偏差平方開根號殘差，中間的完全不算），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e269.numberText + "，" + e269.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "rng-toggle",
        hay: "range 極差 最大減最小 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f62"
      });
      items.push({
        title: "清除極差比練習成績（" + e269.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "rng-clear",
        hay: "range 極差 最大減最小 組內 清除 成績 練習 clear shift+ctrl+alt+f62"
      });
    }
    /* homepage-round268：課堂平均絕對偏差比（AAD 估計）也搜得到（動作由第 268 輪 script 提供） */
    if (window.__homepage268AadState) {
      var e268 = window.__homepage268AadState();
      items.push({
        title: e268.open
          ? "關閉課堂平均絕對偏差比（AAD 估計）（目前 " + e268.numberText + "）"
          : "開啟課堂平均絕對偏差比（AAD 估計）（大圖依 x 分低半與高半，各算 AAD 散布（離組內平均的絕對偏差全部平均乘 1.2533），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e268.numberText + "，" + e268.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "aad-toggle",
        hay: "aad aad mean absolute deviation 平均絕對偏差 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f61"
      });
      items.push({
        title: "清除平均絕對偏差比（AAD 估計）練習成績（" + e268.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "aad-clear",
        hay: "aad aad mean absolute deviation 平均絕對偏差 組內 清除 成績 練習 clear shift+ctrl+alt+f61"
      });
    }
    /* homepage-round267：課堂配對距離中位數比（Shamos 估計）也搜得到（動作由第 267 輪 script 提供） */
    if (window.__homepage267ShamosState) {
      var e267 = window.__homepage267ShamosState();
      items.push({
        title: e267.open
          ? "關閉課堂配對距離中位數比（Shamos 估計）（目前 " + e267.numberText + "）"
          : "開啟課堂配對距離中位數比（Shamos 估計）（大圖依 x 分低半與高半，各算 Shamos 穩健散布（組內兩兩距離排好取中位數乘 1.0483），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e267.numberText + "，" + e267.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "shamos-toggle",
        hay: "shamos shamos pairwise distance median 配對距離中位數 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f60"
      });
      items.push({
        title: "清除配對距離中位數比（Shamos 估計）練習成績（" + e267.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "shamos-clear",
        hay: "shamos shamos pairwise distance median 配對距離中位數 組內 清除 成績 練習 clear shift+ctrl+alt+f60"
      });
    }
    /* homepage-round266：課堂中位數絕對偏差比（MAD 估計）也搜得到（動作由第 266 輪 script 提供） */
    if (window.__homepage266MadState) {
      var e266 = window.__homepage266MadState();
      items.push({
        title: e266.open
          ? "關閉課堂中位數絕對偏差比（MAD 估計）（目前 " + e266.numberText + "）"
          : "開啟課堂中位數絕對偏差比（MAD 估計）（大圖依 x 分低半與高半，各算 MAD 穩健散布（離組內中位數中心的絕對偏差、再取中位數），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e266.numberText + "，" + e266.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "mad-toggle",
        hay: "mad median absolute deviation 中位數絕對偏差 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f58"
      });
      items.push({
        title: "清除中位數絕對偏差比（MAD 估計）練習成績（" + e266.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "mad-clear",
        hay: "mad median absolute deviation 中位數絕對偏差 組內 清除 成績 練習 clear shift+ctrl+alt+f58"
      });
    }
    /* homepage-round265：課堂雙中位數散布比（Sn 估計）也搜得到（動作由第 265 輪 script 提供） */
    if (window.__homepage265SnState) {
      var e265 = window.__homepage265SnState();
      items.push({
        title: e265.open
          ? "關閉課堂雙中位數散布比（Sn 估計）（目前 " + e265.numberText + "）"
          : "開啟課堂雙中位數散布比（Sn 估計）（大圖依 x 分低半與高半，各算 Sn 穩健散布（每個殘差到同組距離的中位數、再取中位數），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e265.numberText + "，" + e265.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "sn-toggle",
        hay: "sn rousseeuw croux 雙中位數散布 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f58"
      });
      items.push({
        title: "清除雙中位數散布比（Sn 估計）練習成績（" + e265.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "sn-clear",
        hay: "sn rousseeuw croux 雙中位數散布 組內 清除 成績 練習 clear shift+ctrl+alt+f58"
      });
    }
    /* homepage-round264：課堂穩健散布比（Qn 估計）也搜得到（動作由第 264 輪 script 提供） */
    if (window.__homepage264QnState) {
      var e264 = window.__homepage264QnState();
      items.push({
        title: e264.open
          ? "關閉課堂穩健散布比（Qn 估計）（目前 " + e264.numberText + "）"
          : "開啟課堂穩健散布比（Qn 估計）（大圖依 x 分低半與高半，各算組內殘差兩兩距離排好後取第 k 小的 Qn 穩健散布，比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e264.numberText + "，" + e264.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "qn-toggle",
        hay: "qn rousseeuw croux 穩健散布 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f56"
      });
      items.push({
        title: "清除穩健散布比（Qn 估計）練習成績（" + e264.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "qn-clear",
        hay: "qn rousseeuw croux 穩健散布 組內 清除 成績 練習 clear shift+ctrl+alt+f56"
      });
    }
    /* homepage-round263：課堂組內配對距離比（Gini 平均差）也搜得到（動作由第 263 輪 script 提供） */
    if (window.__homepage263GmState) {
      var e263 = window.__homepage263GmState();
      items.push({
        title: e263.open
          ? "關閉課堂組內配對距離比（Gini 平均差）（目前 " + e263.numberText + "）"
          : "開啟課堂組內配對距離比（Gini 平均差）（大圖依 x 分低半與高半，各算組內殘差兩兩距離平均，比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，目前 " +
            e263.numberText + "，" + e263.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "gm-toggle",
        hay: "gini mean difference 配對距離 組內 散布 寬窄 比值 顯著 p值 迴歸 統計 數學 ctrl+alt+f56"
      });
      items.push({
        title: "清除組內配對距離比（Gini 平均差）練習成績（" + e263.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "gm-clear",
        hay: "gini mean difference 配對距離 組內 清除 成績 練習 clear shift+ctrl+alt+f56"
      });
    }
    /* homepage-round262：課堂位移估計（Hodges-Lehmann）也搜得到（動作由第 262 輪 script 提供） */
    if (window.__homepage262HlState) {
      var e262 = window.__homepage262HlState();
      items.push({
        title: e262.open
          ? "關閉課堂位移估計（Hodges-Lehmann）（目前 " + e262.numberText + "）"
          : "開啟課堂位移估計（Hodges-Lehmann）（大圖依 x 分低半與高半，把高半減低半的全部配對差取中位數當位移 Δ，p 小於 0.05 才說位移明顯，目前 " +
            e262.numberText + "，" + e262.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "hl-toggle",
        hay: "hodges lehmann shift 位移 估計 中位數 配對差 差距 位置 顯著 p值 迴歸 統計 數學 ctrl+alt+f55"
      });
      items.push({
        title: "清除位移估計（Hodges-Lehmann）練習成績（" + e262.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "hl-clear",
        hay: "hodges lehmann shift 位移 估計 清除 成績 練習 clear shift+ctrl+alt+f55"
      });
    }
    /* homepage-round261：課堂相對效應檢定（Brunner-Munzel）也搜得到（動作由第 261 輪 script 提供） */
    if (window.__homepage261BmState) {
      var e261 = window.__homepage261BmState();
      items.push({
        title: e261.open
          ? "關閉課堂相對效應檢定（Brunner-Munzel）（目前 " + e261.numberText + "）"
          : "開啟課堂相對效應檢定（Brunner-Munzel）（大圖依 x 分低半與高半，把低半與高半殘差兩兩配對，算低半較小的相對效應 θ，p 小於 0.05 才說分布明顯不同，目前 " +
            e261.numberText + "，" + e261.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "bm-toggle",
        hay: "brunner munzel relative effect 相對效應 檢定 分布 低半 高半 配對 機率 顯著 p值 迴歸 統計 數學 ctrl+alt+f54"
      });
      items.push({
        title: "清除相對效應檢定（Brunner-Munzel）練習成績（" + e261.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "bm-clear",
        hay: "brunner munzel relative effect 相對效應 檢定 清除 成績 練習 clear shift+ctrl+alt+f54"
      });
    }    /* homepage-round260：課堂 Rosenbaum 極端個數檢定也搜得到（動作由第 260 輪 script 提供） */
    if (window.__homepage260RosState) {
      var e260 = window.__homepage260RosState();
      items.push({
        title: e260.open
          ? "關閉課堂 Rosenbaum 極端個數檢定（目前 " + e260.numberText + "）"
          : "開啟課堂 Rosenbaum 極端個數檢定（大圖依 x 分低半與高半，只數超出對方範圍的極端個數 Q，p 小於 0.05 才說分布明顯不同，目前 " +
            e260.numberText + "，" + e260.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "ros-toggle",
        hay: "rosenbaum extreme count 極端個數 檢定 分布 低半 高半 範圍 重疊 顯著 p值 迴歸 統計 數學 ctrl+alt+f53"
      });
      items.push({
        title: "清除 Rosenbaum 極端個數檢定練習成績（" + e260.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "ros-clear",
        hay: "rosenbaum extreme count 極端個數 檢定 清除 成績 練習 clear shift+ctrl+alt+f53"
      });
    }
    /* homepage-round259：課堂最小生成樹跨組邊檢定也搜得到（動作由第 259 輪 script 提供） */
    if (window.__homepage259MstState) {
      var e259 = window.__homepage259MstState();
      items.push({
        title: e259.open
          ? "關閉課堂最小生成樹跨組邊檢定（目前 " + e259.numberText + "）"
          : "開啟課堂最小生成樹跨組邊檢定（大圖依 x 分低半與高半，把全部殘差用總長度最短的樹連起來，數連接兩組的跨組邊 C，p 小於 0.05 才說分布明顯不同，目前 " +
            e259.numberText + "，" + e259.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "mst-toggle",
        hay: "friedman rafsky mst minimum spanning tree 最小生成樹 跨組邊 檢定 分布 低半 高半 散布 顯著 p值 迴歸 統計 數學 ctrl+alt+f52"
      });
      items.push({
        title: "清除最小生成樹跨組邊檢定練習成績（" + e259.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "mst-clear",
        hay: "friedman rafsky mst minimum spanning tree 最小生成樹 跨組邊 檢定 清除 成績 練習 clear shift+ctrl+alt+f52"
      });
    }
    /* homepage-round258：課堂最近鄰同組檢定也搜得到（動作由第 258 輪 script 提供） */
    if (window.__homepage258NnState) {
      var e258 = window.__homepage258NnState();
      items.push({
        title: e258.open
          ? "關閉課堂最近鄰同組檢定（目前 " + e258.numberText + "）"
          : "開啟課堂最近鄰同組檢定（大圖依 x 分低半與高半，每個殘差只看最近的那個是不是同組，同組記 1 加起來是 T，p 小於 0.05 才說分布明顯不同，目前 " +
            e258.numberText + "，" + e258.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "nn-toggle",
        hay: "nearest neighbor schilling 最近鄰 同組 檢定 分布 低半 高半 散布 顯著 p值 迴歸 統計 數學 ctrl+alt+f51"
      });
      items.push({
        title: "清除最近鄰同組檢定練習成績（" + e258.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "nn-clear",
        hay: "nearest neighbor schilling 最近鄰 同組 檢定 清除 成績 練習 clear shift+ctrl+alt+f51"
      });
    }
    /* homepage-round257：課堂 MMD 檢定也搜得到（動作由第 257 輪 script 提供） */
    if (window.__homepage257MmdState) {
      var e257 = window.__homepage257MmdState();
      items.push({
        title: e257.open
          ? "關閉課堂 MMD 檢定（目前 " + e257.numberText + "）"
          : "開啟課堂 MMD 檢定（大圖依 x 分低半與高半，先用高斯核把殘差距離換成 0 到 1 的相似度，MMD²＝低半組內平均相似＋高半組內平均相似－2×跨組平均相似，p 小於 0.05 才說分布明顯不同，目前 " +
            e257.numberText + "，" + e257.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "mmd-toggle",
        hay: "mmd maximum mean discrepancy 最大平均差距 核 高斯 相似度 檢定 分布 低半 高半 散布 顯著 p值 迴歸 統計 數學 ctrl+alt+f50"
      });
      items.push({
        title: "清除 MMD 檢定練習成績（" + e257.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "mmd-clear",
        hay: "mmd maximum mean discrepancy 最大平均差距 檢定 清除 成績 練習 clear shift+ctrl+alt+f50"
      });
    }
    /* homepage-round256：課堂能量距離檢定也搜得到（動作由第 256 輪 script 提供） */
    if (window.__homepage256EngState) {
      var e255 = window.__homepage256EngState();
      items.push({
        title: e255.open
          ? "關閉課堂能量距離檢定（目前 " + e255.numberText + "）"
          : "開啟課堂能量距離檢定（大圖依 x 分低半與高半，E＝2×跨組平均距離－兩組組內平均距離，p 小於 0.05 才說分布明顯不同，目前 " +
            e255.numberText + "，" + e255.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "eng-toggle",
        hay: "energy distance 能量 距離 檢定 分布 跨組 組內 低半 高半 散布 顯著 p值 迴歸 統計 數學 ctrl+alt+f49"
      });
      items.push({
        title: "清除能量距離檢定練習成績（" + e255.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "eng-clear",
        hay: "energy distance 能量 距離 檢定 清除 成績 練習 clear shift+ctrl+alt+f49"
      });
    }
    /* homepage-round255：課堂 BWS 檢定也搜得到（動作由第 255 輪 script 提供） */
    if (window.__homepage255BwsState) {
      var e254 = window.__homepage255BwsState();
      items.push({
        title: e254.open
          ? "關閉課堂 BWS 檢定（目前 " + e254.numberText + "）"
          : "開啟課堂 BWS 檢定（大圖依 x 分低半與高半，兩組殘差混排排名次，名次偏離均勻混排位置的差距平方用 t(1-t) 加權、尾巴放大，平均成 B，p 小於 0.05 才說分布明顯不同，目前 " +
            e254.numberText + "，" + e254.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "bws-toggle",
        hay: "bws baumgartner weiss schindler 檢定 分布 名次 尾巴 加權 低半 高半 散布 顯著 p值 臨界值 迴歸 統計 數學 ctrl+alt+f48"
      });
      items.push({
        title: "清除 BWS 檢定練習成績（" + e254.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "bws-clear",
        hay: "bws baumgartner weiss schindler 檢定 清除 成績 練習 clear shift+ctrl+alt+f48"
      });
    }
    /* homepage-round254：課堂 Moses 極端反應檢定也搜得到（動作由第 254 輪 script 提供） */
    if (window.__homepage254MoState) {
      var e253 = window.__homepage254MoState();
      items.push({
        title: e253.open
          ? "關閉課堂 Moses 極端反應檢定（目前 " + e253.numberText + "）"
          : "開啟課堂 Moses 極端反應檢定（大圖依 x 分低半與高半，兩組殘差混排排名次，只看高半最小名次到最大名次的跨度，跨度大到 p 小於 0.05 才說高半明顯比較極端，目前 " +
            e253.numberText + "，" + e253.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "mo-toggle",
        hay: "moses extreme reactions 極端 反應 檢定 分組 低半 高半 名次 跨度 散布 顯著 p值 臨界值 迴歸 統計 數學 ctrl+alt+f47"
      });
      items.push({
        title: "清除 Moses 極端反應檢定練習成績（" + e253.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "mo-clear",
        hay: "moses extreme reactions 極端 反應 檢定 清除 成績 練習 clear shift+ctrl+alt+f47"
      });
    }
    /* homepage-round253：課堂 Wald-Wolfowitz 連串檢定也搜得到（動作由第 253 輪 script 提供） */
    if (window.__homepage253WwState) {
      var e252 = window.__homepage253WwState();
      items.push({
        title: e252.open
          ? "關閉課堂 Wald-Wolfowitz 連串檢定（目前 " + e252.numberText + "）"
          : "開啟課堂 Wald-Wolfowitz 連串檢定（大圖依 x 分低半與高半，兩組殘差混排由小到大只數低高交錯的連串段數，連串太少、z 小於臨界值才說兩邊分布明顯不同，目前 " +
            e252.numberText + "，" + e252.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "ww-toggle",
        hay: "wald wolfowitz runs 連串 檢定 分組 低半 高半 混排 交錯 段數 分布 顯著 p值 臨界值 迴歸 統計 數學 ctrl+alt+f46"
      });
      items.push({
        title: "清除 Wald-Wolfowitz 連串檢定練習成績（" + e252.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "ww-clear",
        hay: "wald wolfowitz runs 連串 檢定 清除 成績 練習 clear shift+ctrl+alt+f46"
      });
    }
    /* homepage-round252：課堂 Watson U² 檢定也搜得到（動作由第 252 輪 script 提供） */
    if (window.__homepage252WatState) {
      var e251 = window.__homepage252WatState();
      items.push({
        title: e251.open
          ? "關閉課堂 Watson U² 檢定（目前 " + e251.numberText + "）"
          : "開啟課堂 Watson U² 檢定（大圖依 x 分低半與高半，兩組殘差各畫累積比例階梯，每一處差距先扣平均差距、平方加總縮放成 U²，U² 超過臨界值才說兩邊分布明顯不同，目前 " +
            e251.numberText + "，" + e251.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "wat-toggle",
        hay: "watson u2 檢定 分組 低半 高半 累積比例 階梯 中心化 平均差距 平方 起伏 分布 顯著 p值 臨界值 迴歸 統計 數學 ctrl+alt+f45"
      });
      items.push({
        title: "清除 Watson U² 檢定練習成績（" + e251.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "wat-clear",
        hay: "watson u2 檢定 清除 成績 練習 clear shift+ctrl+alt+f45"
      });
    }
    /* homepage-round251：課堂 Anderson-Darling 檢定也搜得到（動作由第 251 輪 script 提供） */
    if (window.__homepage251AdState) {
      var e250 = window.__homepage251AdState();
      items.push({
        title: e250.open
          ? "關閉課堂 Anderson-Darling 檢定（目前 " + e250.numberText + "）"
          : "開啟課堂 Anderson-Darling 檢定（大圖依 x 分低半與高半，兩組殘差各畫累積比例階梯，每一處差距平方乘尾巴權重加總縮放成 A²，兩端權重最大，A² 超過臨界值才說兩邊分布明顯不同，目前 " +
            e250.numberText + "，" + e250.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "ad-toggle",
        hay: "anderson darling 檢定 分組 低半 高半 累積比例 階梯 平方 權重 尾巴 分布 顯著 p值 臨界值 迴歸 統計 數學 ctrl+alt+f44"
      });
      items.push({
        title: "清除 Anderson-Darling 檢定練習成績（" + e250.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "ad-clear",
        hay: "anderson darling 檢定 清除 成績 練習 clear shift+ctrl+alt+f44"
      });
    }
    /* homepage-round250：課堂 Cramér-von Mises 檢定也搜得到（動作由第 250 輪 script 提供） */
    if (window.__homepage250CvmState) {
      var e249 = window.__homepage250CvmState();
      items.push({
        title: e249.open
          ? "關閉課堂 Cramér-von Mises 檢定（目前 " + e249.numberText + "）"
          : "開啟課堂 Cramér-von Mises 檢定（大圖依 x 分低半與高半，兩組殘差各畫累積比例階梯，每一處差距平方加總縮放成 W²，W² 超過臨界值才說兩邊分布明顯不同，目前 " +
            e249.numberText + "，" + e249.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "cvm-toggle",
        hay: "cramer von mises cramér 檢定 分組 低半 高半 累積比例 階梯 平方 加總 分布 顯著 p值 臨界值 迴歸 統計 數學 ctrl+alt+f43"
      });
      items.push({
        title: "清除 Cramér-von Mises 檢定練習成績（" + e249.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "cvm-clear",
        hay: "cramer von mises cramér 檢定 清除 成績 練習 clear shift+ctrl+alt+f43"
      });
    }
    /* homepage-round249：課堂 Kuiper 檢定也搜得到（動作由第 249 輪 script 提供） */
    if (window.__homepage249KpState) {
      var e248 = window.__homepage249KpState();
      items.push({
        title: e248.open
          ? "關閉課堂 Kuiper 檢定（目前 " + e248.numberText + "）"
          : "開啟課堂 Kuiper 檢定（大圖依 x 分低半與高半，兩組殘差各畫累積比例階梯，V 是兩個方向最大差距 D+ 加 D-，對兩端尾巴也敏感，V 超過臨界值才說兩邊分布明顯不同，目前 " +
            e248.numberText + "，" + e248.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "kp-toggle",
        hay: "kuiper 檢定 分組 低半 高半 累積比例 階梯 兩個方向 尾巴 分布 顯著 p值 臨界值 迴歸 統計 數學 ctrl+alt+f42"
      });
      items.push({
        title: "清除 Kuiper 檢定練習成績（" + e248.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "kp-clear",
        hay: "kuiper 檢定 清除 成績 練習 clear shift+ctrl+alt+f42"
      });
    }
    /* homepage-round248：課堂 Kolmogorov-Smirnov 檢定也搜得到（動作由第 248 輪 script 提供） */
    if (window.__homepage248KsState) {
      var e247 = window.__homepage248KsState();
      items.push({
        title: e247.open
          ? "關閉課堂 Kolmogorov-Smirnov 檢定（目前 " + e247.numberText + "）"
          : "開啟課堂 Kolmogorov-Smirnov 檢定（大圖依 x 分低半與高半，兩組殘差各畫累積比例階梯，D 是兩條階梯的最大垂直差距，D 超過臨界值才說兩邊分布明顯不同，目前 " +
            e247.numberText + "，" + e247.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "ks-toggle",
        hay: "kolmogorov smirnov ks 檢定 分組 低半 高半 累積比例 階梯 最大差距 分布 顯著 p值 臨界值 迴歸 統計 數學 ctrl+alt+f41"
      });
      items.push({
        title: "清除 Kolmogorov-Smirnov 檢定練習成績（" + e247.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "ks-clear",
        hay: "kolmogorov smirnov ks 檢定 清除 成績 練習 clear shift+ctrl+alt+f41"
      });
    }
    /* homepage-round247：課堂 Terry-Hoeffding 檢定也搜得到（動作由第 247 輪 script 提供） */
    if (window.__homepage247ThState) {
      var e246 = window.__homepage247ThState();
      items.push({
        title: e246.open
          ? "關閉課堂 Terry-Hoeffding 檢定（目前 " + e246.numberText + "）"
          : "開啟課堂 Terry-Hoeffding 檢定（大圖依 x 分低半與高半，殘差混排排名次，名次換成常態順序統計量的期望值分數、高半分數和換成 z，|z| 超過 z 臨界值 1.96 才說兩邊位置明顯不同，目前 " +
            e246.numberText + "，" + e246.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "th-toggle",
        hay: "terry hoeffding fisher-yates 檢定 分組 低半 高半 名次 常態分數 期望值 順序統計量 位置 顯著 p值 臨界值 迴歸 統計 數學 ctrl+alt+f40"
      });
      items.push({
        title: "清除 Terry-Hoeffding 檢定練習成績（" + e246.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "th-clear",
        hay: "terry hoeffding 檢定 清除 成績 練習 clear shift+ctrl+alt+f40"
      });
    }
    /* homepage-round246：課堂中位數檢定也搜得到（動作由第 246 輪 script 提供） */
    if (window.__homepage246MdState) {
      var e245 = window.__homepage246MdState();
      items.push({
        title: e245.open
          ? "關閉課堂中位數檢定（目前 " + e245.numberText + "）"
          : "開啟課堂中位數檢定（大圖依 x 分低半與高半，殘差混在一起算共同中位數，只看在共同中位數上面還是下面、高半分數和換成卡方，卡方超過臨界值 3.84 才說兩邊位置明顯不同，目前 " +
            e245.numberText + "，" + e245.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "md-toggle",
        hay: "median 中位數 檢定 分組 低半 高半 共同中位數 上面 下面 位置 顯著 p值 臨界值 迴歸 統計 數學 ctrl+alt+f39"
      });
      items.push({
        title: "清除中位數檢定練習成績（" + e245.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "md-clear",
        hay: "median 中位數 檢定 清除 成績 練習 clear shift+ctrl+alt+f39"
      });
    }
    /* homepage-round245：課堂 Wilcoxon 名次和檢定也搜得到（動作由第 245 輪 script 提供） */
    if (window.__homepage245MwState) {
      var e244 = window.__homepage245MwState();
      items.push({
        title: e244.open
          ? "關閉課堂 Wilcoxon 名次和檢定（目前 " + e244.numberText + "）"
          : "開啟課堂 Wilcoxon 名次和檢定（大圖依 x 分低半與高半，殘差對齊組中位數後混排排名次，分數就是名次本身、高半名次和換成 z，|z| 超過 z 臨界值 1.96 才說兩邊位置明顯不同，目前 " +
            e244.numberText + "，" + e244.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "mw-toggle",
        hay: "wilcoxon mann-whitney 名次和 檢定 分組 低半 高半 名次 位置 中位數 對齊 顯著 p值 臨界值 迴歸 統計 數學 ctrl+alt+f38"
      });
      items.push({
        title: "清除 Wilcoxon 名次和檢定練習成績（" + e244.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "mw-clear",
        hay: "wilcoxon mann-whitney 名次和 檢定 清除 成績 練習 clear shift+ctrl+alt+f38"
      });
    }
    /* homepage-round244：課堂 Savage 指數分數檢定也搜得到（動作由第 244 輪 script 提供） */
    if (window.__homepage244SvState) {
      var e243 = window.__homepage244SvState();
      items.push({
        title: e243.open
          ? "關閉課堂 Savage 指數分數檢定（目前 " + e243.numberText + "）"
          : "開啟課堂 Savage 指數分數檢定（大圖依 x 分低半與高半，殘差對齊組中位數後混排排名次，名次換成指數分數、高半分數和換成 z，|z| 超過 z 臨界值 1.96 才說兩邊位置明顯不同，目前 " +
            e243.numberText + "，" + e243.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "sv-toggle",
        hay: "savage 指數分數 檢定 分組 低半 高半 名次 位置 中位數 對齊 右尾 指數分布 顯著 p值 臨界值 迴歸 統計 數學 ctrl+alt+f37"
      });
      items.push({
        title: "清除 Savage 指數分數檢定練習成績（" + e243.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "sv-clear",
        hay: "savage 指數分數 檢定 清除 成績 練習 clear shift+ctrl+alt+f37"
      });
    }
    /* homepage-round243：課堂 van der Waerden 常態分數檢定也搜得到（動作由第 243 輪 script 提供） */
    if (window.__homepage243VwState) {
      var e242 = window.__homepage243VwState();
      items.push({
        title: e242.open
          ? "關閉課堂 van der Waerden 常態分數檢定（目前 " + e242.numberText + "）"
          : "開啟課堂 van der Waerden 常態分數檢定（大圖依 x 分低半與高半，殘差對齊組中位數後混排排名次，名次換成常態分數、高半分數和換成 z，|z| 超過 z 臨界值 1.96 才說兩邊位置明顯不同，目前 " +
            e242.numberText + "，" + e242.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "vw-toggle",
        hay: "van der waerden 常態分數 檢定 分組 低半 高半 名次 位置 中位數 對齊 顯著 p值 臨界值 迴歸 統計 數學 ctrl+alt+f36"
      });
      items.push({
        title: "清除 van der Waerden 常態分數檢定練習成績（" + e242.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "vw-clear",
        hay: "van der waerden 常態分數 檢定 清除 成績 練習 clear shift+ctrl+alt+f36"
      });
    }
    /* homepage-round242：課堂 Neuhäuser 最大值檢定也搜得到（動作由第 242 輪 script 提供） */
    if (window.__homepage242NhState) {
      var e241 = window.__homepage242NhState();
      items.push({
        title: e241.open
          ? "關閉課堂 Neuhäuser 最大值檢定（目前 " + e241.numberText + "）"
          : "開啟課堂 Neuhäuser 最大值檢定（大圖依 x 分低半與高半，殘差對齊組中位數後混排排名次，位置 z 和散布 z 只取絕對值比較大的那個當 M，M 超過最大值臨界值 2.24 才說兩邊位置或散布明顯不同，目前 " +
            e241.numberText + "，" + e241.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "nh-toggle",
        hay: "van der waerden 常態分數 檢定 分組 低半 高半 名次 位置 中位數 對齊 顯著 p值 臨界值 迴歸 統計 數學 ctrl+alt+f36"
      });
      items.push({
        title: "清除 Neuhäuser 最大值檢定練習成績（" + e241.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "nh-clear",
        hay: "van der waerden 常態分數 檢定 清除 成績 練習 clear shift+ctrl+alt+f36"
      });
    }
    /* homepage-round241：課堂 Cucconi 檢定也搜得到（動作由第 241 輪 script 提供） */
    if (window.__homepage241CcState) {
      var e240 = window.__homepage241CcState();
      items.push({
        title: e240.open
          ? "關閉課堂 Cucconi 檢定（目前 " + e240.numberText + "）"
          : "開啟課堂 Cucconi 檢定（大圖依 x 分低半與高半，殘差對齊組中位數後混排排名次，名次平方 z 和反向名次平方 z 依相關係數合併成 C，C 超過卡方臨界值 5.99 才說兩邊位置或散布明顯不同，目前 " +
            e240.numberText + "，" + e240.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "cc-toggle",
        hay: "cucconi 檢定 分組 低半 高半 名次 名次平方 反向 位置 散布 相關係數 中位數 對齊 卡方 異質變異 顯著 p值 臨界值 迴歸 統計 數學 ctrl+alt+f34"
      });
      items.push({
        title: "清除 Cucconi 檢定練習成績（" + e240.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "cc-clear",
        hay: "cucconi 檢定 清除 成績 練習 clear shift+ctrl+alt+f34"
      });
    }
    /* homepage-round240：課堂 Lepage 檢定也搜得到（動作由第 240 輪 script 提供） */
    if (window.__homepage240LgState) {
      var e239 = window.__homepage240LgState();
      items.push({
        title: e239.open
          ? "關閉課堂 Lepage 檢定（目前 " + e239.numberText + "）"
          : "開啟課堂 Lepage 檢定（大圖依 x 分低半與高半，殘差對齊組中位數後混排排名次，位置 z 平方加散布 z 平方等於 D，D 超過卡方臨界值 5.99 才說兩邊位置或散布明顯不同，目前 " +
            e239.numberText + "，" + e239.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "lg-toggle",
        hay: "lepage 檢定 分組 低半 高半 名次 位置 散布 wilcoxon ansari bradley 中位數 對齊 卡方 異質變異 顯著 p值 臨界值 迴歸 統計 數學 ctrl+alt+f33"
      });
      items.push({
        title: "清除 Lepage 檢定練習成績（" + e239.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "lg-clear",
        hay: "lepage 檢定 清除 成績 練習 clear shift+ctrl+alt+f33"
      });
    }
    /* homepage-round239：課堂 Klotz 檢定也搜得到（動作由第 239 輪 script 提供） */
    if (window.__homepage239KlState) {
      var e238 = window.__homepage239KlState();
      items.push({
        title: e238.open
          ? "關閉課堂 Klotz 檢定（目前 " + e238.numberText + "）"
          : "開啟課堂 Klotz 檢定（大圖依 x 分低半與高半，殘差對齊組中位數後混排排名次，名次換成常態分數再平方，平均常態分數平方越大散布越開，卡方超過臨界值 3.84 才說兩邊散布明顯不同，目前 " +
            e238.numberText + "，" + e238.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "kl-toggle",
        hay: "klotz 檢定 分組 低半 高半 名次 常態分數 平方 中位數 對齊 卡方 異質變異 散布 顯著 p值 臨界值 迴歸 統計 數學 ctrl+alt+f32"
      });
      items.push({
        title: "清除 Klotz 檢定練習成績（" + e238.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "kl-clear",
        hay: "klotz 檢定 清除 成績 練習 clear shift+ctrl+alt+f32"
      });
    }
    /* homepage-round238：課堂 Mood 檢定也搜得到（動作由第 238 輪 script 提供） */
    if (window.__homepage238MdState) {
      var e237 = window.__homepage238MdState();
      items.push({
        title: e237.open
          ? "關閉課堂 Mood 檢定（目前 " + e237.numberText + "）"
          : "開啟課堂 Mood 檢定（大圖依 x 分低半與高半，殘差對齊組中位數後混排排名次，名次離中間名次越遠平方越大，平均平方越大散布越開，卡方超過臨界值 3.84 才說兩邊散布明顯不同，目前 " +
            e237.numberText + "，" + e237.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "md-toggle",
        hay: "mood 檢定 分組 低半 高半 名次 中心 平方 中位數 對齊 卡方 異質變異 散布 顯著 p值 臨界值 迴歸 統計 數學 ctrl+alt+f31"
      });
      items.push({
        title: "清除 Mood 檢定練習成績（" + e237.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "md-clear",
        hay: "mood 檢定 清除 成績 練習 clear shift+ctrl+alt+f31"
      });
    }
    /* homepage-round237：課堂 Ansari-Bradley 檢定也搜得到（動作由第 237 輪 script 提供） */
    if (window.__homepage237AbState) {
      var e236 = window.__homepage237AbState();
      items.push({
        title: e236.open
          ? "關閉課堂 Ansari-Bradley 檢定（目前 " + e236.numberText + "）"
          : "開啟課堂 Ansari-Bradley 檢定（大圖依 x 分低半與高半，殘差對齊組中位數後混排給兩端分數、最小和最大都 1 分，平均分數越小散布越開，卡方超過臨界值 3.84 才說兩邊散布明顯不同，目前 " +
            e236.numberText + "，" + e236.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "ab-toggle",
        hay: "ansari bradley 檢定 分組 低半 高半 兩端 分數 中位數 對齊 卡方 異質變異 散布 顯著 p值 臨界值 迴歸 統計 數學 ctrl+alt+f30"
      });
      items.push({
        title: "清除 Ansari-Bradley 檢定練習成績（" + e236.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "ab-clear",
        hay: "ansari bradley 檢定 清除 成績 練習 clear shift+ctrl+alt+f30"
      });
    }
    /* homepage-round236：課堂 Siegel-Tukey 檢定也搜得到（動作由第 236 輪 script 提供） */
    if (window.__homepage236StState) {
      var e235 = window.__homepage236StState();
      items.push({
        title: e235.open
          ? "關閉課堂 Siegel-Tukey 檢定（目前 " + e235.numberText + "）"
          : "開啟課堂 Siegel-Tukey 檢定（大圖依 x 分低半與高半，殘差對齊組中位數後混排從兩端輪流給名次，平均名次越小散布越開，卡方超過臨界值 3.84 才說兩邊散布明顯不同，目前 " +
            e235.numberText + "，" + e235.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "st-toggle",
        hay: "siegel tukey 檢定 分組 低半 高半 兩端 名次 中位數 對齊 卡方 異質變異 散布 顯著 p值 臨界值 迴歸 統計 數學 ctrl+alt+f29"
      });
      items.push({
        title: "清除 Siegel-Tukey 檢定練習成績（" + e235.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "st-clear",
        hay: "siegel tukey 檢定 清除 成績 練習 clear shift+ctrl+alt+f29"
      });
    }
    /* homepage-round235：課堂 Conover 平方名次檢定也搜得到（動作由第 235 輪 script 提供） */
    if (window.__homepage235CnState) {
      var e234 = window.__homepage235CnState();
      items.push({
        title: e234.open
          ? "關閉課堂 Conover 平方名次檢定（目前 " + e234.numberText + "）"
          : "開啟課堂 Conover 平方名次檢定（大圖依 x 分低半與高半，殘差離組中位數的距離排名次平方後比兩組平均平方名次，T 超過卡方臨界值 3.84 才說兩邊散布明顯不同，目前 " +
            e234.numberText + "，" + e234.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "cn-toggle",
        hay: "conover 平方名次 檢定 分組 低半 高半 名次 平方 中位數 距離 卡方 異質變異 散布 顯著 p值 臨界值 迴歸 統計 數學 ctrl+alt+f28"
      });
      items.push({
        title: "清除 Conover 平方名次檢定練習成績（" + e234.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "cn-clear",
        hay: "conover 平方名次 檢定 清除 成績 練習 clear shift+ctrl+alt+f28"
      });
    }
    /* homepage-round234：課堂 Fligner-Killeen 檢定也搜得到（動作由第 234 輪 script 提供） */
    if (window.__homepage234FkState) {
      var e233 = window.__homepage234FkState();
      items.push({
        title: e233.open
          ? "關閉課堂 Fligner-Killeen 檢定（目前 " + e233.numberText + "）"
          : "開啟課堂 Fligner-Killeen 檢定（大圖依 x 分低半與高半，殘差離組中位數的距離排名次換成分數比兩組平均分數，X² 超過卡方臨界值 3.84 才說兩邊散布明顯不同，目前 " +
            e233.numberText + "，" + e233.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "fk-toggle",
        hay: "fligner killeen 檢定 分組 低半 高半 名次 分數 中位數 距離 卡方 異質變異 散布 顯著 p值 臨界值 迴歸 統計 數學 ctrl+alt+f27"
      });
      items.push({
        title: "清除 Fligner-Killeen 檢定練習成績（" + e233.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "fk-clear",
        hay: "fligner killeen 檢定 清除 成績 練習 clear shift+ctrl+alt+f27"
      });
    }
    /* homepage-round233：課堂 Bartlett 檢定也搜得到（動作由第 233 輪 script 提供） */
    if (window.__homepage233BtlState) {
      var e232 = window.__homepage233BtlState();
      items.push({
        title: e232.open
          ? "關閉課堂 Bartlett 檢定（目前 " + e232.numberText + "）"
          : "開啟課堂 Bartlett 檢定（大圖依 x 分低半與高半，用對數比兩邊殘差變異數和合併變異數，T 超過卡方臨界值 3.84 才說兩邊散布明顯不同，目前 " +
            e232.numberText + "，" + e232.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "btl-toggle",
        hay: "bartlett 檢定 分組 低半 高半 變異數 對數 合併變異數 卡方 異質變異 散布 顯著 p值 臨界值 迴歸 統計 數學 ctrl+alt+f26"
      });
      items.push({
        title: "清除 Bartlett 檢定練習成績（" + e232.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "btl-clear",
        hay: "bartlett 檢定 清除 成績 練習 clear shift+ctrl+alt+f26"
      });
    }
    /* homepage-round232：課堂 Levene 檢定也搜得到（動作由第 232 輪 script 提供） */
    if (window.__homepage232LvnState) {
      var e231 = window.__homepage232LvnState();
      items.push({
        title: e231.open
          ? "關閉課堂 Levene 檢定（目前 " + e231.numberText + "）"
          : "開啟課堂 Levene 檢定（大圖依 x 分低半與高半，殘差離自己那組中位數的距離 z 兩邊平均差多少，F 超過 F 臨界值才說兩邊散布明顯不同，目前 " +
            e231.numberText + "，" + e231.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "lvn-toggle",
        hay: "levene 檢定 分組 低半 高半 中位數 距離 變異數分析 anova 異質變異 散布 顯著 p值 臨界值 迴歸 統計 數學 ctrl+alt+f25"
      });
      items.push({
        title: "清除 Levene 檢定練習成績（" + e231.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "lvn-clear",
        hay: "levene 檢定 清除 成績 練習 clear shift+ctrl+alt+f25"
      });
    }
    /* homepage-round231：課堂 Kendall tau 等級相關檢定也搜得到（動作由第 231 輪 script 提供） */
    if (window.__homepage231KenState) {
      var e230 = window.__homepage231KenState();
      items.push({
        title: e230.open
          ? "關閉課堂 Kendall tau 等級相關檢定（目前 " + e230.numberText + "）"
          : "開啟課堂 Kendall tau 等級相關檢定（大圖數配對同向還是反向，x 大的那個殘差絕對值是不是也比較大，x 越大散布有沒有越開，|z| 超過 z 臨界值才說有關，目前 " +
            e230.numberText + "，" + e230.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "ken-toggle",
        hay: "spearman 等級相關檢定 名次 等級 殘差絕對值 異質變異 散布 rs 顯著 p值 臨界值 迴歸 統計 數學 ctrl+alt+f24"
      });
      items.push({
        title: "清除 Kendall tau 等級相關檢定練習成績（" + e230.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "ken-clear",
        hay: "spearman 等級相關檢定 清除 成績 練習 clear shift+ctrl+alt+f24"
      });
    }
    /* homepage-round230：課堂 Spearman 等級相關檢定也搜得到（動作由第 231 輪 script 提供） */
    if (window.__homepage230SprState) {
      var e230 = window.__homepage230SprState();
      items.push({
        title: e230.open
          ? "關閉課堂 Spearman 等級相關檢定（目前 " + e230.numberText + "）"
          : "開啟課堂 Spearman 等級相關檢定（大圖看 x 名次和殘差絕對值名次會不會一起變大，x 越大散布有沒有越開，|t| 超過 t 臨界值才說有關，目前 " +
            e230.numberText + "，" + e230.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "spr-toggle",
        hay: "spearman 等級相關檢定 名次 等級 殘差絕對值 異質變異 散布 rs 顯著 p值 臨界值 迴歸 統計 數學 ctrl+alt+f23"
      });
      items.push({
        title: "清除 Spearman 等級相關檢定練習成績（" + e230.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "spr-clear",
        hay: "spearman 等級相關檢定 清除 成績 練習 clear shift+ctrl+alt+f23"
      });
    }
    /* homepage-round229：課堂 Goldfeld-Quandt 檢定也搜得到（動作由第 229 輪 script 提供） */
    if (window.__homepage229GqState) {
      var e229 = window.__homepage229GqState();
      items.push({
        title: e229.open
          ? "關閉課堂 Goldfeld-Quandt 檢定（目前 " + e229.numberText + "）"
          : "開啟課堂 Goldfeld-Quandt 檢定（大圖依 x 分低半與高半、比兩邊殘差均方，x 大的那邊散布有沒有明顯比較開，F 超過 F 臨界值才說有關，目前 " +
            e229.numberText + "，" + e229.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "gq-toggle",
        hay: "goldfeld quandt 檢定 分組 低半 高半 殘差均方 異質變異 散布 f值 顯著 p值 臨界值 迴歸 統計 數學 ctrl+alt+f22"
      });
      items.push({
        title: "清除 Goldfeld-Quandt 檢定練習成績（" + e229.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "gq-clear",
        hay: "goldfeld quandt 檢定 清除 成績 練習 clear shift+ctrl+alt+f22"
      });
    }
    /* homepage-round228：課堂 Park 檢定也搜得到（動作由第 228 輪 script 提供） */
    if (window.__homepage228ParkState) {
      var e228 = window.__homepage228ParkState();
      items.push({
        title: e228.open
          ? "關閉課堂 Park 檢定（目前 " + e228.numberText + "）"
          : "開啟課堂 Park 檢定（大圖看 ln(殘差平方) 會不會隨 ln(x) 變大或變小、散布不均，ln(殘差平方) 對 ln(x) 做輔助迴歸看斜率 t 值，|t| 超過 t 臨界值才說有關，目前 " +
            e228.numberText + "，" + e228.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "park-toggle",
        hay: "park 檢定 對數 殘差平方 異質變異 散布 輔助迴歸 斜率 t值 顯著 p值 臨界值 迴歸 統計 數學 ctrl+alt+f21"
      });
      items.push({
        title: "清除 Park 檢定練習成績（" + e228.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "park-clear",
        hay: "park 檢定 清除 成績 練習 clear shift+ctrl+alt+f21"
      });
    }
    /* homepage-round227：課堂 Glejser 檢定也搜得到（動作由第 227 輪 script 提供） */
    if (window.__homepage227GlejState) {
      var e227 = window.__homepage227GlejState();
      items.push({
        title: e227.open
          ? "關閉課堂 Glejser 檢定（目前 " + e227.numberText + "）"
          : "開啟課堂 Glejser 檢定（大圖看殘差絕對值會不會隨 x 變大或變小、散布不均，殘差絕對值對 x 做輔助迴歸看斜率 t 值，|t| 超過 t 臨界值才說有關，目前 " +
            e227.numberText + "，" + e227.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "glej-toggle",
        hay: "glejser 檢定 殘差絕對值 異質變異 散布 輔助迴歸 斜率 t值 顯著 p值 臨界值 迴歸 統計 數學 ctrl+alt+f20"
      });
      items.push({
        title: "清除 Glejser 檢定練習成績（" + e227.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "glej-clear",
        hay: "glejser 檢定 清除 成績 練習 clear shift+ctrl+alt+f20"
      });
    }
    /* homepage-round207：課堂調整後 R² 模型選擇也搜得到（動作由第 207 輪 script 提供） */
    if (window.__homepage207AdjState) {
      var e207 = window.__homepage207AdjState();
      items.push({
        title: e207.open
          ? "關閉課堂調整後 R² 模型選擇（目前 " + e207.numberText + "）"
          : "開啟課堂調整後 R² 模型選擇（大圖比較直線和曲線模型、R² 扣完參數罰分後誰比較大，目前 " +
            e207.numberText + "，" + e207.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "adj-toggle",
        hay: "調整後r2 adjr2 adjusted 模型選擇 參數罰分 直線 曲線 迴歸 統計 數學 ctrl+alt+numpad0"
      });
      items.push({
        title: "清除調整後 R² 模型選擇練習成績（" + e207.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "adj-clear",
        hay: "調整後r2 adjr2 模型選擇 清除 成績 練習 clear score shift+ctrl+alt+numpad0"
      });
    }
    /* homepage-round206：課堂 Mallows Cp 模型選擇也搜得到（動作由第 206 輪 script 提供） */
    if (window.__homepage206CpState) {
      var e206 = window.__homepage206CpState();
      items.push({
        title: e206.open
          ? "關閉課堂 Mallows Cp 模型選擇（目前 " + e206.numberText + "）"
          : "開啟課堂 Mallows Cp 模型選擇（大圖比較直線和曲線模型、Cp 越小越好且接近參數個數，目前 " +
            e206.numberText + "，" + e206.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "cp-toggle",
        hay: "mallows cp 模型選擇 參數個數 直線 曲線 漏掉彎曲 迴歸 統計 數學 ctrl+alt+numpaddecimal"
      });
      items.push({
        title: "清除 Mallows Cp 模型選擇練習成績（" + e206.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "cp-clear",
        hay: "mallows cp 模型選擇 清除 成績 練習 clear score shift+ctrl+alt+numpaddecimal"
      });
    }
    /* homepage-round205：課堂 AIC／BIC 模型選擇也搜得到（動作由第 205 輪 script 提供） */
    if (window.__homepage205IcState) {
      var e205 = window.__homepage205IcState();
      items.push({
        title: e205.open
          ? "關閉課堂 AIC／BIC 模型選擇（目前 " + e205.numberText + "）"
          : "開啟課堂 AIC／BIC 模型選擇（大圖比較直線和曲線模型、曲線多用一個參數扣完罰分還值不值得，目前 " +
            e205.numberText + "，" + e205.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "ic-toggle",
        hay: "aic bic 模型選擇 罰分 參數 直線 曲線 資訊準則 迴歸 統計 數學 ctrl+alt+numpaddivide"
      });
      items.push({
        title: "清除 AIC／BIC 模型選擇練習成績（" + e205.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "ic-clear",
        hay: "aic bic 模型選擇 清除 成績 練習 clear score shift+ctrl+alt+numpaddivide"
      });
    }
    /* homepage-round204：課堂 Ramsey RESET 模型設定檢定也搜得到（動作由第 204 輪 script 提供） */
    if (window.__homepage204ResetState) {
      var e204 = window.__homepage204ResetState();
      items.push({
        title: e204.open
          ? "關閉課堂 Ramsey RESET 模型設定檢定（目前 " + e204.numberText + "）"
          : "開啟課堂 Ramsey RESET 模型設定檢定（大圖看直線夠不夠、加入預測值平方與立方後殘差平方和降多少，目前 " +
            e204.numberText + "，" + e204.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "reset-toggle",
        hay: "ramsey reset 模型設定 函數形式 直線 彎曲 預測值平方 立方 迴歸 統計 數學 ctrl+alt+contextmenu"
      });
      items.push({
        title: "清除 Ramsey RESET 模型設定檢定練習成績（" + e204.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "reset-clear",
        hay: "ramsey reset 模型設定 清除 成績 練習 clear score shift+ctrl+alt+contextmenu"
      });
    }
    /* homepage-round203：課堂 Jarque-Bera 殘差常態檢定也搜得到（動作由第 203 輪 script 提供） */
    if (window.__homepage203JbState) {
      var e203 = window.__homepage203JbState();
      items.push({
        title: e203.open
          ? "關閉課堂 Jarque-Bera 殘差常態檢定（目前 " + e203.numberText + "）"
          : "開啟課堂 Jarque-Bera 殘差常態檢定（大圖看殘差形狀像不像常態鐘形、偏態與峰度合起來算 JB，目前 " +
            e203.numberText + "，" + e203.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "jb-toggle",
        hay: "jarque bera jb 常態 殘差 偏態 峰度 鐘形 卡方 迴歸 統計 數學 ctrl+alt+numpadsubtract"
      });
      items.push({
        title: "清除 Jarque-Bera 殘差常態檢定練習成績（" + e203.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "jb-clear",
        hay: "jarque bera jb 常態 清除 成績 練習 clear score shift+ctrl+alt+numpadsubtract"
      });
    }
    /* homepage-round202：課堂 Breusch-Pagan 異質變異檢定也搜得到（動作由第 202 輪 script 提供） */
    if (window.__homepage202BpState) {
      var e202 = window.__homepage202BpState();
      items.push({
        title: e202.open
          ? "關閉課堂 Breusch-Pagan 異質變異檢定（目前 " + e202.numberText + "）"
          : "開啟課堂 Breusch-Pagan 異質變異檢定（大圖看殘差大小會不會隨 x 系統性改變，目前 " +
            e202.numberText + "，" + e202.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "bp-toggle",
        hay: "breusch pagan bp 異質變異 殘差平方 輔助迴歸 卡方 迴歸 統計 數學 ctrl+alt+numpadmultiply"
      });
      items.push({
        title: "清除 Breusch-Pagan 異質變異檢定練習成績（" + e202.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "bp-clear",
        hay: "breusch pagan bp 異質變異 清除 成績 練習 clear score shift+ctrl+alt+numpadmultiply"
      });
    }
    /* homepage-round201：課堂 Durbin-Watson 自我相關也搜得到（動作由第 201 輪 script 提供） */
    if (window.__homepage201DwState) {
      var e201 = window.__homepage201DwState();
      items.push({
        title: e201.open
          ? "關閉課堂 Durbin-Watson 自我相關（目前 " + e201.numberText + "）"
          : "開啟課堂 Durbin-Watson 自我相關（大圖看相鄰殘差是不是同方向或交替，目前 " +
            e201.numberText + "，" + e201.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "dw-toggle",
        hay: "durbin watson dw 自我相關 殘差 順序 迴歸 統計 數學 ctrl+alt+numlock"
      });
      items.push({
        title: "清除 Durbin-Watson 自我相關練習成績（" + e201.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "dw-clear",
        hay: "durbin watson dw 自我相關 清除 成績 練習 clear score shift+ctrl+alt+numlock"
      });
    }
    /* homepage-round200：課堂共變異比 COVRATIO 也搜得到（動作由第 200 輪 script 提供） */
    if (window.__homepage200CovrState) {
      var e200 = window.__homepage200CovrState();
      items.push({
        title: e200.open
          ? "關閉課堂共變異比 COVRATIO（目前 " + e200.numberText + "）"
          : "開啟課堂共變異比 COVRATIO（大圖看拿掉哪個點後估計精確度改變最多，目前 " +
            e200.numberText + "，" + e200.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "covr-toggle",
        hay: "covratio 共變異比 精確度 影響點 槓桿 迴歸 統計 數學 ctrl+alt+scrolllock"
      });
      items.push({
        title: "清除共變異比 COVRATIO 練習成績（" + e200.scoreText + "）",
        sub: "教室投影", tag: "ACTION", href: "#main",
        action: "covr-clear",
        hay: "covratio 共變異比 清除 成績 練習 clear score shift+ctrl+alt+scrolllock"
      });
    }
    /* homepage-round58：快捷鍵總覽也搜得到（動作由第 58 輪 script 提供） */
    if (window.__homepage58OpenShortcuts) {
      items.push({
        title: "查看鍵盤快捷鍵總覽",
        sub: "操作說明", tag: "ACTION", href: "#main",
        action: "shortcuts",
        hay: "快捷鍵 總覽 說明 幫助 鍵盤 shortcut help keys ? alt+/"
      });
    }
    return items;
  }

  var appliedFor = null;
  function patch() {
    var dlg = document.querySelector(".cmdk");
    if (!dlg) return;
    var list = dlg.querySelector(".cmdk-list");
    var input = dlg.querySelector("input");
    if (!list || !input) return;
    var q = input.value.trim().toLowerCase();
    if (!q) { appliedFor = null; return; }
    if (list.querySelector("[data-homepage54]")) {
      if (appliedFor === q) return;
      /* 清單是舊查詢的補項（fx.js 尚未重建）先移除再重算 */
      list.querySelectorAll("[data-homepage54]").forEach(function (a) {
        var li = a.parentElement;
        if (li && li.parentElement === list) li.remove();
        else a.remove();
      });
    }
    var terms = q.split(/\s+/).filter(Boolean);
    var matched = buildItems().filter(function (it) {
      return terms.every(function (t) { return it.hay.indexOf(t) > -1; });
    });
    appliedFor = q;
    if (!matched.length) return;
    var empty = list.querySelector(".cmdk-empty");
    if (empty) {
      if (list.querySelector('a[role="option"]')) {
        empty.textContent = "找不到完全符合的專案，以下是相近結果與首頁區塊";
      } else {
        empty.remove();
      }
    }
    var hasSelected = !!list.querySelector('[aria-selected="true"]');
    matched.forEach(function (it, i) {
      var li = document.createElement("li");
      var a = document.createElement("a");
      a.setAttribute("href", it.href);
      a.setAttribute("role", "option");
      a.setAttribute("aria-selected", String(!hasSelected && i === 0));
      a.setAttribute("data-homepage54", it.action);
      var name = document.createElement("span");
      name.textContent = it.title;
      var sub = document.createElement("small");
      sub.textContent = it.sub;
      var tag = document.createElement("em");
      tag.textContent = it.tag;
      a.appendChild(name); a.appendChild(sub); a.appendChild(tag);
      li.appendChild(a);
      list.appendChild(li);
    });
  }
  if (window.MutationObserver) {
    new MutationObserver(patch).observe(document.documentElement, {
      childList: true, subtree: true
    });
  }
  patch();

  function optsIn(dlg) {
    return Array.prototype.slice.call(
      dlg.querySelectorAll('.cmdk-list a[role="option"]'));
  }
  function select(dlg, idx) {
    var opts = optsIn(dlg);
    if (!opts.length) return;
    idx = Math.max(0, Math.min(opts.length - 1, idx));
    opts.forEach(function (a, i) {
      a.setAttribute("aria-selected", String(i === idx));
    });
    if (opts[idx].scrollIntoView) {
      opts[idx].scrollIntoView({ block: "nearest" });
    }
  }
  function reduced() {
    try {
      return matchMedia("(prefers-reduced-motion: reduce)").matches;
    } catch (e) { return false; }
  }
  function activate(a, dlg) {
    var action = a.getAttribute("data-homepage54") || "";
    if (action === "section") {
      if (dlg && dlg.close) dlg.close();
      return false; /* 不攔截：交給錨點預設跳轉與第 38 輪焦點落點 */
    }
    if (dlg && dlg.close) dlg.close();
    if (action === "top") {
      try {
        window.scrollTo({ top: 0, behavior: reduced() ? "auto" : "smooth" });
      } catch (e) { window.scrollTo(0, 0); }
      var main = document.getElementById("main");
      if (main && main.focus) {
        try { main.focus({ preventScroll: true }); } catch (e) { main.focus(); }
      }
    } else if (action.indexOf("filter:") === 0) {
      var cat = action.slice(7);
      var btn = document.querySelector(
        '.bento-filter button[data-filter="' + cat + '"]');
      if (btn && btn.getAttribute("aria-pressed") !== "true") btn.click();
      var dir = document.getElementById("directory");
      if (dir && dir.scrollIntoView) {
        dir.scrollIntoView({ behavior: reduced() ? "auto" : "smooth" });
      }
      if (btn && btn.focus) {
        try { btn.focus({ preventScroll: true }); } catch (e) { btn.focus(); }
      }
    } else if (action === "theme") {
      var themeBtn = document.querySelector('[data-act="theme"]');
      if (themeBtn) themeBtn.click();
    } else if (action === "favorite") {
      /* homepage-round59：點實際作品卡開啟，離線守門與最近開啟照常 */
      if (window.__homepage59OpenFavorite) {
        window.__homepage59OpenFavorite(a.getAttribute("href") || "");
      }
    } else if (action === "favorite-none") {
      var dirEl = document.getElementById("directory");
      if (dirEl && dirEl.scrollIntoView) {
        dirEl.scrollIntoView({ behavior: reduced() ? "auto" : "smooth" });
      }
    } else if (action === "laser") {
      /* homepage-round57：面板已關閉，在使用者操作當下切換雷射筆 */
      if (window.__homepage57ToggleLaser) {
        window.__homepage57ToggleLaser();
      }
    } else if (action === "screenshot") {
      /* homepage-round60：面板已關閉，放大檢視第一張可見卡片截圖 */
      if (window.__homepage60OpenScreenshot) {
        window.__homepage60OpenScreenshot();
      }
    } else if (action === "timer") {
      /* homepage-round61：面板已關閉，開關講解計時器 */
      if (window.__homepage61ToggleTimer) {
        window.__homepage61ToggleTimer();
      }
    } else if (action === "random") {
      /* homepage-round62：面板已關閉，隨機抽一張可見作品卡 */
      if (window.__homepage62RandomProject) {
        window.__homepage62RandomProject(false);
      }
    } else if (action === "unread") {
      /* homepage-round63：面板已關閉，跳到下一篇未讀文章 */
      if (window.__homepage63JumpUnread) {
        window.__homepage63JumpUnread(false);
      }
    } else if (action === "copy-favorites") {
      /* homepage-round64：面板已關閉，複製收藏專案清單 */
      if (window.__homepage64CopyList) {
        window.__homepage64CopyList("favorites");
      }
    } else if (action === "copy-unread") {
      /* homepage-round64：面板已關閉，複製未讀文章清單 */
      if (window.__homepage64CopyList) {
        window.__homepage64CopyList("unread");
      }
    } else if (action === "tour-next") {
      /* homepage-round65：面板已關閉，跳到下一個講解專案 */
      if (window.__homepage65Tour) {
        window.__homepage65Tour(false);
      }
    } else if (action === "fav-only") {
      /* homepage-round66：面板已關閉，切換只看收藏檢視 */
      if (window.__homepage66ToggleFavOnly) {
        window.__homepage66ToggleFavOnly(true);
      }
    } else if (action === "hot-sort") {
      /* homepage-round67：面板已關閉，切換熱門排序 */
      if (window.__homepage67ToggleHotSort) {
        window.__homepage67ToggleHotSort(true);
      }
    } else if (action === "backup-export") {
      /* homepage-round68：面板已關閉，複製備份到剪貼簿 */
      if (window.__homepage68Backup) {
        window.__homepage68Backup(false);
      }
    } else if (action === "backup-import") {
      /* homepage-round68：面板已關閉，貼上備份還原 */
      if (window.__homepage68Backup) {
        window.__homepage68Backup(true);
      }
    } else if (action === "clear-records") {
      /* homepage-round69：面板已關閉，進入清除確認（再選一次或按 Alt+X） */
      if (window.__homepage69Clear) {
        window.__homepage69Clear(false);
      }
    } else if (action === "clear-all") {
      /* homepage-round69：面板已關閉，進入連設定清除確認 */
      if (window.__homepage69Clear) {
        window.__homepage69Clear(true);
      }
    } else if (action === "read-current") {
      /* homepage-round70：面板已關閉，朗讀目前專案（朗讀中則停止） */
      if (window.__homepage70Read) {
        window.__homepage70Read(false);
      }
    } else if (action === "read-list") {
      /* homepage-round70：面板已關閉，朗讀目前可見專案清單 */
      if (window.__homepage70Read) {
        window.__homepage70Read(true);
      }
    } else if (action === "copy-current") {
      /* homepage-round71：面板已關閉，複製目前專案連結 */
      if (window.__homepage71Copy) {
        window.__homepage71Copy(false);
      }
    } else if (action === "copy-visible") {
      /* homepage-round71：面板已關閉，複製目前可見專案清單 */
      if (window.__homepage71Copy) {
        window.__homepage71Copy(true);
      }
    } else if (action === "list-view") {
      /* homepage-round72：面板已關閉，切換作品清單／卡片檢視 */
      if (window.__homepage72ToggleList) {
        window.__homepage72ToggleList();
      }
    } else if (action === "print-handout") {
      /* homepage-round73：面板已關閉，列印目前可見專案講義 */
      if (window.__homepage73Print) {
        window.__homepage73Print(false);
      }
    } else if (action === "print-all") {
      /* homepage-round73：面板已關閉，列印全部專案講義 */
      if (window.__homepage73Print) {
        window.__homepage73Print(true);
      }
    } else if (action === "draw-toggle") {
      /* homepage-round74：面板已關閉，開關畫筆註記 */
      if (window.__homepage74ToggleDraw) {
        window.__homepage74ToggleDraw(false);
      }
    } else if (action === "draw-clear") {
      /* homepage-round74：面板已關閉，清除全部畫筆註記 */
      if (window.__homepage74ToggleDraw) {
        window.__homepage74ToggleDraw(true);
      }
    } else if (action === "spotlight-toggle") {
      /* homepage-round75：面板已關閉，開關聚光燈 */
      if (window.__homepage75Spotlight) {
        window.__homepage75Spotlight(false);
      }
    } else if (action === "spotlight-next") {
      /* homepage-round75：面板已關閉，聚光燈移到下一個專案 */
      if (window.__homepage75Spotlight) {
        window.__homepage75Spotlight(true);
      }
    } else if (action === "qr-current") {
      /* homepage-round76：面板已關閉，顯示目前專案（或首頁）QR 碼 */
      if (window.__homepage76Qr) {
        window.__homepage76Qr(false);
      }
    } else if (action === "qr-home") {
      /* homepage-round76：面板已關閉，顯示首頁 QR 碼 */
      if (window.__homepage76Qr) {
        window.__homepage76Qr(true);
      }
    } else if (action === "compare-toggle") {
      /* homepage-round77：面板已關閉，加入／移出目前專案比較 */
      if (window.__homepage77Compare) {
        window.__homepage77Compare("toggle");
      }
    } else if (action === "compare-open") {
      /* homepage-round77：面板已關閉，並排顯示已選專案 */
      if (window.__homepage77Compare) {
        window.__homepage77Compare("open");
      }
    } else if (action === "compare-clear") {
      /* homepage-round77：面板已關閉，清除全部比較 */
      if (window.__homepage77Compare) {
        window.__homepage77Compare("clear");
      }
    } else if (action === "download-visible") {
      /* homepage-round78：面板已關閉，下載目前可見專案清單檔案 */
      if (window.__homepage78Download) {
        window.__homepage78Download(false);
      }
    } else if (action === "download-all") {
      /* homepage-round78：面板已關閉，下載全部專案清單檔案 */
      if (window.__homepage78Download) {
        window.__homepage78Download(true);
      }
    } else if (action === "shot-download") {
      /* homepage-round79：面板已關閉，下載目前專案截圖檔案 */
      if (window.__homepage79Shot) {
        window.__homepage79Shot(false);
      }
    } else if (action === "shot-copy") {
      /* homepage-round79：面板已關閉，複製目前專案截圖 */
      if (window.__homepage79Shot) {
        window.__homepage79Shot(true);
      }
    } else if (action === "show-toggle") {
      /* homepage-round80：面板已關閉，開關自動輪播簡報 */
      if (window.__homepage80Show) {
        window.__homepage80Show(false);
      }
    } else if (action === "show-first") {
      /* homepage-round80：面板已關閉，從第一張開始自動輪播 */
      if (window.__homepage80Show) {
        window.__homepage80Show(true);
      }
    } else if (action === "score-toggle") {
      /* homepage-round81：面板已關閉，開關課堂計分板 */
      if (window.__homepage81Score) {
        window.__homepage81Score(false);
      }
    } else if (action === "score-reset") {
      /* homepage-round81：面板已關閉，清除計分板分數 */
      if (window.__homepage81Score) {
        window.__homepage81Score(true);
      }
    } else if (action === "board-toggle") {
      /* homepage-round82：面板已關閉，開關大字公告牌 */
      if (window.__homepage82Board) {
        window.__homepage82Board(false);
      }
    } else if (action === "board-clear") {
      /* homepage-round82：面板已關閉，清除大字公告牌文字 */
      if (window.__homepage82Board) {
        window.__homepage82Board(true);
      }
    } else if (action === "draw-toggle") {
      /* homepage-round83：面板已關閉，開關課堂隨機抽號 */
      if (window.__homepage83Draw) {
        window.__homepage83Draw(false);
      }
    } else if (action === "draw-reset") {
      /* homepage-round83：面板已關閉，隨機抽號重新開始 */
      if (window.__homepage83Draw) {
        window.__homepage83Draw(true);
      }
    } else if (action === "group-toggle") {
      /* homepage-round84：面板已關閉，開關課堂隨機分組 */
      if (window.__homepage84Group) {
        window.__homepage84Group(false);
      }
    } else if (action === "group-reshuffle") {
      /* homepage-round84：面板已關閉，隨機分組重新洗牌 */
      if (window.__homepage84Group) {
        window.__homepage84Group(true);
      }
    } else if (action === "dice-toggle") {
      /* homepage-round85：面板已關閉，開關課堂擲骰子 */
      if (window.__homepage85Dice) {
        window.__homepage85Dice(false);
      }
    } else if (action === "dice-clear") {
      /* homepage-round85：面板已關閉，清除擲骰子紀錄 */
      if (window.__homepage85Dice) {
        window.__homepage85Dice(true);
      }
    } else if (action === "clock-toggle") {
      /* homepage-round86：面板已關閉，開關課堂時鐘 */
      if (window.__homepage86Clock) {
        window.__homepage86Clock(false);
      }
    } else if (action === "clock-clear") {
      /* homepage-round86：面板已關閉，清除下課倒數 */
      if (window.__homepage86Clock) {
        window.__homepage86Clock(true);
      }
    } else if (action === "watch-toggle") {
      /* homepage-round87：面板已關閉，開關課堂碼表 */
      if (window.__homepage87Watch) {
        window.__homepage87Watch(false);
      }
    } else if (action === "watch-reset") {
      /* homepage-round87：面板已關閉，課堂碼表歸零 */
      if (window.__homepage87Watch) {
        window.__homepage87Watch(true);
      }
    } else if (action === "metro-toggle") {
      /* homepage-round88：面板已關閉，開關課堂節拍器 */
      if (window.__homepage88Metro) {
        window.__homepage88Metro(false);
      }
    } else if (action === "metro-reset") {
      /* homepage-round88：面板已關閉，重設課堂節拍器 */
      if (window.__homepage88Metro) {
        window.__homepage88Metro(true);
      }
    } else if (action === "light-toggle") {
      /* homepage-round89：面板已關閉，開關課堂紅綠燈 */
      if (window.__homepage89Light) {
        window.__homepage89Light(false);
      }
    } else if (action === "light-next") {
      /* homepage-round89：面板已關閉，紅綠燈切換下一個燈號 */
      if (window.__homepage89Light) {
        window.__homepage89Light(true);
      }
    } else if (action === "wheel-toggle") {
      /* homepage-round90：面板已關閉，開關課堂幸運轉盤 */
      if (window.__homepage90Wheel) {
        window.__homepage90Wheel(false);
      }
    } else if (action === "wheel-spin") {
      /* homepage-round90：面板已關閉，幸運轉盤直接轉一次 */
      if (window.__homepage90Wheel) {
        window.__homepage90Wheel(true);
      }
    } else if (action === "task-toggle") {
      /* homepage-round91：面板已關閉，開關課堂任務清單 */
      if (window.__homepage91Task) {
        window.__homepage91Task(false);
      }
    } else if (action === "task-clear-done") {
      /* homepage-round91：面板已關閉，清除任務清單已完成項目 */
      if (window.__homepage91Task) {
        window.__homepage91Task(true);
      }
    } else if (action === "vote-toggle") {
      /* homepage-round92：面板已關閉，開關課堂投票 */
      if (window.__homepage92Vote) {
        window.__homepage92Vote(false);
      }
    } else if (action === "vote-clear") {
      /* homepage-round92：面板已關閉，清除課堂投票票數 */
      if (window.__homepage92Vote) {
        window.__homepage92Vote(true);
      }
    } else if (action === "roll-toggle") {
      /* homepage-round93：面板已關閉，開關課堂點名 */
      if (window.__homepage93Roll) {
        window.__homepage93Roll(false);
      }
    } else if (action === "roll-clear") {
      /* homepage-round93：面板已關閉，清除課堂點名 */
      if (window.__homepage93Roll) {
        window.__homepage93Roll(true);
      }
    } else if (action === "calc-toggle") {
      /* homepage-round94：面板已關閉，開關課堂大字計算機 */
      if (window.__homepage94Calc) {
        window.__homepage94Calc(false);
      }
    } else if (action === "calc-clear") {
      /* homepage-round94：面板已關閉，清除計算機紀錄 */
      if (window.__homepage94Calc) {
        window.__homepage94Calc(true);
      }
    } else if (action === "unit-toggle") {
      /* homepage-round95：面板已關閉，開關課堂單位換算 */
      if (window.__homepage95Unit) {
        window.__homepage95Unit(false);
      }
    } else if (action === "unit-clear") {
      /* homepage-round95：面板已關閉，清除單位換算紀錄 */
      if (window.__homepage95Unit) {
        window.__homepage95Unit(true);
      }
    } else if (action === "multiply-toggle") {
      /* homepage-round96：面板已關閉，開關課堂九九乘法表 */
      if (window.__homepage96Multiply) {
        window.__homepage96Multiply(false);
      }
    } else if (action === "multiply-clear") {
      /* homepage-round96：面板已關閉，清除乘法練習成績 */
      if (window.__homepage96Multiply) {
        window.__homepage96Multiply(true);
      }
    } else if (action === "fraction-toggle") {
      /* homepage-round97：面板已關閉，開關課堂分數圖 */
      if (window.__homepage97Fraction) {
        window.__homepage97Fraction(false);
      }
    } else if (action === "fraction-clear") {
      /* homepage-round97：面板已關閉，清除分數練習成績 */
      if (window.__homepage97Fraction) {
        window.__homepage97Fraction(true);
      }
    } else if (action === "clockhands-toggle") {
      /* homepage-round98：面板已關閉，開關課堂時鐘指針 */
      if (window.__homepage98Clock) {
        window.__homepage98Clock(false);
      }
    } else if (action === "clockhands-clear") {
      /* homepage-round98：面板已關閉，清除時鐘指針練習成績 */
      if (window.__homepage98Clock) {
        window.__homepage98Clock(true);
      }
    } else if (action === "money-toggle") {
      /* homepage-round99：面板已關閉，開關課堂錢幣找零 */
      if (window.__homepage99Money) {
        window.__homepage99Money(false);
      }
    } else if (action === "money-clear") {
      /* homepage-round99：面板已關閉，清除錢幣找零練習成績 */
      if (window.__homepage99Money) {
        window.__homepage99Money(true);
      }
    } else if (action === "calendar-toggle") {
      /* homepage-round100：面板已關閉，開關課堂月曆日期 */
      if (window.__homepage100Calendar) {
        window.__homepage100Calendar(false);
      }
    } else if (action === "calendar-clear") {
      /* homepage-round100：面板已關閉，清除月曆日期練習成績 */
      if (window.__homepage100Calendar) {
        window.__homepage100Calendar(true);
      }
    } else if (action === "hundred-toggle") {
      /* homepage-round101：面板已關閉，開關課堂百數表 */
      if (window.__homepage101Hundred) {
        window.__homepage101Hundred(false);
      }
    } else if (action === "hundred-clear") {
      /* homepage-round101：面板已關閉，清除百數表練習成績 */
      if (window.__homepage101Hundred) {
        window.__homepage101Hundred(true);
      }
    } else if (action === "numberline-toggle") {
      /* homepage-round102：面板已關閉，開關課堂數線 */
      if (window.__homepage102NumberLine) {
        window.__homepage102NumberLine(false);
      }
    } else if (action === "numberline-clear") {
      /* homepage-round102：面板已關閉，清除數線練習成績 */
      if (window.__homepage102NumberLine) {
        window.__homepage102NumberLine(true);
      }
    } else if (action === "shapes-toggle") {
      /* homepage-round103：面板已關閉，開關課堂圖形認識 */
      if (window.__homepage103Shapes) {
        window.__homepage103Shapes(false);
      }
    } else if (action === "shapes-clear") {
      /* homepage-round103：面板已關閉，清除圖形認識練習成績 */
      if (window.__homepage103Shapes) {
        window.__homepage103Shapes(true);
      }
    } else if (action === "compass-toggle") {
      /* homepage-round104：面板已關閉，開關課堂方向認識 */
      if (window.__homepage104Compass) {
        window.__homepage104Compass(false);
      }
    } else if (action === "compass-clear") {
      /* homepage-round104：面板已關閉，清除方向認識練習成績 */
      if (window.__homepage104Compass) {
        window.__homepage104Compass(true);
      }
    } else if (action === "placevalue-toggle") {
      /* homepage-round105：面板已關閉，開關課堂位值積木 */
      if (window.__homepage105PlaceValue) {
        window.__homepage105PlaceValue(false);
      }
    } else if (action === "placevalue-clear") {
      /* homepage-round105：面板已關閉，清除位值積木練習成績 */
      if (window.__homepage105PlaceValue) {
        window.__homepage105PlaceValue(true);
      }
    } else if (action === "ruler-toggle") {
      /* homepage-round106：面板已關閉，開關課堂長度量測 */
      if (window.__homepage106Ruler) {
        window.__homepage106Ruler(false);
      }
    } else if (action === "ruler-clear") {
      /* homepage-round106：面板已關閉，清除長度量測練習成績 */
      if (window.__homepage106Ruler) {
        window.__homepage106Ruler(true);
      }
    } else if (action === "angle-toggle") {
      /* homepage-round107：面板已關閉，開關課堂角度認識 */
      if (window.__homepage107Angle) {
        window.__homepage107Angle(false);
      }
    } else if (action === "angle-clear") {
      /* homepage-round107：面板已關閉，清除角度認識練習成績 */
      if (window.__homepage107Angle) {
        window.__homepage107Angle(true);
      }
    } else if (action === "thermo-toggle") {
      /* homepage-round108：面板已關閉，開關課堂溫度計 */
      if (window.__homepage108Thermo) {
        window.__homepage108Thermo(false);
      }
    } else if (action === "thermo-clear") {
      /* homepage-round108：面板已關閉，清除溫度計練習成績 */
      if (window.__homepage108Thermo) {
        window.__homepage108Thermo(true);
      }
    } else if (action === "scale-toggle") {
      /* homepage-round109：面板已關閉，開關課堂重量天平 */
      if (window.__homepage109Scale) {
        window.__homepage109Scale(false);
      }
    } else if (action === "scale-clear") {
      /* homepage-round109：面板已關閉，清除重量天平練習成績 */
      if (window.__homepage109Scale) {
        window.__homepage109Scale(true);
      }
    } else if (action === "cup-toggle") {
      /* homepage-round110：面板已關閉，開關課堂容量量杯 */
      if (window.__homepage110Cup) {
        window.__homepage110Cup(false);
      }
    } else if (action === "cup-clear") {
      /* homepage-round110：面板已關閉，清除容量量杯練習成績 */
      if (window.__homepage110Cup) {
        window.__homepage110Cup(true);
      }
    } else if (action === "area-toggle") {
      /* homepage-round111：面板已關閉，開關課堂面積方格 */
      if (window.__homepage111Area) {
        window.__homepage111Area(false);
      }
    } else if (action === "area-clear") {
      /* homepage-round111：面板已關閉，清除面積方格練習成績 */
      if (window.__homepage111Area) {
        window.__homepage111Area(true);
      }
    } else if (action === "volume-toggle") {
      /* homepage-round112：面板已關閉，開關課堂體積積木 */
      if (window.__homepage112Volume) {
        window.__homepage112Volume(false);
      }
    } else if (action === "volume-clear") {
      /* homepage-round112：面板已關閉，清除體積積木練習成績 */
      if (window.__homepage112Volume) {
        window.__homepage112Volume(true);
      }
    } else if (action === "chart-toggle") {
      /* homepage-round113：面板已關閉，開關課堂長條圖 */
      if (window.__homepage113Chart) {
        window.__homepage113Chart(false);
      }
    } else if (action === "chart-clear") {
      /* homepage-round113：面板已關閉，清除長條圖練習成績 */
      if (window.__homepage113Chart) {
        window.__homepage113Chart(true);
      }
    } else if (action === "pie-toggle") {
      /* homepage-round114：面板已關閉，開關課堂圓形圖 */
      if (window.__homepage114Pie) {
        window.__homepage114Pie(false);
      }
    } else if (action === "pie-clear") {
      /* homepage-round114：面板已關閉，清除圓形圖練習成績 */
      if (window.__homepage114Pie) {
        window.__homepage114Pie(true);
      }
    } else if (action === "line-toggle") {
      /* homepage-round115：面板已關閉，開關課堂折線圖 */
      if (window.__homepage115Line) {
        window.__homepage115Line(false);
      }
    } else if (action === "line-clear") {
      /* homepage-round115：面板已關閉，清除折線圖練習成績 */
      if (window.__homepage115Line) {
        window.__homepage115Line(true);
      }
    } else if (action === "avg-toggle") {
      /* homepage-round116：面板已關閉，開關課堂平均數 */
      if (window.__homepage116Avg) {
        window.__homepage116Avg(false);
      }
    } else if (action === "avg-clear") {
      /* homepage-round116：面板已關閉，清除平均數練習成績 */
      if (window.__homepage116Avg) {
        window.__homepage116Avg(true);
      }
    } else if (action === "coord-toggle") {
      /* homepage-round117：面板已關閉，開關課堂座標平面 */
      if (window.__homepage117Coord) {
        window.__homepage117Coord(false);
      }
    } else if (action === "coord-clear") {
      /* homepage-round117：面板已關閉，清除座標平面練習成績 */
      if (window.__homepage117Coord) {
        window.__homepage117Coord(true);
      }
    } else if (action === "circle-toggle") {
      /* homepage-round118：面板已關閉，開關課堂圓周率 */
      if (window.__homepage118Circle) {
        window.__homepage118Circle(false);
      }
    } else if (action === "circle-clear") {
      /* homepage-round118：面板已關閉，清除圓周率練習成績 */
      if (window.__homepage118Circle) {
        window.__homepage118Circle(true);
      }
    } else if (action === "rate-toggle") {
      /* homepage-round119：面板已關閉，開關課堂速率 */
      if (window.__homepage119Rate) {
        window.__homepage119Rate(false);
      }
    } else if (action === "rate-clear") {
      /* homepage-round119：面板已關閉，清除速率練習成績 */
      if (window.__homepage119Rate) {
        window.__homepage119Rate(true);
      }
    } else if (action === "price-toggle") {
      /* homepage-round120：面板已關閉，開關課堂總價 */
      if (window.__homepage120Price) {
        window.__homepage120Price(false);
      }
    } else if (action === "price-clear") {
      /* homepage-round120：面板已關閉，清除總價練習成績 */
      if (window.__homepage120Price) {
        window.__homepage120Price(true);
      }
    } else if (action === "discount-toggle") {
      /* homepage-round121：面板已關閉，開關課堂打折 */
      if (window.__homepage121Discount) {
        window.__homepage121Discount(false);
      }
    } else if (action === "discount-clear") {
      /* homepage-round121：面板已關閉，清除打折練習成績 */
      if (window.__homepage121Discount) {
        window.__homepage121Discount(true);
      }
    } else if (action === "mapscale-toggle") {
      /* homepage-round122：面板已關閉，開關課堂比例尺 */
      if (window.__homepage122Scale) {
        window.__homepage122Scale(false);
      }
    } else if (action === "mapscale-clear") {
      /* homepage-round122：面板已關閉，清除比例尺練習成績 */
      if (window.__homepage122Scale) {
        window.__homepage122Scale(true);
      }
    } else if (action === "interest-toggle") {
      /* homepage-round123：面板已關閉，開關課堂利息 */
      if (window.__homepage123Interest) {
        window.__homepage123Interest(false);
      }
    } else if (action === "interest-clear") {
      /* homepage-round123：面板已關閉，清除利息練習成績 */
      if (window.__homepage123Interest) {
        window.__homepage123Interest(true);
      }
    } else if (action === "ratio-toggle") {
      /* homepage-round124：面板已關閉，開關課堂比與比值 */
      if (window.__homepage124Ratio) {
        window.__homepage124Ratio(false);
      }
    } else if (action === "ratio-clear") {
      /* homepage-round124：面板已關閉，清除比與比值練習成績 */
      if (window.__homepage124Ratio) {
        window.__homepage124Ratio(true);
      }
    } else if (action === "concentration-toggle") {
      /* homepage-round125：面板已關閉，開關課堂濃度 */
      if (window.__homepage125Concentration) {
        window.__homepage125Concentration(false);
      }
    } else if (action === "concentration-clear") {
      /* homepage-round125：面板已關閉，清除濃度練習成績 */
      if (window.__homepage125Concentration) {
        window.__homepage125Concentration(true);
      }
    } else if (action === "factor-toggle") {
      /* homepage-round126：面板已關閉，開關課堂因數與倍數 */
      if (window.__homepage126Factor) {
        window.__homepage126Factor(false);
      }
    } else if (action === "factor-clear") {
      /* homepage-round126：面板已關閉，清除因數與倍數練習成績 */
      if (window.__homepage126Factor) {
        window.__homepage126Factor(true);
      }
    } else if (action === "equation-toggle") {
      /* homepage-round127：面板已關閉，開關課堂未知數 */
      if (window.__homepage127Equation) {
        window.__homepage127Equation(false);
      }
    } else if (action === "equation-clear") {
      /* homepage-round127：面板已關閉，清除未知數練習成績 */
      if (window.__homepage127Equation) {
        window.__homepage127Equation(true);
      }
    } else if (action === "signed-toggle") {
      /* homepage-round128：面板已關閉，開關課堂正負數 */
      if (window.__homepage128Signed) {
        window.__homepage128Signed(false);
      }
    } else if (action === "signed-clear") {
      /* homepage-round128：面板已關閉，清除正負數練習成績 */
      if (window.__homepage128Signed) {
        window.__homepage128Signed(true);
      }
    } else if (action === "prime-toggle") {
      /* homepage-round129：面板已關閉，開關課堂質數與合數 */
      if (window.__homepage129Prime) {
        window.__homepage129Prime(false);
      }
    } else if (action === "prime-clear") {
      /* homepage-round129：面板已關閉，清除質數與合數練習成績 */
      if (window.__homepage129Prime) {
        window.__homepage129Prime(true);
      }
    } else if (action === "factorize-toggle") {
      /* homepage-round130：面板已關閉，開關課堂質因數分解 */
      if (window.__homepage130Factorize) {
        window.__homepage130Factorize(false);
      }
    } else if (action === "factorize-clear") {
      /* homepage-round130：面板已關閉，清除質因數分解練習成績 */
      if (window.__homepage130Factorize) {
        window.__homepage130Factorize(true);
      }
    } else if (action === "sequence-toggle") {
      /* homepage-round131：面板已關閉，開關課堂等差數列 */
      if (window.__homepage131Sequence) {
        window.__homepage131Sequence(false);
      }
    } else if (action === "sequence-clear") {
      /* homepage-round131：面板已關閉，清除等差數列練習成績 */
      if (window.__homepage131Sequence) {
        window.__homepage131Sequence(true);
      }

    } else if (action === "geometric-toggle") {
      /* homepage-round132：面板已關閉，開關課堂等比數列 */
      if (window.__homepage132Geometric) {
        window.__homepage132Geometric(false);
      }
    } else if (action === "geometric-clear") {
      /* homepage-round132：面板已關閉，清除等比數列練習成績 */
      if (window.__homepage132Geometric) {
        window.__homepage132Geometric(true);
      }
    } else if (action === "fibonacci-toggle") {
      /* homepage-round133：面板已關閉，開關課堂費氏數列 */
      if (window.__homepage133Fibonacci) {
        window.__homepage133Fibonacci(false);
      }
    } else if (action === "fibonacci-clear") {
      /* homepage-round133：面板已關閉，清除費氏數列練習成績 */
      if (window.__homepage133Fibonacci) {
        window.__homepage133Fibonacci(true);
      }
    } else if (action === "triangle-toggle") {
      /* homepage-round134：面板已關閉，開關課堂三角形內角和 */
      if (window.__homepage134Triangle) {
        window.__homepage134Triangle(false);
      }
    } else if (action === "triangle-clear") {
      /* homepage-round134：面板已關閉，清除三角形內角和練習成績 */
      if (window.__homepage134Triangle) {
        window.__homepage134Triangle(true);
      }
    } else if (action === "permcomb-toggle") {
      /* homepage-round135：面板已關閉，開關課堂排列與組合 */
      if (window.__homepage135PermComb) {
        window.__homepage135PermComb(false);
      }
    } else if (action === "permcomb-clear") {
      /* homepage-round135：面板已關閉，清除排列與組合練習成績 */
      if (window.__homepage135PermComb) {
        window.__homepage135PermComb(true);
      }
    } else if (action === "probability-toggle") {
      /* homepage-round136：面板已關閉，開關課堂機率 */
      if (window.__homepage136Probability) {
        window.__homepage136Probability(false);
      }
    } else if (action === "probability-clear") {
      /* homepage-round136：面板已關閉，清除機率練習成績 */
      if (window.__homepage136Probability) {
        window.__homepage136Probability(true);
      }
    } else if (action === "pythagoras-toggle") {
      /* homepage-round137：面板已關閉，開關課堂畢氏定理 */
      if (window.__homepage137Pythagoras) {
        window.__homepage137Pythagoras(false);
      }
    } else if (action === "pythagoras-clear") {
      /* homepage-round137：面板已關閉，清除畢氏定理練習成績 */
      if (window.__homepage137Pythagoras) {
        window.__homepage137Pythagoras(true);
      }
    } else if (action === "quadratic-toggle") {
      /* homepage-round138：面板已關閉，開關課堂一元二次方程式 */
      if (window.__homepage138Quadratic) {
        window.__homepage138Quadratic(false);
      }
    } else if (action === "quadratic-clear") {
      /* homepage-round138：面板已關閉，清除一元二次方程式練習成績 */
      if (window.__homepage138Quadratic) {
        window.__homepage138Quadratic(true);
      }
    } else if (action === "straightline-toggle") {
      /* homepage-round139：面板已關閉，開關課堂直線方程式 */
      if (window.__homepage139StraightLine) {
        window.__homepage139StraightLine(false);
      }
    } else if (action === "straightline-clear") {
      /* homepage-round139：面板已關閉，清除直線方程式練習成績 */
      if (window.__homepage139StraightLine) {
        window.__homepage139StraightLine(true);
      }
    } else if (action === "trig-toggle") {
      /* homepage-round140：面板已關閉，開關課堂三角函數 */
      if (window.__homepage140Trig) {
        window.__homepage140Trig(false);
      }
    } else if (action === "trig-clear") {
      /* homepage-round140：面板已關閉，清除三角函數練習成績 */
      if (window.__homepage140Trig) {
        window.__homepage140Trig(true);
      }
    } else if (action === "logarithm-toggle") {
      /* homepage-round141：面板已關閉，開關課堂對數 */
      if (window.__homepage141Logarithm) {
        window.__homepage141Logarithm(false);
      }
    } else if (action === "logarithm-clear") {
      /* homepage-round141：面板已關閉，清除對數練習成績 */
      if (window.__homepage141Logarithm) {
        window.__homepage141Logarithm(true);
      }
    } else if (action === "exponent-toggle") {
      /* homepage-round142：面板已關閉，開關課堂指數律 */
      if (window.__homepage142Exponent) {
        window.__homepage142Exponent(false);
      }
    } else if (action === "exponent-clear") {
      /* homepage-round142：面板已關閉，清除指數律練習成績 */
      if (window.__homepage142Exponent) {
        window.__homepage142Exponent(true);
      }
    } else if (action === "vector-toggle") {
      /* homepage-round143：面板已關閉，開關課堂向量 */
      if (window.__homepage143Vector) {
        window.__homepage143Vector(false);
      }
    } else if (action === "vector-clear") {
      /* homepage-round143：面板已關閉，清除向量練習成績 */
      if (window.__homepage143Vector) {
        window.__homepage143Vector(true);
      }
    } else if (action === "matrix-toggle") {
      /* homepage-round144：面板已關閉，開關課堂矩陣 */
      if (window.__homepage144Matrix) {
        window.__homepage144Matrix(false);
      }
    } else if (action === "matrix-clear") {
      /* homepage-round144：面板已關閉，清除矩陣練習成績 */
      if (window.__homepage144Matrix) {
        window.__homepage144Matrix(true);
      }
    } else if (action === "derivative-toggle") {
      /* homepage-round145：面板已關閉，開關課堂微分 */
      if (window.__homepage145Derivative) {
        window.__homepage145Derivative(false);
      }
    } else if (action === "derivative-clear") {
      /* homepage-round145：面板已關閉，清除微分練習成績 */
      if (window.__homepage145Derivative) {
        window.__homepage145Derivative(true);
      }
    } else if (action === "integral-toggle") {
      /* homepage-round146：面板已關閉，開關課堂積分 */
      if (window.__homepage146Integral) {
        window.__homepage146Integral(false);
      }
    } else if (action === "integral-clear") {
      /* homepage-round146：面板已關閉，清除積分練習成績 */
      if (window.__homepage146Integral) {
        window.__homepage146Integral(true);
      }
    } else if (action === "complex-toggle") {
      /* homepage-round147：面板已關閉，開關課堂複數 */
      if (window.__homepage147Complex) {
        window.__homepage147Complex(false);
      }
    } else if (action === "complex-clear") {
      /* homepage-round147：面板已關閉，清除複數練習成績 */
      if (window.__homepage147Complex) {
        window.__homepage147Complex(true);
      }
    } else if (action === "sets-toggle") {
      /* homepage-round148：面板已關閉，開關課堂集合 */
      if (window.__homepage148Sets) {
        window.__homepage148Sets(false);
      }
    } else if (action === "sets-clear") {
      /* homepage-round148：面板已關閉，清除集合練習成績 */
      if (window.__homepage148Sets) {
        window.__homepage148Sets(true);
      }
    } else if (action === "inequality-toggle") {
      /* homepage-round149：面板已關閉，開關課堂不等式 */
      if (window.__homepage149Inequality) {
        window.__homepage149Inequality(false);
      }
    } else if (action === "inequality-clear") {
      /* homepage-round149：面板已關閉，清除不等式練習成績 */
      if (window.__homepage149Inequality) {
        window.__homepage149Inequality(true);
      }
    } else if (action === "stats-toggle") {
      /* homepage-round150：面板已關閉，開關課堂中位數與眾數 */
      if (window.__homepage150Stats) {
        window.__homepage150Stats(false);
      }
    } else if (action === "stats-clear") {
      /* homepage-round150：面板已關閉，清除中位數與眾數練習成績 */
      if (window.__homepage150Stats) {
        window.__homepage150Stats(true);
      }
    } else if (action === "spread-toggle") {
      /* homepage-round151：面板已關閉，開關課堂標準差與變異數 */
      if (window.__homepage151Spread) {
        window.__homepage151Spread(false);
      }
    } else if (action === "spread-clear") {
      /* homepage-round151：面板已關閉，清除標準差與變異數練習成績 */
      if (window.__homepage151Spread) {
        window.__homepage151Spread(true);
      }
    } else if (action === "weighted-toggle") {
      /* homepage-round152：面板已關閉，開關課堂加權平均 */
      if (window.__homepage152Weighted) {
        window.__homepage152Weighted(false);
      }
    } else if (action === "weighted-clear") {
      /* homepage-round152：面板已關閉，清除加權平均練習成績 */
      if (window.__homepage152Weighted) {
        window.__homepage152Weighted(true);
      }
    } else if (action === "percentile-toggle") {
      /* homepage-round153：面板已關閉，開關課堂百分位數與四分位距 */
      if (window.__homepage153Percentile) {
        window.__homepage153Percentile(false);
      }
    } else if (action === "percentile-clear") {
      /* homepage-round153：面板已關閉，清除百分位數與四分位距練習成績 */
      if (window.__homepage153Percentile) {
        window.__homepage153Percentile(true);
      }
    } else if (action === "range-mad-toggle") {
      /* homepage-round154：面板已關閉，開關課堂全距與平均差 */
      if (window.__homepage154RangeMad) {
        window.__homepage154RangeMad(false);
      }
    } else if (action === "range-mad-clear") {
      /* homepage-round154：面板已關閉，清除全距與平均差練習成績 */
      if (window.__homepage154RangeMad) {
        window.__homepage154RangeMad(true);
      }
    } else if (action === "zscore-toggle") {
      /* homepage-round155：面板已關閉，開關課堂標準分數 */
      if (window.__homepage155ZScore) {
        window.__homepage155ZScore(false);
      }
    } else if (action === "zscore-clear") {
      /* homepage-round155：面板已關閉，清除標準分數練習成績 */
      if (window.__homepage155ZScore) {
        window.__homepage155ZScore(true);
      }
    } else if (action === "boxplot-toggle") {
      /* homepage-round156：面板已關閉，開關課堂盒鬚圖 */
      if (window.__homepage156BoxPlot) {
        window.__homepage156BoxPlot(false);
      }
    } else if (action === "boxplot-clear") {
      /* homepage-round156：面板已關閉，清除盒鬚圖練習成績 */
      if (window.__homepage156BoxPlot) {
        window.__homepage156BoxPlot(true);
      }
    } else if (action === "outlier-toggle") {
      /* homepage-round157：面板已關閉，開關課堂離群值 */
      if (window.__homepage157Outlier) {
        window.__homepage157Outlier(false);
      }
    } else if (action === "outlier-clear") {
      /* homepage-round157：面板已關閉，清除離群值練習成績 */
      if (window.__homepage157Outlier) {
        window.__homepage157Outlier(true);
      }
    } else if (action === "geomean-toggle") {
      /* homepage-round158：面板已關閉，開關課堂幾何平均數 */
      if (window.__homepage158GeoMean) {
        window.__homepage158GeoMean(false);
      }
    } else if (action === "geomean-clear") {
      /* homepage-round158：面板已關閉，清除幾何平均數練習成績 */
      if (window.__homepage158GeoMean) {
        window.__homepage158GeoMean(true);
      }
    } else if (action === "harmmean-toggle") {
      /* homepage-round159：面板已關閉，開關課堂調和平均數 */
      if (window.__homepage159HarmMean) {
        window.__homepage159HarmMean(false);
      }
    } else if (action === "harmmean-clear") {
      /* homepage-round159：面板已關閉，清除調和平均數練習成績 */
      if (window.__homepage159HarmMean) {
        window.__homepage159HarmMean(true);
      }
    } else if (action === "rms-toggle") {
      /* homepage-round160：面板已關閉，開關課堂均方根 */
      if (window.__homepage160Rms) {
        window.__homepage160Rms(false);
      }
    } else if (action === "rms-clear") {
      /* homepage-round160：面板已關閉，清除均方根練習成績 */
      if (window.__homepage160Rms) {
        window.__homepage160Rms(true);
      }
    } else if (action === "trimmean-toggle") {
      /* homepage-round161：面板已關閉，開關課堂截尾平均數 */
      if (window.__homepage161TrimMean) {
        window.__homepage161TrimMean(false);
      }
    } else if (action === "trimmean-clear") {
      /* homepage-round161：面板已關閉，清除截尾平均數練習成績 */
      if (window.__homepage161TrimMean) {
        window.__homepage161TrimMean(true);
      }
    } else if (action === "midrange-toggle") {
      /* homepage-round162：面板已關閉，開關課堂中程數 */
      if (window.__homepage162MidRange) {
        window.__homepage162MidRange(false);
      }
    } else if (action === "midrange-clear") {
      /* homepage-round162：面板已關閉，清除中程數練習成績 */
      if (window.__homepage162MidRange) {
        window.__homepage162MidRange(true);
      }
    } else if (action === "cv-toggle") {
      /* homepage-round163：面板已關閉，開關課堂變異係數 */
      if (window.__homepage163Cv) {
        window.__homepage163Cv(false);
      }
    } else if (action === "cv-clear") {
      /* homepage-round163：面板已關閉，清除變異係數練習成績 */
      if (window.__homepage163Cv) {
        window.__homepage163Cv(true);
      }
    } else if (action === "skew-toggle") {
      /* homepage-round164：面板已關閉，開關課堂偏態係數 */
      if (window.__homepage164Skew) {
        window.__homepage164Skew(false);
      }
    } else if (action === "skew-clear") {
      /* homepage-round164：面板已關閉，清除偏態係數練習成績 */
      if (window.__homepage164Skew) {
        window.__homepage164Skew(true);
      }
    } else if (action === "kurt-toggle") {
      /* homepage-round165：面板已關閉，開關課堂峰度 */
      if (window.__homepage165Kurt) {
        window.__homepage165Kurt(false);
      }
    } else if (action === "kurt-clear") {
      /* homepage-round165：面板已關閉，清除峰度練習成績 */
      if (window.__homepage165Kurt) {
        window.__homepage165Kurt(true);
      }
    } else if (action === "qcoef-toggle") {
      /* homepage-round166：面板已關閉，開關課堂四分位差係數 */
      if (window.__homepage166Qcoef) {
        window.__homepage166Qcoef(false);
      }
    } else if (action === "qcoef-clear") {
      /* homepage-round166：面板已關閉，清除四分位差係數練習成績 */
      if (window.__homepage166Qcoef) {
        window.__homepage166Qcoef(true);
      }
    } else if (action === "medmad-toggle") {
      /* homepage-round167：面板已關閉，開關課堂中位數絕對偏差 */
      if (window.__homepage167MedMad) {
        window.__homepage167MedMad(false);
      }
    } else if (action === "medmad-clear") {
      /* homepage-round167：面板已關閉，清除中位數絕對偏差練習成績 */
      if (window.__homepage167MedMad) {
        window.__homepage167MedMad(true);
      }
    } else if (action === "se-toggle") {
      /* homepage-round168：面板已關閉，開關課堂標準誤 */
      if (window.__homepage168Se) {
        window.__homepage168Se(false);
      }
    } else if (action === "se-clear") {
      /* homepage-round168：面板已關閉，清除標準誤練習成績 */
      if (window.__homepage168Se) {
        window.__homepage168Se(true);
      }
    } else if (action === "ci-toggle") {
      /* homepage-round169：面板已關閉，開關課堂信賴區間 */
      if (window.__homepage169Ci) {
        window.__homepage169Ci(false);
      }
    } else if (action === "ci-clear") {
      /* homepage-round169：面板已關閉，清除信賴區間練習成績 */
      if (window.__homepage169Ci) {
        window.__homepage169Ci(true);
      }
    } else if (action === "ztest-toggle") {
      /* homepage-round170：面板已關閉，開關課堂檢定統計量 */
      if (window.__homepage170Ztest) {
        window.__homepage170Ztest(false);
      }
    } else if (action === "ztest-clear") {
      /* homepage-round170：面板已關閉，清除檢定統計量練習成績 */
      if (window.__homepage170Ztest) {
        window.__homepage170Ztest(true);
      }
    } else if (action === "pvalue-toggle") {
      /* homepage-round171：面板已關閉，開關課堂 p 值 */
      if (window.__homepage171Pvalue) {
        window.__homepage171Pvalue(false);
      }
    } else if (action === "pvalue-clear") {
      /* homepage-round171：面板已關閉，清除 p 值練習成績 */
      if (window.__homepage171Pvalue) {
        window.__homepage171Pvalue(true);
      }
    } else if (action === "effect-toggle") {
      /* homepage-round172：面板已關閉，開關課堂效果量 */
      if (window.__homepage172Effect) {
        window.__homepage172Effect(false);
      }
    } else if (action === "effect-clear") {
      /* homepage-round172：面板已關閉，清除效果量練習成績 */
      if (window.__homepage172Effect) {
        window.__homepage172Effect(true);
      }
    } else if (action === "power-toggle") {
      /* homepage-round173：面板已關閉，開關課堂檢定力 */
      if (window.__homepage173Power) {
        window.__homepage173Power(false);
      }
    } else if (action === "power-clear") {
      /* homepage-round173：面板已關閉，清除檢定力練習成績 */
      if (window.__homepage173Power) {
        window.__homepage173Power(true);
      }
    } else if (action === "sample-toggle") {
      /* homepage-round174：面板已關閉，開關課堂所需樣本數 */
      if (window.__homepage174Sample) {
        window.__homepage174Sample(false);
      }
    } else if (action === "sample-clear") {
      /* homepage-round174：面板已關閉，清除所需樣本數練習成績 */
      if (window.__homepage174Sample) {
        window.__homepage174Sample(true);
      }
    } else if (action === "predict-toggle") {
      /* homepage-round175：面板已關閉，開關課堂預測區間 */
      if (window.__homepage175Predict) {
        window.__homepage175Predict(false);
      }
    } else if (action === "predict-clear") {
      /* homepage-round175：面板已關閉，清除預測區間練習成績 */
      if (window.__homepage175Predict) {
        window.__homepage175Predict(true);
      }
    } else if (action === "sampsd-toggle") {
      /* homepage-round176：面板已關閉，開關課堂樣本標準差 */
      if (window.__homepage176SampSd) {
        window.__homepage176SampSd(false);
      }
    } else if (action === "sampsd-clear") {
      /* homepage-round176：面板已關閉，清除樣本標準差練習成績 */
      if (window.__homepage176SampSd) {
        window.__homepage176SampSd(true);
      }
    } else if (action === "df-toggle") {
      /* homepage-round177：面板已關閉，開關課堂自由度 */
      if (window.__homepage177Df) {
        window.__homepage177Df(false);
      }
    } else if (action === "df-clear") {
      /* homepage-round177：面板已關閉，清除自由度練習成績 */
      if (window.__homepage177Df) {
        window.__homepage177Df(true);
      }
    } else if (action === "tcrit-toggle") {
      /* homepage-round178：面板已關閉，開關課堂 t 臨界值 */
      if (window.__homepage178Tcrit) {
        window.__homepage178Tcrit(false);
      }
    } else if (action === "tcrit-clear") {
      /* homepage-round178：面板已關閉，清除 t 臨界值練習成績 */
      if (window.__homepage178Tcrit) {
        window.__homepage178Tcrit(true);
      }
    } else if (action === "margin-toggle") {
      /* homepage-round179：面板已關閉，開關課堂邊際誤差 */
      if (window.__homepage179Margin) {
        window.__homepage179Margin(false);
      }
    } else if (action === "margin-clear") {
      /* homepage-round179：面板已關閉，清除邊際誤差練習成績 */
      if (window.__homepage179Margin) {
        window.__homepage179Margin(true);
      }
    } else if (action === "tci-toggle") {
      /* homepage-round180：面板已關閉，開關課堂 t 信賴區間 */
      if (window.__homepage180Tci) {
        window.__homepage180Tci(false);
      }
    } else if (action === "tci-clear") {
      /* homepage-round180：面板已關閉，清除 t 信賴區間練習成績 */
      if (window.__homepage180Tci) {
        window.__homepage180Tci(true);
      }
    } else if (action === "ttest-toggle") {
      /* homepage-round181：面板已關閉，開關課堂 t 檢定統計量 */
      if (window.__homepage181Ttest) {
        window.__homepage181Ttest(false);
      }
    } else if (action === "ttest-clear") {
      /* homepage-round181：面板已關閉，清除 t 檢定統計量練習成績 */
      if (window.__homepage181Ttest) {
        window.__homepage181Ttest(true);
      }
    } else if (action === "tp-toggle") {
      /* homepage-round182：面板已關閉，開關課堂 t 檢定 p 值 */
      if (window.__homepage182Tp) {
        window.__homepage182Tp(false);
      }
    } else if (action === "tp-clear") {
      /* homepage-round182：面板已關閉，清除 t 檢定 p 值練習成績 */
      if (window.__homepage182Tp) {
        window.__homepage182Tp(true);
      }
    } else if (action === "alpha-toggle") {
      /* homepage-round183：面板已關閉，開關課堂第一型錯誤 α */
      if (window.__homepage183Alpha) {
        window.__homepage183Alpha(false);
      }
    } else if (action === "alpha-clear") {
      /* homepage-round183：面板已關閉，清除第一型錯誤 α 練習成績 */
      if (window.__homepage183Alpha) {
        window.__homepage183Alpha(true);
      }
    } else if (action === "beta-toggle") {
      /* homepage-round184：面板已關閉，開關課堂第二型錯誤 β */
      if (window.__homepage184Beta) {
        window.__homepage184Beta(false);
      }
    } else if (action === "beta-clear") {
      /* homepage-round184：面板已關閉，清除第二型錯誤 β 練習成績 */
      if (window.__homepage184Beta) {
        window.__homepage184Beta(true);
      }
    } else if (action === "critmean-toggle") {
      /* homepage-round185：面板已關閉，開關課堂臨界平均數 */
      if (window.__homepage185CritMean) {
        window.__homepage185CritMean(false);
      }
    } else if (action === "critmean-clear") {
      /* homepage-round185：面板已關閉，清除臨界平均數練習成績 */
      if (window.__homepage185CritMean) {
        window.__homepage185CritMean(true);
      }
    } else if (action === "onetail-toggle") {
      /* homepage-round186：面板已關閉，開關課堂單尾檢定 */
      if (window.__homepage186OneTail) {
        window.__homepage186OneTail(false);
      }
    } else if (action === "onetail-clear") {
      /* homepage-round186：面板已關閉，清除單尾檢定練習成績 */
      if (window.__homepage186OneTail) {
        window.__homepage186OneTail(true);
      }
    } else if (action === "corr-toggle") {
      /* homepage-round187：面板已關閉，開關課堂相關係數 */
      if (window.__homepage187Corr) {
        window.__homepage187Corr(false);
      }
    } else if (action === "corr-clear") {
      /* homepage-round187：面板已關閉，清除相關係數練習成績 */
      if (window.__homepage187Corr) {
        window.__homepage187Corr(true);
      }
    } else if (action === "reg-toggle") {
      /* homepage-round188：面板已關閉，開關課堂迴歸預測 */
      if (window.__homepage188Reg) {
        window.__homepage188Reg(false);
      }
    } else if (action === "reg-clear") {
      /* homepage-round188：面板已關閉，清除迴歸預測練習成績 */
      if (window.__homepage188Reg) {
        window.__homepage188Reg(true);
      }
    } else if (action === "predint-toggle") {
      /* homepage-round189：面板已關閉，開關課堂預測區間 */
      if (window.__homepage189PredInt) {
        window.__homepage189PredInt(false);
      }
    } else if (action === "predint-clear") {
      /* homepage-round189：面板已關閉，清除預測區間練習成績 */
      if (window.__homepage189PredInt) {
        window.__homepage189PredInt(true);
      }
    } else if (action === "slope-toggle") {
      /* homepage-round190：面板已關閉，開關課堂斜率檢定 */
      if (window.__homepage190Slope) {
        window.__homepage190Slope(false);
      }
    } else if (action === "slope-clear") {
      /* homepage-round190：面板已關閉，清除斜率檢定練習成績 */
      if (window.__homepage190Slope) {
        window.__homepage190Slope(true);
      }
    } else if (action === "ftest-toggle") {
      /* homepage-round191：面板已關閉，開關課堂迴歸 F 檢定 */
      if (window.__homepage191Ftest) {
        window.__homepage191Ftest(false);
      }
    } else if (action === "ftest-clear") {
      /* homepage-round191：面板已關閉，清除迴歸 F 檢定練習成績 */
      if (window.__homepage191Ftest) {
        window.__homepage191Ftest(true);
      }
    } else if (action === "rsq-toggle") {
      /* homepage-round192：面板已關閉，開關課堂決定係數 R² */
      if (window.__homepage192Rsq) {
        window.__homepage192Rsq(false);
      }
    } else if (action === "rsq-clear") {
      /* homepage-round192：面板已關閉，清除決定係數 R² 練習成績 */
      if (window.__homepage192Rsq) {
        window.__homepage192Rsq(true);
      }
    } else if (action === "rse-toggle") {
      /* homepage-round193：面板已關閉，開關課堂殘差標準誤 */
      if (window.__homepage193Rse) {
        window.__homepage193Rse(false);
      }
    } else if (action === "rse-clear") {
      /* homepage-round193：面板已關閉，清除殘差標準誤練習成績 */
      if (window.__homepage193Rse) {
        window.__homepage193Rse(true);
      }
    } else if (action === "lev-toggle") {
      /* homepage-round194：面板已關閉，開關課堂槓桿值 */
      if (window.__homepage194Lev) {
        window.__homepage194Lev(false);
      }
    } else if (action === "lev-clear") {
      /* homepage-round194：面板已關閉，清除槓桿值練習成績 */
      if (window.__homepage194Lev) {
        window.__homepage194Lev(true);
      }
    } else if (action === "cook-toggle") {
      /* homepage-round195：面板已關閉，開關課堂庫克距離 */
      if (window.__homepage195Cook) {
        window.__homepage195Cook(false);
      }
    } else if (action === "cook-clear") {
      /* homepage-round195：面板已關閉，清除庫克距離練習成績 */
      if (window.__homepage195Cook) {
        window.__homepage195Cook(true);
      }
    } else if (action === "stud-toggle") {
      /* homepage-round196：面板已關閉，開關課堂學生化殘差 */
      if (window.__homepage196Stud) {
        window.__homepage196Stud(false);
      }
    } else if (action === "stud-clear") {
      /* homepage-round196：面板已關閉，清除學生化殘差練習成績 */
      if (window.__homepage196Stud) {
        window.__homepage196Stud(true);
      }
    } else if (action === "dff-toggle") {
      /* homepage-round197：面板已關閉，開關課堂 DFFITS 影響力 */
      if (window.__homepage197Dff) {
        window.__homepage197Dff(false);
      }
    } else if (action === "dff-clear") {
      /* homepage-round197：面板已關閉，清除 DFFITS 影響力練習成績 */
      if (window.__homepage197Dff) {
        window.__homepage197Dff(true);
      }
    } else if (action === "dfb-toggle") {
      /* homepage-round198：面板已關閉，開關課堂 DFBETAS 斜率影響 */
      if (window.__homepage198Dfb) {
        window.__homepage198Dfb(false);
      }
    } else if (action === "dfb-clear") {
      /* homepage-round198：面板已關閉，清除 DFBETAS 斜率影響練習成績 */
      if (window.__homepage198Dfb) {
        window.__homepage198Dfb(true);
      }
    } else if (action === "press-toggle") {
      /* homepage-round199：面板已關閉，開關課堂 PRESS 與預測 R² */
      if (window.__homepage199Press) {
        window.__homepage199Press(false);
      }
    } else if (action === "press-clear") {
      /* homepage-round199：面板已關閉，清除 PRESS 與預測 R² 練習成績 */
      if (window.__homepage199Press) {
        window.__homepage199Press(true);
      }
    } else if (action === "gcv-toggle") {
      /* homepage-round208：面板已關閉，開關課堂 GCV 廣義交叉驗證模型選擇 */
      if (window.__homepage208Gcv) {
        window.__homepage208Gcv(false);
      }
    } else if (action === "gcv-clear") {
      /* homepage-round208：面板已關閉，清除 GCV 廣義交叉驗證模型選擇練習成績 */
      if (window.__homepage208Gcv) {
        window.__homepage208Gcv(true);
      }
    } else if (action === "fpe-toggle") {
      /* homepage-round209：面板已關閉，開關課堂 FPE 最終預測誤差模型選擇 */
      if (window.__homepage209Fpe) {
        window.__homepage209Fpe(false);
      }
    } else if (action === "fpe-clear") {
      /* homepage-round209：面板已關閉，清除 FPE 最終預測誤差模型選擇練習成績 */
      if (window.__homepage209Fpe) {
        window.__homepage209Fpe(true);
      }
    } else if (action === "hq-toggle") {
      /* homepage-round210：面板已關閉，開關課堂 Hannan-Quinn HQ 模型選擇 */
      if (window.__homepage210Hq) {
        window.__homepage210Hq(false);
      }
    } else if (action === "hq-clear") {
      /* homepage-round210：面板已關閉，清除 Hannan-Quinn HQ 模型選擇練習成績 */
      if (window.__homepage210Hq) {
        window.__homepage210Hq(true);
      }
    } else if (action === "caic-toggle") {
      /* homepage-round211：面板已關閉，開關課堂 CAIC 一致性 AIC 模型選擇 */
      if (window.__homepage211Caic) {
        window.__homepage211Caic(false);
      }
    } else if (action === "caic-clear") {
      /* homepage-round211：面板已關閉，清除 CAIC 一致性 AIC 模型選擇練習成績 */
      if (window.__homepage211Caic) {
        window.__homepage211Caic(true);
      }
    } else if (action === "kic-toggle") {
      /* homepage-round212：面板已關閉，開關課堂 KIC Kullback 資訊準則模型選擇 */
      if (window.__homepage212Kic) {
        window.__homepage212Kic(false);
      }
    } else if (action === "kic-clear") {
      /* homepage-round212：面板已關閉，清除 KIC Kullback 資訊準則模型選擇練習成績 */
      if (window.__homepage212Kic) {
        window.__homepage212Kic(true);
      }
    } else if (action === "aicc-toggle") {
      /* homepage-round213：面板已關閉，開關課堂 AICc 小樣本修正模型選擇 */
      if (window.__homepage213Aicc) {
        window.__homepage213Aicc(false);
      }
    } else if (action === "aicc-clear") {
      /* homepage-round213：面板已關閉，清除 AICc 小樣本修正模型選擇練習成績 */
      if (window.__homepage213Aicc) {
        window.__homepage213Aicc(true);
      }
    } else if (action === "ebic-toggle") {
      /* homepage-round214：面板已關閉，開關課堂 EBIC 擴展 BIC 模型選擇 */
      if (window.__homepage214Ebic) {
        window.__homepage214Ebic(false);
      }
    } else if (action === "ebic-clear") {
      /* homepage-round214：面板已關閉，清除 EBIC 擴展 BIC 模型選擇練習成績 */
      if (window.__homepage214Ebic) {
        window.__homepage214Ebic(true);
      }
    } else if (action === "mdl-toggle") {
      /* homepage-round215：面板已關閉，開關課堂 MDL 最小描述長度模型選擇 */
      if (window.__homepage215Mdl) {
        window.__homepage215Mdl(false);
      }
    } else if (action === "mdl-clear") {
      /* homepage-round215：面板已關閉，清除 MDL 最小描述長度模型選擇練習成績 */
      if (window.__homepage215Mdl) {
        window.__homepage215Mdl(true);
      }
    } else if (action === "s2-toggle") {
      /* homepage-round216：面板已關閉，開關課堂 s² 誤差變異估計模型選擇 */
      if (window.__homepage216S2) {
        window.__homepage216S2(false);
      }
    } else if (action === "s2-clear") {
      /* homepage-round216：面板已關閉，清除 s² 誤差變異估計模型選擇練習成績 */
      if (window.__homepage216S2) {
        window.__homepage216S2(true);
      }
    } else if (action === "nf-toggle") {
      /* homepage-round217：面板已關閉，開關課堂巢狀模型 F 檢定 */
      if (window.__homepage217Nf) {
        window.__homepage217Nf(false);
      }
    } else if (action === "nf-clear") {
      /* homepage-round217：面板已關閉，清除巢狀模型 F 檢定練習成績 */
      if (window.__homepage217Nf) {
        window.__homepage217Nf(true);
      }
    } else if (action === "lrt-toggle") {
      /* homepage-round218：面板已關閉，開關課堂似然比檢定 LRT */
      if (window.__homepage218Lrt) {
        window.__homepage218Lrt(false);
      }
    } else if (action === "lrt-clear") {
      /* homepage-round218：面板已關閉，清除似然比檢定 LRT 練習成績 */
      if (window.__homepage218Lrt) {
        window.__homepage218Lrt(true);
      }
    } else if (action === "wald-toggle") {
      /* homepage-round219：面板已關閉，開關課堂 Wald 檢定 */
      if (window.__homepage219Wald) {
        window.__homepage219Wald(false);
      }
    } else if (action === "wald-clear") {
      /* homepage-round219：面板已關閉，清除 Wald 檢定練習成績 */
      if (window.__homepage219Wald) {
        window.__homepage219Wald(true);
      }
    } else if (action === "scoretest-toggle") {
      /* homepage-round220：面板已關閉，開關課堂 Score 檢定 */
      if (window.__homepage220Score) {
        window.__homepage220Score(false);
      }
    } else if (action === "scoretest-clear") {
      /* homepage-round220：面板已關閉，清除 Score 檢定練習成績 */
      if (window.__homepage220Score) {
        window.__homepage220Score(true);
      }
    } else if (action === "chow-toggle") {
      /* homepage-round221：面板已關閉，開關課堂 Chow 檢定 */
      if (window.__homepage221Chow) {
        window.__homepage221Chow(false);
      }
    } else if (action === "chow-clear") {
      /* homepage-round221：面板已關閉，清除 Chow 檢定練習成績 */
      if (window.__homepage221Chow) {
        window.__homepage221Chow(true);
      }
    } else if (action === "white-toggle") {
      /* homepage-round222：面板已關閉，開關課堂 White 檢定 */
      if (window.__homepage222White) {
        window.__homepage222White(false);
      }
    } else if (action === "white-clear") {
      /* homepage-round222：面板已關閉，清除 White 檢定練習成績 */
      if (window.__homepage222White) {
        window.__homepage222White(true);
      }
    } else if (action === "bg-toggle") {
      /* homepage-round223：面板已關閉，開關課堂 Breusch-Godfrey 檢定 */
      if (window.__homepage223Bg) {
        window.__homepage223Bg(false);
      }
    } else if (action === "bg-clear") {
      /* homepage-round223：面板已關閉，清除 Breusch-Godfrey 檢定練習成績 */
      if (window.__homepage223Bg) {
        window.__homepage223Bg(true);
      }
    } else if (action === "lb-toggle") {
      /* homepage-round224：面板已關閉，開關課堂 Ljung-Box 檢定 */
      if (window.__homepage224Lb) {
        window.__homepage224Lb(false);
      }
    } else if (action === "lb-clear") {
      /* homepage-round224：面板已關閉，清除 Ljung-Box 檢定練習成績 */
      if (window.__homepage224Lb) {
        window.__homepage224Lb(true);
      }
    } else if (action === "bxp-toggle") {
      /* homepage-round225：面板已關閉，開關課堂 Box-Pierce 檢定 */
      if (window.__homepage225Bp) {
        window.__homepage225Bp(false);
      }
    } else if (action === "bxp-clear") {
      /* homepage-round225：面板已關閉，清除 Box-Pierce 檢定練習成績 */
      if (window.__homepage225Bp) {
        window.__homepage225Bp(true);
      }
    } else if (action === "arch-toggle") {
      /* homepage-round226：面板已關閉，開關課堂 ARCH 檢定 */
      if (window.__homepage226Arch) {
        window.__homepage226Arch(false);
      }
    } else if (action === "arch-clear") {
      /* homepage-round226：面板已關閉，清除 ARCH 檢定練習成績 */
      if (window.__homepage226Arch) {
        window.__homepage226Arch(true);
      }
    } else if (action === "vdc-toggle") {
      /* homepage-round291：面板已關閉，開關課堂二十分位距比 */
      if (window.__homepage291Vdc) {
        window.__homepage291Vdc(false);
      }
    } else if (action === "vdc-clear") {
      /* homepage-round291：面板已關閉，清除二十分位距比練習成績 */
      if (window.__homepage291Vdc) {
        window.__homepage291Vdc(true);
      }
    } else if (action === "tvdc-toggle") {
      /* homepage-round294：面板已關閉，開關課堂二十三分位距比 */
      if (window.__homepage294Tvdc) {
        window.__homepage294Tvdc(false);
      }
    } else if (action === "tvdc-clear") {
      /* homepage-round294：面板已關閉，清除二十三分位距比練習成績 */
      if (window.__homepage294Tvdc) {
        window.__homepage294Tvdc(true);
      }
    } else if (action === "qvdc-toggle") {
      /* homepage-round295：面板已關閉，開關課堂二十四分位距比 */
      if (window.__homepage295Qvdc) {
        window.__homepage295Qvdc(false);
      }
    } else if (action === "qvdc-clear") {
      /* homepage-round295：面板已關閉，清除二十四分位距比練習成績 */
      if (window.__homepage295Qvdc) {
        window.__homepage295Qvdc(true);
      }
    } else if (action === "spvdc-toggle") {
      /* homepage-round298：面板已關閉，開關課堂二十七分位距比 */
      if (window.__homepage298Spvdc) {
        window.__homepage298Spvdc(false);
      }
    } else if (action === "spvdc-clear") {
      /* homepage-round298：面板已關閉，清除二十七分位距比練習成績 */
      if (window.__homepage298Spvdc) {
        window.__homepage298Spvdc(true);
      }
    } else if (action === "ovdc-toggle") {
      /* homepage-round299：面板已關閉，開關課堂二十八分位距比 */
      if (window.__homepage299Ovdc) {
        window.__homepage299Ovdc(false);
      }
    } else if (action === "ovdc-clear") {
      /* homepage-round299：面板已關閉，清除二十八分位距比練習成績 */
      if (window.__homepage299Ovdc) {
        window.__homepage299Ovdc(true);
      }
    } else if (action === "nvdc-toggle") {
      /* homepage-round300：面板已關閉，開關課堂二十九分位距比 */
      if (window.__homepage300Nvdc) {
        window.__homepage300Nvdc(false);
      }
    } else if (action === "nvdc-clear") {
      /* homepage-round300：面板已關閉，清除二十九分位距比練習成績 */
      if (window.__homepage300Nvdc) {
        window.__homepage300Nvdc(true);
      }
    } else if (action === "trigvdc-toggle") {
      /* homepage-round301：面板已關閉，開關課堂三十分位距比 */
      if (window.__homepage301Trigvdc) {
        window.__homepage301Trigvdc(false);
      }
    } else if (action === "trigvdc-clear") {
      /* homepage-round301：面板已關閉，清除三十分位距比練習成績 */
      if (window.__homepage301Trigvdc) {
        window.__homepage301Trigvdc(true);
      }
    } else if (action === "utrigvdc-toggle") {
      /* homepage-round302：面板已關閉，開關課堂三十一分位距比 */
      if (window.__homepage302Utrigvdc) {
        window.__homepage302Utrigvdc(false);
      }
    } else if (action === "utrigvdc-clear") {
      /* homepage-round302：面板已關閉，清除三十一分位距比練習成績 */
      if (window.__homepage302Utrigvdc) {
        window.__homepage302Utrigvdc(true);
      }
    } else if (action === "dtrigvdc-toggle") {
      /* homepage-round303：面板已關閉，開關課堂三十二分位距比 */
      if (window.__homepage303Dtrigvdc) {
        window.__homepage303Dtrigvdc(false);
      }
    } else if (action === "dtrigvdc-clear") {
      /* homepage-round303：面板已關閉，清除三十二分位距比練習成績 */
      if (window.__homepage303Dtrigvdc) {
        window.__homepage303Dtrigvdc(true);
      }
    } else if (action === "ttrigvdc-toggle") {
      /* homepage-round304：面板已關閉，開關課堂三十三分位距比 */
      if (window.__homepage304Ttrigvdc) {
        window.__homepage304Ttrigvdc(false);
      }
    } else if (action === "ttrigvdc-clear") {
      /* homepage-round304：面板已關閉，清除三十三分位距比練習成績 */
      if (window.__homepage304Ttrigvdc) {
        window.__homepage304Ttrigvdc(true);
      }
    } else if (action === "qtrigvdc-toggle") {
      /* homepage-round305：面板已關閉，開關課堂三十四分位距比 */
      if (window.__homepage305Qtrigvdc) {
        window.__homepage305Qtrigvdc(false);
      }
    } else if (action === "qtrigvdc-clear") {
      /* homepage-round305：面板已關閉，清除三十四分位距比練習成績 */
      if (window.__homepage305Qtrigvdc) {
        window.__homepage305Qtrigvdc(true);
      }
    } else if (action === "qntrigvdc-toggle") {
      /* homepage-round306：面板已關閉，開關課堂三十五分位距比 */
      if (window.__homepage306Qntrigvdc) {
        window.__homepage306Qntrigvdc(false);
      }
    } else if (action === "qntrigvdc-clear") {
      /* homepage-round306：面板已關閉，清除三十五分位距比練習成績 */
      if (window.__homepage306Qntrigvdc) {
        window.__homepage306Qntrigvdc(true);
      }
    } else if (action === "sxtrigvdc-toggle") {
      /* homepage-round307：面板已關閉，開關課堂三十六分位距比 */
      if (window.__homepage307Sxtrigvdc) {
        window.__homepage307Sxtrigvdc(false);
      }
    } else if (action === "sxtrigvdc-clear") {
      /* homepage-round307：面板已關閉，清除三十六分位距比練習成績 */
      if (window.__homepage307Sxtrigvdc) {
        window.__homepage307Sxtrigvdc(true);
      }
    } else if (action === "sptrigvdc-toggle") {
      /* homepage-round308：面板已關閉，開關課堂三十七分位距比 */
      if (window.__homepage308Sptrigvdc) {
        window.__homepage308Sptrigvdc(false);
      }
    } else if (action === "sptrigvdc-clear") {
      /* homepage-round308：面板已關閉，清除三十七分位距比練習成績 */
      if (window.__homepage308Sptrigvdc) {
        window.__homepage308Sptrigvdc(true);
      }
    } else if (action === "ottrigvdc-toggle") {
      /* homepage-round309：面板已關閉，開關課堂三十八分位距比 */
      if (window.__homepage309Ottrigvdc) {
        window.__homepage309Ottrigvdc(false);
      }
    } else if (action === "ottrigvdc-clear") {
      /* homepage-round309：面板已關閉，清除三十八分位距比練習成績 */
      if (window.__homepage309Ottrigvdc) {
        window.__homepage309Ottrigvdc(true);
      }
    } else if (action === "nvtrigvdc-toggle") {
      /* homepage-round310：面板已關閉，開關課堂三十九分位距比 */
      if (window.__homepage310Nvtrigvdc) {
        window.__homepage310Nvtrigvdc(false);
      }
    } else if (action === "nvtrigvdc-clear") {
      /* homepage-round310：面板已關閉，清除三十九分位距比練習成績 */
      if (window.__homepage310Nvtrigvdc) {
        window.__homepage310Nvtrigvdc(true);
      }
    } else if (action === "qdtrigvdc-toggle") {
      /* homepage-round311：面板已關閉，開關課堂四十分位距比 */
      if (window.__homepage311Qdtrigvdc) {
        window.__homepage311Qdtrigvdc(false);
      }
    } else if (action === "qdtrigvdc-clear") {
      /* homepage-round311：面板已關閉，清除四十分位距比練習成績 */
      if (window.__homepage311Qdtrigvdc) {
        window.__homepage311Qdtrigvdc(true);
      }
    } else if (action === "uqdtrigvdc-toggle") {
      /* homepage-round312：面板已關閉，開關課堂四十一分位距比 */
      if (window.__homepage312Uqdtrigvdc) {
        window.__homepage312Uqdtrigvdc(false);
      }
    } else if (action === "uqdtrigvdc-clear") {
      /* homepage-round312：面板已關閉，清除四十一分位距比練習成績 */
      if (window.__homepage312Uqdtrigvdc) {
        window.__homepage312Uqdtrigvdc(true);
      }
    } else if (action === "dqdtrigvdc-toggle") {
      /* homepage-round313：面板已關閉，開關課堂四十二分位距比 */
      if (window.__homepage313Dqdtrigvdc) {
        window.__homepage313Dqdtrigvdc(false);
      }
    } else if (action === "dqdtrigvdc-clear") {
      /* homepage-round313：面板已關閉，清除四十二分位距比練習成績 */
      if (window.__homepage313Dqdtrigvdc) {
        window.__homepage313Dqdtrigvdc(true);
      }
    } else if (action === "tqdtrigvdc-toggle") {
      /* homepage-round314：面板已關閉，開關課堂四十三分位距比 */
      if (window.__homepage314Tqdtrigvdc) {
        window.__homepage314Tqdtrigvdc(false);
      }
    } else if (action === "tqdtrigvdc-clear") {
      /* homepage-round314：面板已關閉，清除四十三分位距比練習成績 */
      if (window.__homepage314Tqdtrigvdc) {
        window.__homepage314Tqdtrigvdc(true);
      }
    } else if (action === "qqdtrigvdc-toggle") {
      /* homepage-round315：面板已關閉，開關課堂四十四分位距比 */
      if (window.__homepage315Qqdtrigvdc) {
        window.__homepage315Qqdtrigvdc(false);
      }
    } else if (action === "qqdtrigvdc-clear") {
      /* homepage-round315：面板已關閉，清除四十四分位距比練習成績 */
      if (window.__homepage315Qqdtrigvdc) {
        window.__homepage315Qqdtrigvdc(true);
      }
    } else if (action === "qnqdtrigvdc-toggle") {
      /* homepage-round316：面板已關閉，開關課堂四十五分位距比 */
      if (window.__homepage316Qnqdtrigvdc) {
        window.__homepage316Qnqdtrigvdc(false);
      }
    } else if (action === "qnqdtrigvdc-clear") {
      /* homepage-round316：面板已關閉，清除四十五分位距比練習成績 */
      if (window.__homepage316Qnqdtrigvdc) {
        window.__homepage316Qnqdtrigvdc(true);
      }
    } else if (action === "xqdtrigvdc-toggle") {
      /* homepage-round317：面板已關閉，開關課堂四十六分位距比 */
      if (window.__homepage317Xqdtrigvdc) {
        window.__homepage317Xqdtrigvdc(false);
      }
    } else if (action === "xqdtrigvdc-clear") {
      /* homepage-round317：面板已關閉，清除四十六分位距比練習成績 */
      if (window.__homepage317Xqdtrigvdc) {
        window.__homepage317Xqdtrigvdc(true);
      }
    } else if (action === "sptqdtrigvdc-toggle") {
      /* homepage-round318：面板已關閉，開關課堂四十七分位距比 */
      if (window.__homepage318Sptqdtrigvdc) {
        window.__homepage318Sptqdtrigvdc(false);
      }
    } else if (action === "sptqdtrigvdc-clear") {
      /* homepage-round318：面板已關閉，清除四十七分位距比練習成績 */
      if (window.__homepage318Sptqdtrigvdc) {
        window.__homepage318Sptqdtrigvdc(true);
      }
    } else if (action === "oqdtrigvdc-toggle") {
      /* homepage-round319：面板已關閉，開關課堂四十八分位距比 */
      if (window.__homepage319Oqdtrigvdc) {
        window.__homepage319Oqdtrigvdc(false);
      }
    } else if (action === "oqdtrigvdc-clear") {
      /* homepage-round319：面板已關閉，清除四十八分位距比練習成績 */
      if (window.__homepage319Oqdtrigvdc) {
        window.__homepage319Oqdtrigvdc(true);
      }
    } else if (action === "nqdtrigvdc-toggle") {
      /* homepage-round320：面板已關閉，開關課堂四十九分位距比 */
      if (window.__homepage320Nqdtrigvdc) {
        window.__homepage320Nqdtrigvdc(false);
      }
    } else if (action === "nqdtrigvdc-clear") {
      /* homepage-round320：面板已關閉，清除四十九分位距比練習成績 */
      if (window.__homepage320Nqdtrigvdc) {
        window.__homepage320Nqdtrigvdc(true);
      }
    } else if (action === "fqdtrigvdc-toggle") {
      /* homepage-round321：面板已關閉，開關課堂五十分位距比 */
      if (window.__homepage321Fqdtrigvdc) {
        window.__homepage321Fqdtrigvdc(false);
      }
    } else if (action === "fqdtrigvdc-clear") {
      /* homepage-round321：面板已關閉，清除五十分位距比練習成績 */
      if (window.__homepage321Fqdtrigvdc) {
        window.__homepage321Fqdtrigvdc(true);
      }
    } else if (action === "ufqdtrigvdc-toggle") {
      /* homepage-round322：面板已關閉，開關課堂五十一分位距比 */
      if (window.__homepage322Ufqdtrigvdc) {
        window.__homepage322Ufqdtrigvdc(false);
      }
    } else if (action === "ufqdtrigvdc-clear") {
      /* homepage-round322：面板已關閉，清除五十一分位距比練習成績 */
      if (window.__homepage322Ufqdtrigvdc) {
        window.__homepage322Ufqdtrigvdc(true);
      }
    } else if (action === "dufqdtrigvdc-toggle") {
      /* homepage-round323：面板已關閉，開關課堂五十二分位距比 */
      if (window.__homepage323Ddufqdtrigvdc) {
        window.__homepage323Ddufqdtrigvdc(false);
      }
    } else if (action === "dufqdtrigvdc-clear") {
      /* homepage-round323：面板已關閉，清除五十二分位距比練習成績 */
      if (window.__homepage323Ddufqdtrigvdc) {
        window.__homepage323Ddufqdtrigvdc(true);
      }
    } else if (action === "trfqdtrigvdc-toggle") {
      /* homepage-round324：面板已關閉，開關課堂五十三分位距比 */
      if (window.__homepage324Ttrfqdtrigvdc) {
        window.__homepage324Ttrfqdtrigvdc(false);
      }
    } else if (action === "trfqdtrigvdc-clear") {
      /* homepage-round324：面板已關閉，清除五十三分位距比練習成績 */
      if (window.__homepage324Ttrfqdtrigvdc) {
        window.__homepage324Ttrfqdtrigvdc(true);
      }
    } else if (action === "qfqdtrigvdc-toggle") {
      /* homepage-round325：面板已關閉，開關課堂五十四分位距比 */
      if (window.__homepage325Qqfqdtrigvdc) {
        window.__homepage325Qqfqdtrigvdc(false);
      }
    } else if (action === "qfqdtrigvdc-clear") {
      /* homepage-round325：面板已關閉，清除五十四分位距比練習成績 */
      if (window.__homepage325Qqfqdtrigvdc) {
        window.__homepage325Qqfqdtrigvdc(true);
      }
    } else if (action === "qiqfqdtrigvdc-toggle") {
      /* homepage-round326：面板已關閉，開關課堂五十五分位距比 */
      if (window.__homepage326Qiqfqdtrigvdc) {
        window.__homepage326Qiqfqdtrigvdc(false);
      }
    } else if (action === "qiqfqdtrigvdc-clear") {
      /* homepage-round326：面板已關閉，清除五十五分位距比練習成績 */
      if (window.__homepage326Qiqfqdtrigvdc) {
        window.__homepage326Qiqfqdtrigvdc(true);
      }
    } else if (action === "sxqfqdtrigvdc-toggle") {
      /* homepage-round327：面板已關閉，開關課堂五十六分位距比 */
      if (window.__homepage327Sxqfqdtrigvdc) {
        window.__homepage327Sxqfqdtrigvdc(false);
      }
    } else if (action === "sxqfqdtrigvdc-clear") {
      /* homepage-round327：面板已關閉，清除五十六分位距比練習成績 */
      if (window.__homepage327Sxqfqdtrigvdc) {
        window.__homepage327Sxqfqdtrigvdc(true);
      }
    } else if (action === "sptqfqdtrigvdc-toggle") {
      /* homepage-round328：面板已關閉，開關課堂五十七分位距比 */
      if (window.__homepage328Sptqfqdtrigvdc) {
        window.__homepage328Sptqfqdtrigvdc(false);
      }
    } else if (action === "sptqfqdtrigvdc-clear") {
      /* homepage-round328：面板已關閉，清除五十七分位距比練習成績 */
      if (window.__homepage328Sptqfqdtrigvdc) {
        window.__homepage328Sptqfqdtrigvdc(true);
      }
    } else if (action === "ocqfqdtrigvdc-toggle") {
      /* homepage-round329：面板已關閉，開關課堂五十八分位距比 */
      if (window.__homepage329Ocqfqdtrigvdc) {
        window.__homepage329Ocqfqdtrigvdc(false);
      }
    } else if (action === "ocqfqdtrigvdc-clear") {
      /* homepage-round329：面板已關閉，清除五十八分位距比練習成績 */
      if (window.__homepage329Ocqfqdtrigvdc) {
        window.__homepage329Ocqfqdtrigvdc(true);
      }
    } else if (action === "nvqfqdtrigvdc-toggle") {
      /* homepage-round330：面板已關閉，開關課堂五十九分位距比 */
      if (window.__homepage330Nvqfqdtrigvdc) {
        window.__homepage330Nvqfqdtrigvdc(false);
      }
    } else if (action === "nvqfqdtrigvdc-clear") {
      /* homepage-round330：面板已關閉，清除五十九分位距比練習成績 */
      if (window.__homepage330Nvqfqdtrigvdc) {
        window.__homepage330Nvqfqdtrigvdc(true);
      }
    } else if (action === "sxgtrigvdc-toggle") {
      /* homepage-round331：面板已關閉，開關課堂六十分位距比 */
      if (window.__homepage331Sxgtrigvdc) {
        window.__homepage331Sxgtrigvdc(false);
      }
    } else if (action === "sxgtrigvdc-clear") {
      /* homepage-round331：面板已關閉，清除六十分位距比練習成績 */
      if (window.__homepage331Sxgtrigvdc) {
        window.__homepage331Sxgtrigvdc(true);
      }
    } else if (action === "usxgtrigvdc-toggle") {
      /* homepage-round332：面板已關閉，開關課堂六十一分位距比 */
      if (window.__homepage332Usxgtrigvdc) {
        window.__homepage332Usxgtrigvdc(false);
      }
    } else if (action === "usxgtrigvdc-clear") {
      /* homepage-round332：面板已關閉，清除六十一分位距比練習成績 */
      if (window.__homepage332Usxgtrigvdc) {
        window.__homepage332Usxgtrigvdc(true);
      }
    } else if (action === "dusxgtrigvdc-toggle") {
      /* homepage-round333：面板已關閉，開關課堂六十二分位距比 */
      if (window.__homepage333Dusxgtrigvdc) {
        window.__homepage333Dusxgtrigvdc(false);
      }
    } else if (action === "dusxgtrigvdc-clear") {
      /* homepage-round333：面板已關閉，清除六十二分位距比練習成績 */
      if (window.__homepage333Dusxgtrigvdc) {
        window.__homepage333Dusxgtrigvdc(true);
      }
    } else if (action === "trsxgtrigvdc-toggle") {
      /* homepage-round334：面板已關閉，開關課堂六十三分位距比 */
      if (window.__homepage334Trsxgtrigvdc) {
        window.__homepage334Trsxgtrigvdc(false);
      }
    } else if (action === "trsxgtrigvdc-clear") {
      /* homepage-round334：面板已關閉，清除六十三分位距比練習成績 */
      if (window.__homepage334Trsxgtrigvdc) {
        window.__homepage334Trsxgtrigvdc(true);
      }
    } else if (action === "qtsxgtrigvdc-toggle") {
      /* homepage-round335：面板已關閉，開關課堂六十四分位距比 */
      if (window.__homepage335Qtsxgtrigvdc) {
        window.__homepage335Qtsxgtrigvdc(false);
      }
    } else if (action === "qtsxgtrigvdc-clear") {
      /* homepage-round335：面板已關閉，清除六十四分位距比練習成績 */
      if (window.__homepage335Qtsxgtrigvdc) {
        window.__homepage335Qtsxgtrigvdc(true);
      }
    } else if (action === "qnqsxgtrigvdc-toggle") {
      /* homepage-round336：面板已關閉，開關課堂六十五分位距比 */
      if (window.__homepage336Qnqsxgtrigvdc) {
        window.__homepage336Qnqsxgtrigvdc(false);
      }
    } else if (action === "qnqsxgtrigvdc-clear") {
      /* homepage-round336：面板已關閉，清除六十五分位距比練習成績 */
      if (window.__homepage336Qnqsxgtrigvdc) {
        window.__homepage336Qnqsxgtrigvdc(true);
      }
    } else if (action === "sxqsxgtrigvdc-toggle") {
      /* homepage-round337：面板已關閉，開關課堂六十六分位距比 */
      if (window.__homepage337Sxqsxgtrigvdc) {
        window.__homepage337Sxqsxgtrigvdc(false);
      }
    } else if (action === "sxqsxgtrigvdc-clear") {
      /* homepage-round337：面板已關閉，清除六十六分位距比練習成績 */
      if (window.__homepage337Sxqsxgtrigvdc) {
        window.__homepage337Sxqsxgtrigvdc(true);
      }
    } else if (action === "sptsxgtrigvdc-toggle") {
      /* homepage-round338：面板已關閉，開關課堂六十七分位距比 */
      if (window.__homepage338Sptsxgtrigvdc) {
        window.__homepage338Sptsxgtrigvdc(false);
      }
    } else if (action === "sptsxgtrigvdc-clear") {
      /* homepage-round338：面板已關閉，清除六十七分位距比練習成績 */
      if (window.__homepage338Sptsxgtrigvdc) {
        window.__homepage338Sptsxgtrigvdc(true);
      }
    } else if (action === "octxgtrigvdc-toggle") {
      /* homepage-round339：面板已關閉，開關課堂六十八分位距比 */
      if (window.__homepage339Octxgtrigvdc) {
        window.__homepage339Octxgtrigvdc(false);
      }
    } else if (action === "octxgtrigvdc-clear") {
      /* homepage-round339：面板已關閉，清除六十八分位距比練習成績 */
      if (window.__homepage339Octxgtrigvdc) {
        window.__homepage339Octxgtrigvdc(true);
      }
    } else if (action === "nvsxgtrigvdc-toggle") {
      /* homepage-round340：面板已關閉，開關課堂六十九分位距比 */
      if (window.__homepage340Nvsxgtrigvdc) {
        window.__homepage340Nvsxgtrigvdc(false);
      }
    } else if (action === "nvsxgtrigvdc-clear") {
      /* homepage-round340：面板已關閉，清除六十九分位距比練習成績 */
      if (window.__homepage340Nvsxgtrigvdc) {
        window.__homepage340Nvsxgtrigvdc(true);
      }
    } else if (action === "sptgtrigvdc-toggle") {
      /* homepage-round341：面板已關閉，開關課堂七十分位距比 */
      if (window.__homepage341Sptgtrigvdc) {
        window.__homepage341Sptgtrigvdc(false);
      }
    } else if (action === "sptgtrigvdc-clear") {
      /* homepage-round341：面板已關閉，清除七十分位距比練習成績 */
      if (window.__homepage341Sptgtrigvdc) {
        window.__homepage341Sptgtrigvdc(true);
      }
    } else if (action === "usptgtrigvdc-toggle") {
      /* homepage-round342：面板已關閉，開關課堂七十一分位距比 */
      if (window.__homepage342Uusptgtrigvdc) {
        window.__homepage342Uusptgtrigvdc(false);
      }
    } else if (action === "usptgtrigvdc-clear") {
      /* homepage-round342：面板已關閉，清除七十一分位距比練習成績 */
      if (window.__homepage342Uusptgtrigvdc) {
        window.__homepage342Uusptgtrigvdc(true);
      }
    } else if (action === "dsptgtrigvdc-toggle") {
      /* homepage-round343：面板已關閉，開關課堂七十二分位距比 */
      if (window.__homepage343Ddsptgtrigvdc) {
        window.__homepage343Ddsptgtrigvdc(false);
      }
    } else if (action === "dsptgtrigvdc-clear") {
      /* homepage-round343：面板已關閉，清除七十二分位距比練習成績 */
      if (window.__homepage343Ddsptgtrigvdc) {
        window.__homepage343Ddsptgtrigvdc(true);
      }
    } else if (action === "tsptgtrigvdc-toggle") {
      /* homepage-round344：面板已關閉，開關課堂七十三分位距比 */
      if (window.__homepage344Ttsptgtrigvdc) {
        window.__homepage344Ttsptgtrigvdc(false);
      }
    } else if (action === "tsptgtrigvdc-clear") {
      /* homepage-round344：面板已關閉，清除七十三分位距比練習成績 */
      if (window.__homepage344Ttsptgtrigvdc) {
        window.__homepage344Ttsptgtrigvdc(true);
      }
    } else if (action === "qsptgtrigvdc-toggle") {
      /* homepage-round345：面板已關閉，開關課堂七十四分位距比 */
      if (window.__homepage345Qqsptgtrigvdc) {
        window.__homepage345Qqsptgtrigvdc(false);
      }
    } else if (action === "qsptgtrigvdc-clear") {
      /* homepage-round345：面板已關閉，清除七十四分位距比練習成績 */
      if (window.__homepage345Qqsptgtrigvdc) {
        window.__homepage345Qqsptgtrigvdc(true);
      }
    } else if (action === "qnsptgtrigvdc-toggle") {
      /* homepage-round346：面板已關閉，開關課堂七十五分位距比 */
      if (window.__homepage346Qqnsptgtrigvdc) {
        window.__homepage346Qqnsptgtrigvdc(false);
      }
    } else if (action === "qnsptgtrigvdc-clear") {
      /* homepage-round346：面板已關閉，清除七十五分位距比練習成績 */
      if (window.__homepage346Qqnsptgtrigvdc) {
        window.__homepage346Qqnsptgtrigvdc(true);
      }
    } else if (action === "ssptgtrigvdc-toggle") {
      /* homepage-round347：面板已關閉，開關課堂七十六分位距比 */
      if (window.__homepage347Qssptgtrigvdc) {
        window.__homepage347Qssptgtrigvdc(false);
      }
    } else if (action === "ssptgtrigvdc-clear") {
      /* homepage-round347：面板已關閉，清除七十六分位距比練習成績 */
      if (window.__homepage347Qssptgtrigvdc) {
        window.__homepage347Qssptgtrigvdc(true);
      }
    } else if (action === "seseptgtrigvdc-toggle") {
      /* homepage-round348：面板已關閉，開關課堂七十七分位距比 */
      if (window.__homepage348Qseseptgtrigvdc) {
        window.__homepage348Qseseptgtrigvdc(false);
      }
    } else if (action === "seseptgtrigvdc-clear") {
      /* homepage-round348：面板已關閉，清除七十七分位距比練習成績 */
      if (window.__homepage348Qseseptgtrigvdc) {
        window.__homepage348Qseseptgtrigvdc(true);
      }
    } else if (action === "seetgtrigvdc-toggle") {
      /* homepage-round349：面板已關閉，開關課堂七十八分位距比 */
      if (window.__homepage349Qseetgtrigvdc) {
        window.__homepage349Qseetgtrigvdc(false);
      }
    } else if (action === "seetgtrigvdc-clear") {
      /* homepage-round349：面板已關閉，清除七十八分位距比練習成績 */
      if (window.__homepage349Qseetgtrigvdc) {
        window.__homepage349Qseetgtrigvdc(true);
      }
    } else if (action === "svdc-toggle") {
      /* homepage-round297：面板已關閉，開關課堂二十六分位距比 */
      if (window.__homepage297Svdc) {
        window.__homepage297Svdc(false);
      }
    } else if (action === "neseptgtrigvdc-toggle") {
      /* homepage-round350：面板已關閉，開關課堂七十九分位距比 */
      if (window.__homepage350Qneseptgtrigvdc) {
        window.__homepage350Qneseptgtrigvdc(false);
      }
    } else if (action === "neseptgtrigvdc-clear") {
      /* homepage-round350：面板已關閉，清除七十九分位距比練習成績 */
      if (window.__homepage350Qneseptgtrigvdc) {
        window.__homepage350Qneseptgtrigvdc(true);
      }
    } else if (action === "octgtrigvdc-toggle") {
      /* homepage-round351：面板已關閉，開關課堂八十分位距比 */
      if (window.__homepage351Qoctgtrigvdc) {
        window.__homepage351Qoctgtrigvdc(false);
      }
    } else if (action === "octgtrigvdc-clear") {
      /* homepage-round351：面板已關閉，清除八十分位距比練習成績 */
      if (window.__homepage351Qoctgtrigvdc) {
        window.__homepage351Qoctgtrigvdc(true);
      }
    } else if (action === "uoctgtrigvdc-toggle") {
      /* homepage-round352：面板已關閉，開關課堂八十一分位距比 */
      if (window.__homepage352Quoctgtrigvdc) {
        window.__homepage352Quoctgtrigvdc(false);
      }
    } else if (action === "uoctgtrigvdc-clear") {
      /* homepage-round352：面板已關閉，清除八十一分位距比練習成績 */
      if (window.__homepage352Quoctgtrigvdc) {
        window.__homepage352Quoctgtrigvdc(true);
      }
    } else if (action === "doctgtrigvdc-toggle") {
      /* homepage-round353：面板已關閉，開關課堂八十二分位距比 */
      if (window.__homepage353Qdoctgtrigvdc) {
        window.__homepage353Qdoctgtrigvdc(false);
      }
    } else if (action === "doctgtrigvdc-clear") {
      /* homepage-round353：面板已關閉，清除八十二分位距比練習成績 */
      if (window.__homepage353Qdoctgtrigvdc) {
        window.__homepage353Qdoctgtrigvdc(true);
      }
    } else if (action === "toctgtrigvdc-toggle") {
      /* homepage-round354：面板已關閉，開關課堂八十三分位距比 */
      if (window.__homepage354Qtoctgtrigvdc) {
        window.__homepage354Qtoctgtrigvdc(false);
      }
    } else if (action === "toctgtrigvdc-clear") {
      /* homepage-round354：面板已關閉，清除八十三分位距比練習成績 */
      if (window.__homepage354Qtoctgtrigvdc) {
        window.__homepage354Qtoctgtrigvdc(true);
      }
    } else if (action === "qoctgtrigvdc-toggle") {
      /* homepage-round355：面板已關閉，開關課堂八十四分位距比 */
      if (window.__homepage355Qqoctgtrigvdc) {
        window.__homepage355Qqoctgtrigvdc(false);
      }
    } else if (action === "qoctgtrigvdc-clear") {
      /* homepage-round355：面板已關閉，清除八十四分位距比練習成績 */
      if (window.__homepage355Qqoctgtrigvdc) {
        window.__homepage355Qqoctgtrigvdc(true);
      }
    } else if (action === "qnoctgtrigvdc-toggle") {
      /* homepage-round356：面板已關閉，開關課堂八十五分位距比 */
      if (window.__homepage356Qqnoctgtrigvdc) {
        window.__homepage356Qqnoctgtrigvdc(false);
      }
    } else if (action === "qnoctgtrigvdc-clear") {
      /* homepage-round356：面板已關閉，清除八十五分位距比練習成績 */
      if (window.__homepage356Qqnoctgtrigvdc) {
        window.__homepage356Qqnoctgtrigvdc(true);
      }
    } else if (action === "soctgtrigvdc-toggle") {
      /* homepage-round357：面板已關閉，開關課堂八十六分位距比 */
      if (window.__homepage357Qsoctgtrigvdc) {
        window.__homepage357Qsoctgtrigvdc(false);
      }
    } else if (action === "soctgtrigvdc-clear") {
      /* homepage-round357：面板已關閉，清除八十六分位距比練習成績 */
      if (window.__homepage357Qsoctgtrigvdc) {
        window.__homepage357Qsoctgtrigvdc(true);
      }
    } else if (action === "seoctgtrigvdc-toggle") {
      /* homepage-round358：面板已關閉，開關課堂八十七分位距比 */
      if (window.__homepage358Qseoctgtrigvdc) {
        window.__homepage358Qseoctgtrigvdc(false);
      }
    } else if (action === "seoctgtrigvdc-clear") {
      /* homepage-round358：面板已關閉，清除八十七分位距比練習成績 */
      if (window.__homepage358Qseoctgtrigvdc) {
        window.__homepage358Qseoctgtrigvdc(true);
      }
    } else if (action === "ooctgtrigvdc-toggle") {
      /* homepage-round359：面板已關閉，開關課堂八十八分位距比 */
      if (window.__homepage359Qooctgtrigvdc) {
        window.__homepage359Qooctgtrigvdc(false);
      }
    } else if (action === "ooctgtrigvdc-clear") {
      /* homepage-round359：面板已關閉，清除八十八分位距比練習成績 */
      if (window.__homepage359Qooctgtrigvdc) {
        window.__homepage359Qooctgtrigvdc(true);
      }
    } else if (action === "noctgtrigvdc-toggle") {
      /* homepage-round360：面板已關閉，開關課堂八十九分位距比 */
      if (window.__homepage360Qnoctgtrigvdc) {
        window.__homepage360Qnoctgtrigvdc(false);
      }
    } else if (action === "noctgtrigvdc-clear") {
      /* homepage-round360：面板已關閉，清除八十九分位距比練習成績 */
      if (window.__homepage360Qnoctgtrigvdc) {
        window.__homepage360Qnoctgtrigvdc(true);
      }
    } else if (action === "nagtgtrigvdc-toggle") {
      /* homepage-round361：面板已關閉，開關課堂九十分位距比 */
      if (window.__homepage361Qnagtgtrigvdc) {
        window.__homepage361Qnagtgtrigvdc(false);
      }
    } else if (action === "nagtgtrigvdc-clear") {
      /* homepage-round361：面板已關閉，清除九十分位距比練習成績 */
      if (window.__homepage361Qnagtgtrigvdc) {
        window.__homepage361Qnagtgtrigvdc(true);
      }
    } else if (action === "unagtgtrigvdc-toggle") {
      /* homepage-round362：面板已關閉，開關課堂九十一分位距比 */
      if (window.__homepage362Qunagtgtrigvdc) {
        window.__homepage362Qunagtgtrigvdc(false);
      }
    } else if (action === "unagtgtrigvdc-clear") {
      /* homepage-round362：面板已關閉，清除九十一分位距比練習成績 */
      if (window.__homepage362Qunagtgtrigvdc) {
        window.__homepage362Qunagtgtrigvdc(true);
      }
    } else if (action === "duonagtgtrigvdc-toggle") {
      /* homepage-round363：面板已關閉，開關課堂九十二分位距比 */
      if (window.__homepage363Qduonagtgtrigvdc) {
        window.__homepage363Qduonagtgtrigvdc(false);
      }
    } else if (action === "duonagtgtrigvdc-clear") {
      /* homepage-round363：面板已關閉，清除九十二分位距比練習成績 */
      if (window.__homepage363Qduonagtgtrigvdc) {
        window.__homepage363Qduonagtgtrigvdc(true);
      }
    } else if (action === "trenagtgtrigvdc-toggle") {
      /* homepage-round364：面板已關閉，開關課堂九十三分位距比 */
      if (window.__homepage364Qtrenagtgtrigvdc) {
        window.__homepage364Qtrenagtgtrigvdc(false);
      }
    } else if (action === "trenagtgtrigvdc-clear") {
      /* homepage-round364：面板已關閉，清除九十三分位距比練習成績 */
      if (window.__homepage364Qtrenagtgtrigvdc) {
        window.__homepage364Qtrenagtgtrigvdc(true);
      }
    } else if (action === "quattuornagtgtrigvdc-toggle") {
      /* homepage-round365：面板已關閉，開關課堂九十四分位距比 */
      if (window.__homepage365Qquattuornagtgtrigvdc) {
        window.__homepage365Qquattuornagtgtrigvdc(false);
      }
    } else if (action === "quattuornagtgtrigvdc-clear") {
      /* homepage-round365：面板已關閉，清除九十四分位距比練習成績 */
      if (window.__homepage365Qquattuornagtgtrigvdc) {
        window.__homepage365Qquattuornagtgtrigvdc(true);
      }
    } else if (action === "quinnagtgtrigvdc-toggle") {
      /* homepage-round366：面板已關閉，開關課堂九十五分位距比 */
      if (window.__homepage366Qquinnagtgtrigvdc) {
        window.__homepage366Qquinnagtgtrigvdc(false);
      }
    } else if (action === "quinnagtgtrigvdc-clear") {
      /* homepage-round366：面板已關閉，清除九十五分位距比練習成績 */
      if (window.__homepage366Qquinnagtgtrigvdc) {
        window.__homepage366Qquinnagtgtrigvdc(true);
      }
    } else if (action === "sexnagtgtrigvdc-toggle") {
      /* homepage-round367：面板已關閉，開關課堂九十六分位距比 */
      if (window.__homepage367Qsexnagtgtrigvdc) {
        window.__homepage367Qsexnagtgtrigvdc(false);
      }
    } else if (action === "sexnagtgtrigvdc-clear") {
      /* homepage-round367：面板已關閉，清除九十六分位距比練習成績 */
      if (window.__homepage367Qsexnagtgtrigvdc) {
        window.__homepage367Qsexnagtgtrigvdc(true);
      }
    } else if (action === "septnagtgtrigvdc-toggle") {
      /* homepage-round368：面板已關閉，開關課堂九十七分位距比 */
      if (window.__homepage368Qseptnagtgtrigvdc) {
        window.__homepage368Qseptnagtgtrigvdc(false);
      }
    } else if (action === "septnagtgtrigvdc-clear") {
      /* homepage-round368：面板已關閉，清除九十七分位距比練習成績 */
      if (window.__homepage368Qseptnagtgtrigvdc) {
        window.__homepage368Qseptnagtgtrigvdc(true);
      }
    } else if (action === "octnagtgtrigvdc-toggle") {
      /* homepage-round369：面板已關閉，開關課堂九十八分位距比 */
      if (window.__homepage369Qoctnagtgtrigvdc) {
        window.__homepage369Qoctnagtgtrigvdc(false);
      }
    } else if (action === "octnagtgtrigvdc-clear") {
      /* homepage-round369：面板已關閉，清除九十八分位距比練習成績 */
      if (window.__homepage369Qoctnagtgtrigvdc) {
        window.__homepage369Qoctnagtgtrigvdc(true);
      }
    } else if (action === "novemnagtgtrigvdc-toggle") {
      /* homepage-round370：面板已關閉，開關課堂九十九分位距比 */
      if (window.__homepage370Qnovemnagtgtrigvdc) {
        window.__homepage370Qnovemnagtgtrigvdc(false);
      }
    } else if (action === "novemnagtgtrigvdc-clear") {
      /* homepage-round370：面板已關閉，清除九十九分位距比練習成績 */
      if (window.__homepage370Qnovemnagtgtrigvdc) {
        window.__homepage370Qnovemnagtgtrigvdc(true);
      }
    } else if (action === "uncentvdc-toggle") {
      /* homepage-round371：面板已關閉，開關課堂一百零一分位距比 */
      if (window.__homepage371Quncentvdc) {
        window.__homepage371Quncentvdc(false);
      }
    } else if (action === "uncentvdc-clear") {
      /* homepage-round371：面板已關閉，清除一百零一分位距比練習成績 */
      if (window.__homepage371Quncentvdc) {
        window.__homepage371Quncentvdc(true);
      }
    } else if (action === "duocentvdc-toggle") {
      /* homepage-round372：面板已關閉，開關課堂一百零二分位距比 */
      if (window.__homepage372Qduocentvdc) {
        window.__homepage372Qduocentvdc(false);
      }
    } else if (action === "duocentvdc-clear") {
      /* homepage-round372：面板已關閉，清除一百零二分位距比練習成績 */
      if (window.__homepage372Qduocentvdc) {
        window.__homepage372Qduocentvdc(true);
      }
    } else if (action === "trecentvdc-toggle") {
      /* homepage-round373：面板已關閉，開關課堂一百零三分位距比 */
      if (window.__homepage373Qtrecentvdc) {
        window.__homepage373Qtrecentvdc(false);
      }
    } else if (action === "trecentvdc-clear") {
      /* homepage-round373：面板已關閉，清除一百零三分位距比練習成績 */
      if (window.__homepage373Qtrecentvdc) {
        window.__homepage373Qtrecentvdc(true);
      }
    } else if (action === "quattuorcentvdc-toggle") {
      /* homepage-round374：面板已關閉，開關課堂一百零四分位距比 */
      if (window.__homepage374Qquattuorcentvdc) {
        window.__homepage374Qquattuorcentvdc(false);
      }
    } else if (action === "quattuorcentvdc-clear") {
      /* homepage-round374：面板已關閉，清除一百零四分位距比練習成績 */
      if (window.__homepage374Qquattuorcentvdc) {
        window.__homepage374Qquattuorcentvdc(true);
      }
    } else if (action === "quincentvdc-toggle") {
      /* homepage-round375：面板已關閉，開關課堂一百零五分位距比 */
      if (window.__homepage375Qquincentvdc) {
        window.__homepage375Qquincentvdc(false);
      }
    } else if (action === "quincentvdc-clear") {
      /* homepage-round375：面板已關閉，清除一百零五分位距比練習成績 */
      if (window.__homepage375Qquincentvdc) {
        window.__homepage375Qquincentvdc(true);
      }
    } else if (action === "sexcentvdc-toggle") {
      /* homepage-round376：面板已關閉，開關課堂一百零六分位距比 */
      if (window.__homepage376Qsexcentvdc) {
        window.__homepage376Qsexcentvdc(false);
      }
    } else if (action === "sexcentvdc-clear") {
      /* homepage-round376：面板已關閉，清除一百零六分位距比練習成績 */
      if (window.__homepage376Qsexcentvdc) {
        window.__homepage376Qsexcentvdc(true);
      }
    } else if (action === "septcentvdc-toggle") {
      /* homepage-round377：面板已關閉，開關課堂一百零七分位距比 */
      if (window.__homepage377Qseptcentvdc) {
        window.__homepage377Qseptcentvdc(false);
      }
    } else if (action === "septcentvdc-clear") {
      /* homepage-round377：面板已關閉，清除一百零七分位距比練習成績 */
      if (window.__homepage377Qseptcentvdc) {
        window.__homepage377Qseptcentvdc(true);
      }
    } else if (action === "octcentvdc-toggle") {
      /* homepage-round378：面板已關閉，開關課堂一百零八分位距比 */
      if (window.__homepage378Qoctcentvdc) {
        window.__homepage378Qoctcentvdc(false);
      }
    } else if (action === "octcentvdc-clear") {
      /* homepage-round378：面板已關閉，清除一百零八分位距比練習成績 */
      if (window.__homepage378Qoctcentvdc) {
        window.__homepage378Qoctcentvdc(true);
      }
    } else if (action === "novemcentvdc-toggle") {
      /* homepage-round379：面板已關閉，開關課堂一百零九分位距比 */
      if (window.__homepage379Qnovemcentvdc) {
        window.__homepage379Qnovemcentvdc(false);
      }
    } else if (action === "novemcentvdc-clear") {
      /* homepage-round379：面板已關閉，清除一百零九分位距比練習成績 */
      if (window.__homepage379Qnovemcentvdc) {
        window.__homepage379Qnovemcentvdc(true);
      }
    } else if (action === "decacentvdc-toggle") {
      /* homepage-round380：面板已關閉，開關課堂一百一十分位距比 */
      if (window.__homepage380Qdecacentvdc) {
        window.__homepage380Qdecacentvdc(false);
      }
    } else if (action === "decacentvdc-clear") {
      /* homepage-round380：面板已關閉，清除一百一十分位距比練習成績 */
      if (window.__homepage380Qdecacentvdc) {
        window.__homepage380Qdecacentvdc(true);
      }
    } else if (action === "undecacentvdc-toggle") {
      /* homepage-round381：面板已關閉，開關課堂一百一十一分位距比 */
      if (window.__homepage381Qundecacentvdc) {
        window.__homepage381Qundecacentvdc(false);
      }
    } else if (action === "undecacentvdc-clear") {
      /* homepage-round381：面板已關閉，清除一百一十一分位距比練習成績 */
      if (window.__homepage381Qundecacentvdc) {
        window.__homepage381Qundecacentvdc(true);
      }
    } else if (action === "duodecentvdc-toggle") {
      /* homepage-round382：面板已關閉，開關課堂一百一十二分位距比 */
      if (window.__homepage382Qduodecentvdc) {
        window.__homepage382Qduodecentvdc(false);
      }
    } else if (action === "duodecentvdc-clear") {
      /* homepage-round382：面板已關閉，清除一百一十二分位距比練習成績 */
      if (window.__homepage382Qduodecentvdc) {
        window.__homepage382Qduodecentvdc(true);
      }
    } else if (action === "tredecentvdc-toggle") {
      /* homepage-round383：面板已關閉，開關課堂一百一十三分位距比 */
      if (window.__homepage383Qtredecentvdc) {
        window.__homepage383Qtredecentvdc(false);
      }
    } else if (action === "tredecentvdc-clear") {
      /* homepage-round383：面板已關閉，清除一百一十三分位距比練習成績 */
      if (window.__homepage383Qtredecentvdc) {
        window.__homepage383Qtredecentvdc(true);
      }
    } else if (action === "quattuordecentvdc-toggle") {
      /* homepage-round384：面板已關閉，開關課堂一百一十四分位距比 */
      if (window.__homepage384Qquattuordecentvdc) {
        window.__homepage384Qquattuordecentvdc(false);
      }
    } else if (action === "quattuordecentvdc-clear") {
      /* homepage-round384：面板已關閉，清除一百一十四分位距比練習成績 */
      if (window.__homepage384Qquattuordecentvdc) {
        window.__homepage384Qquattuordecentvdc(true);
      }
    } else if (action === "quindecentvdc-toggle") {
      /* homepage-round385：面板已關閉，開關課堂一百一十五分位距比 */
      if (window.__homepage385Qquindecentvdc) {
        window.__homepage385Qquindecentvdc(false);
      }
    } else if (action === "quindecentvdc-clear") {
      /* homepage-round385：面板已關閉，清除一百一十五分位距比練習成績 */
      if (window.__homepage385Qquindecentvdc) {
        window.__homepage385Qquindecentvdc(true);
      }
    } else if (action === "sedecentvdc-toggle") {
      /* homepage-round386：面板已關閉，開關課堂一百一十六分位距比 */
      if (window.__homepage386Qsedecentvdc) {
        window.__homepage386Qsedecentvdc(false);
      }
    } else if (action === "sedecentvdc-clear") {
      /* homepage-round386：面板已關閉，清除一百一十六分位距比練習成績 */
      if (window.__homepage386Qsedecentvdc) {
        window.__homepage386Qsedecentvdc(true);
      }
    } else if (action === "septendecentvdc-toggle") {
      /* homepage-round387：面板已關閉，開關課堂一百一十七分位距比 */
      if (window.__homepage387Qseptendecentvdc) {
        window.__homepage387Qseptendecentvdc(false);
      }
    } else if (action === "septendecentvdc-clear") {
      /* homepage-round387：面板已關閉，清除一百一十七分位距比練習成績 */
      if (window.__homepage387Qseptendecentvdc) {
        window.__homepage387Qseptendecentvdc(true);
      }
    } else if (action === "octodecentvdc-toggle") {
      /* homepage-round388：面板已關閉，開關課堂一百一十八分位距比 */
      if (window.__homepage388Qoctodecentvdc) {
        window.__homepage388Qoctodecentvdc(false);
      }
    } else if (action === "octodecentvdc-clear") {
      /* homepage-round388：面板已關閉，清除一百一十八分位距比練習成績 */
      if (window.__homepage388Qoctodecentvdc) {
        window.__homepage388Qoctodecentvdc(true);
      }
    } else if (action === "viginticentvdc-toggle") {
      /* homepage-round390：面板已關閉，開關課堂一百二十分位距比 */
      if (window.__homepage390Qviginticentvdc) {
        window.__homepage390Qviginticentvdc(false);
      }
    } else if (action === "viginticentvdc-clear") {
      /* homepage-round390：面板已關閉，清除一百二十分位距比練習成績 */
      if (window.__homepage390Qviginticentvdc) {
        window.__homepage390Qviginticentvdc(true);
      }
    } else if (action === "unviginticentvdc-toggle") {
      /* homepage-round391：面板已關閉，開關課堂一百二十一分位距比 */
      if (window.__homepage391Qunviginticentvdc) {
        window.__homepage391Qunviginticentvdc(false);
      }
    } else if (action === "unviginticentvdc-clear") {
      /* homepage-round391：面板已關閉，清除一百二十一分位距比練習成績 */
      if (window.__homepage391Qunviginticentvdc) {
        window.__homepage391Qunviginticentvdc(true);
      }
    } else if (action === "duoviginticentvdc-toggle") {
      /* homepage-round392：面板已關閉，開關課堂一百二十二分位距比 */
      if (window.__homepage392Qduoviginticentvdc) {
        window.__homepage392Qduoviginticentvdc(false);
      }
    } else if (action === "duoviginticentvdc-clear") {
      /* homepage-round392：面板已關閉，清除一百二十二分位距比練習成績 */
      if (window.__homepage392Qduoviginticentvdc) {
        window.__homepage392Qduoviginticentvdc(true);
      }
    } else if (action === "treviginticentvdc-toggle") {
      /* homepage-round393：面板已關閉，開關課堂一百二十三分位距比 */
      if (window.__homepage393Qtreviginticentvdc) {
        window.__homepage393Qtreviginticentvdc(false);
      }
    } else if (action === "treviginticentvdc-clear") {
      /* homepage-round393：面板已關閉，清除一百二十三分位距比練習成績 */
      if (window.__homepage393Qtreviginticentvdc) {
        window.__homepage393Qtreviginticentvdc(true);
      }
    } else if (action === "quattuorviginticentvdc-toggle") {
      /* homepage-round394：面板已關閉，開關課堂一百二十四分位距比 */
      if (window.__homepage394Qquattuorviginticentvdc) {
        window.__homepage394Qquattuorviginticentvdc(false);
      }
    } else if (action === "quattuorviginticentvdc-clear") {
      /* homepage-round394：面板已關閉，清除一百二十四分位距比練習成績 */
      if (window.__homepage394Qquattuorviginticentvdc) {
        window.__homepage394Qquattuorviginticentvdc(true);
      }
    } else if (action === "quinviginticentvdc-toggle") {
      /* homepage-round395：面板已關閉，開關課堂一百二十五分位距比 */
      if (window.__homepage395Qquinviginticentvdc) {
        window.__homepage395Qquinviginticentvdc(false);
      }
    } else if (action === "quinviginticentvdc-clear") {
      /* homepage-round395：面板已關閉，清除一百二十五分位距比練習成績 */
      if (window.__homepage395Qquinviginticentvdc) {
        window.__homepage395Qquinviginticentvdc(true);
      }
    } else if (action === "sexviginticentvdc-toggle") {
      /* homepage-round396：面板已關閉，開關課堂一百二十六分位距比 */
      if (window.__homepage396Qsexviginticentvdc) {
        window.__homepage396Qsexviginticentvdc(false);
      }
    } else if (action === "sexviginticentvdc-clear") {
      /* homepage-round396：面板已關閉，清除一百二十六分位距比練習成績 */
      if (window.__homepage396Qsexviginticentvdc) {
        window.__homepage396Qsexviginticentvdc(true);
      }
    } else if (action === "septenviginticentvdc-toggle") {
      /* homepage-round397：面板已關閉，開關課堂一百二十七分位距比 */
      if (window.__homepage397Qseptenviginticentvdc) {
        window.__homepage397Qseptenviginticentvdc(false);
      }
    } else if (action === "septenviginticentvdc-clear") {
      /* homepage-round397：面板已關閉，清除一百二十七分位距比練習成績 */
      if (window.__homepage397Qseptenviginticentvdc) {
        window.__homepage397Qseptenviginticentvdc(true);
      }
    } else if (action === "novemviginticentvdc-toggle") {
      /* homepage-round399：面板已關閉，開關課堂一百二十九分位距比 */
      if (window.__homepage399Qnovemviginticentvdc) {
        window.__homepage399Qnovemviginticentvdc(false);
      }
    } else if (action === "novemviginticentvdc-clear") {
      /* homepage-round399：面板已關閉，清除一百二十九分位距比練習成績 */
      if (window.__homepage399Qnovemviginticentvdc) {
        window.__homepage399Qnovemviginticentvdc(true);
      }
    } else if (action === "novemtriginticentvdc-toggle") {
      /* homepage-round409：面板已關閉，開關課堂一百三十九分位距比 */
      if (window.__homepage409Qnovemtriginticentvdc) {
        window.__homepage409Qnovemtriginticentvdc(false);
      }
    } else if (action === "novemtriginticentvdc-clear") {
      /* homepage-round409：面板已關閉，清除一百三十九分位距比練習成績 */
      if (window.__homepage409Qnovemtriginticentvdc) {
        window.__homepage409Qnovemtriginticentvdc(true);
      }
      /* homepage-round409：一百三十九分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F202", "開關課堂一百三十九分位距比（大圖依 x 分低半與高半，各算一百三十九分位距散布（組內殘差排好後 P99.28 減 P0.72，只看中間一百三十九分之一百三十七），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「一百三十九分位距」）"],
      ["Shift+Ctrl+Alt+F202", "清除一百三十九分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "quadraginticentvdc-toggle") {
      /* homepage-round410：面板已關閉，開關課堂一百四十分位距比 */
      if (window.__homepage410Qquadraginticentvdc) {
        window.__homepage410Qquadraginticentvdc(false);
      }
    } else if (action === "quadraginticentvdc-clear") {
      /* homepage-round410：面板已關閉，清除一百四十分位距比練習成績 */
      if (window.__homepage410Qquadraginticentvdc) {
        window.__homepage410Qquadraginticentvdc(true);
      }
      /* homepage-round410：一百四十分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F203", "開關課堂一百四十分位距比（大圖依 x 分低半與高半，各算一百四十分位距散布（組內殘差排好後 P99.29 減 P0.71，只看中間一百四十分之一百三十八），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「一百四十分位距」）"],
    } else if (action === "unquadraginticentvdc-toggle") {
      /* homepage-round411：面板已關閉，開關課堂一百四十一分位距比 */
      if (window.__homepage411Qununquadraginticentvdc) {
        window.__homepage411Qununquadraginticentvdc(false);
      }
    } else if (action === "unquadraginticentvdc-clear") {
      /* homepage-round411：面板已關閉，清除一百四十一分位距比練習成績 */
      if (window.__homepage411Qununquadraginticentvdc) {
        window.__homepage411Qununquadraginticentvdc(true);
      }
      /* homepage-round411：一百四十一分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F204", "開關課堂一百四十一分位距比（大圖依 x 分低半與高半，各算一百四十一分位距散布（組內殘差排好後 P99.29 減 P0.71，只看中間一百四十一分之一百三十九），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「一百四十一分位距」）"],
      ["Shift+Ctrl+Alt+F204", "清除一百四十一分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "duoquadraginticentvdc-toggle") {
      /* homepage-round412：面板已關閉，開關課堂一百四十二分位距比 */
      if (window.__homepage412Qduoquadraginticentvdc) {
        window.__homepage412Qduoquadraginticentvdc(false);
      }
    } else if (action === "duoquadraginticentvdc-clear") {
      /* homepage-round412：面板已關閉，清除一百四十二分位距比練習成績 */
      if (window.__homepage412Qduoquadraginticentvdc) {
        window.__homepage412Qduoquadraginticentvdc(true);
      }
      /* homepage-round412：一百四十二分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F205", "開關課堂一百四十二分位距比（大圖依 x 分低半與高半，各算一百四十二分位距散布（組內殘差排好後 P99.30 減 P0.70，只看中間一百四十二分之一百四十），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「一百四十二分位距」）"],
      ["Shift+Ctrl+Alt+F205", "清除一百四十二分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "triquadraginticentvdc-toggle") {
      /* homepage-round413：面板已關閉，開關課堂一百四十三分位距比 */
      if (window.__homepage413Qtriquadraginticentvdc) {
        window.__homepage413Qtriquadraginticentvdc(false);
      }
    } else if (action === "triquadraginticentvdc-clear") {
      /* homepage-round413：面板已關閉，清除一百四十三分位距比練習成績 */
      if (window.__homepage413Qtriquadraginticentvdc) {
        window.__homepage413Qtriquadraginticentvdc(true);
      }
      /* homepage-round413：一百四十三分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F206", "開關課堂一百四十三分位距比（大圖依 x 分低半與高半，各算一百四十三分位距散布（組內殘差排好後 P99.30 減 P0.70，只看中間一百四十三分之一百四十一），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「一百四十三分位距」）"],
      ["Shift+Ctrl+Alt+F206", "清除一百四十三分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "quadriquadraginticentvdc-toggle") {
      /* homepage-round414：面板已關閉，開關課堂一百四十四分位距比 */
      if (window.__homepage414Qquadriquadraginticentvdc) {
        window.__homepage414Qquadriquadraginticentvdc(false);
      }
    } else if (action === "quadriquadraginticentvdc-clear") {
      /* homepage-round414：面板已關閉，清除一百四十四分位距比練習成績 */
      if (window.__homepage414Qquadriquadraginticentvdc) {
        window.__homepage414Qquadriquadraginticentvdc(true);
      }
      /* homepage-round414：一百四十四分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F207", "開關課堂一百四十四分位距比（大圖依 x 分低半與高半，各算一百四十四分位距散布（組內殘差排好後 P99.31 減 P0.69，只看中間一百四十四分之一百四十二），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「一百四十四分位距」）"],
      ["Shift+Ctrl+Alt+F207", "清除一百四十四分位距比練習成績（按兩次確認，Esc 關閉）"],
      ["Shift+Ctrl+Alt+F203", "清除一百四十分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "quinquequadraginticentvdc-toggle") {
      /* homepage-round415：面板已關閉，開關課堂一百四十五分位距比 */
      if (window.__homepage415Qquinquequadraginticentvdc) {
        window.__homepage415Qquinquequadraginticentvdc(false);
      }
    } else if (action === "quinquequadraginticentvdc-clear") {
      /* homepage-round415：面板已關閉，清除一百四十五分位距比練習成績 */
      if (window.__homepage415Qquinquequadraginticentvdc) {
        window.__homepage415Qquinquequadraginticentvdc(true);
      }
      /* homepage-round415：一百四十五分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F208", "開關課堂一百四十五分位距比（大圖依 x 分低半與高半，各算一百四十五分位距散布（組內殘差排好後 P99.31 減 P0.69，只看中間一百四十五分之一百四十三），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「一百四十五分位距」）"],
      ["Shift+Ctrl+Alt+F208", "清除一百四十五分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "sexquadraginticentvdc-toggle") {
      /* homepage-round416：面板已關閉，開關課堂一百四十六分位距比 */
      if (window.__homepage416Qsexquadraginticentvdc) {
        window.__homepage416Qsexquadraginticentvdc(false);
      }
    } else if (action === "sexquadraginticentvdc-clear") {
      /* homepage-round416：面板已關閉，清除一百四十六分位距比練習成績 */
      if (window.__homepage416Qsexquadraginticentvdc) {
        window.__homepage416Qsexquadraginticentvdc(true);
      }
      /* homepage-round416：一百四十六分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F209", "開關課堂一百四十六分位距比（大圖依 x 分低半與高半，各算一百四十六分位距散布（組內殘差排好後 P99.32 減 P0.68，只看中間一百四十六分之一百四十四），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「一百四十六分位距」）"],
      ["Shift+Ctrl+Alt+F209", "清除一百四十六分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "septquadraginticentvdc-toggle") {
      /* homepage-round417：面板已關閉，開關課堂一百四十七分位距比 */
      if (window.__homepage417Qseptquadraginticentvdc) {
        window.__homepage417Qseptquadraginticentvdc(false);
      }
    } else if (action === "septquadraginticentvdc-clear") {
      /* homepage-round417：面板已關閉，清除一百四十七分位距比練習成績 */
      if (window.__homepage417Qseptquadraginticentvdc) {
        window.__homepage417Qseptquadraginticentvdc(true);
      }
      /* homepage-round417：一百四十七分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F210", "開關課堂一百四十七分位距比（大圖依 x 分低半與高半，各算一百四十七分位距散布（組內殘差排好後 P99.32 減 P0.68，只看中間一百四十七分之一百四十五），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「一百四十七分位距」）"],
      ["Shift+Ctrl+Alt+F210", "清除一百四十七分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "octoquadraginticentvdc-toggle") {
      /* homepage-round418：面板已關閉，開關課堂一百四十八分位距比 */
      if (window.__homepage418Qoctoquadraginticentvdc) {
        window.__homepage418Qoctoquadraginticentvdc(false);
      }
    } else if (action === "octoquadraginticentvdc-clear") {
      /* homepage-round418：面板已關閉，清除一百四十八分位距比練習成績 */
      if (window.__homepage418Qoctoquadraginticentvdc) {
        window.__homepage418Qoctoquadraginticentvdc(true);
      }
      /* homepage-round418：一百四十八分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F211", "開關課堂一百四十八分位距比（大圖依 x 分低半與高半，各算一百四十八分位距散布（組內殘差排好後 P99.32 減 P0.68，只看中間一百四十八分之一百四十六），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「一百四十八分位距」）"],
      ["Shift+Ctrl+Alt+F211", "清除一百四十八分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "novemquadraginticentvdc-toggle") {
      /* homepage-round419：面板已關閉，開關課堂一百四十九分位距比 */
      if (window.__homepage419Qnovemquadraginticentvdc) {
        window.__homepage419Qnovemquadraginticentvdc(false);
      }
    } else if (action === "novemquadraginticentvdc-clear") {
      /* homepage-round419：面板已關閉，清除一百四十九分位距比練習成績 */
      if (window.__homepage419Qnovemquadraginticentvdc) {
        window.__homepage419Qnovemquadraginticentvdc(true);
      }
      /* homepage-round419：一百四十九分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F212", "開關課堂一百四十九分位距比（大圖依 x 分低半與高半，各算一百四十九分位距散布（組內殘差排好後 P99.33 減 P0.67，只看中間一百四十九分之一百四十七），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「一百四十九分位距」）"],
      ["Shift+Ctrl+Alt+F212", "清除一百四十九分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "quinquaginticentvdc-toggle") {
      /* homepage-round420：面板已關閉，開關課堂一百五十分位距比 */
      if (window.__homepage420Qquinquaginticentvdc) {
        window.__homepage420Qquinquaginticentvdc(false);
      }
    } else if (action === "quinquaginticentvdc-clear") {
      /* homepage-round420：面板已關閉，清除一百五十分位距比練習成績 */
      if (window.__homepage420Qquinquaginticentvdc) {
        window.__homepage420Qquinquaginticentvdc(true);
      }
      /* homepage-round420：一百五十分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F213", "開關課堂一百五十分位距比（大圖依 x 分低半與高半，各算一百五十分位距散布（組內殘差排好後 P99.33 減 P0.67，只看中間一百五十分之一百四十八），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「一百五十分位距」）"],
      ["Shift+Ctrl+Alt+F213", "清除一百五十分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "unquinquaginticentvdc-toggle") {
      /* homepage-round421：面板已關閉，開關課堂一百五十一分位距比 */
      if (window.__homepage421Qununquinquaginticentvdc) {
        window.__homepage421Qununquinquaginticentvdc(false);
      }
    } else if (action === "unquinquaginticentvdc-clear") {
      /* homepage-round421：面板已關閉，清除一百五十一分位距比練習成績 */
      if (window.__homepage421Qununquinquaginticentvdc) {
        window.__homepage421Qununquinquaginticentvdc(true);
      }
      /* homepage-round421：一百五十一分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F214", "開關課堂一百五十一分位距比（大圖依 x 分低半與高半，各算一百五十一分位距散布（組內殘差排好後 P99.34 減 P0.66，只看中間一百五十一分之一百四十九），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「一百五十一分位距」）"],
      ["Shift+Ctrl+Alt+F214", "清除一百五十一分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "duoquinquaginticentvdc-toggle") {
      /* homepage-round422：面板已關閉，開關課堂一百五十二分位距比 */
      if (window.__homepage422Qduoquinquaginticentvdc) {
        window.__homepage422Qduoquinquaginticentvdc(false);
      }
    } else if (action === "duoquinquaginticentvdc-clear") {
      /* homepage-round422：面板已關閉，清除一百五十二分位距比練習成績 */
      if (window.__homepage422Qduoquinquaginticentvdc) {
        window.__homepage422Qduoquinquaginticentvdc(true);
      }
      /* homepage-round422：一百五十二分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F215", "開關課堂一百五十二分位距比（大圖依 x 分低半與高半，各算一百五十二分位距散布（組內殘差排好後 P99.34 減 P0.66，只看中間一百五十二分之一百五十），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「一百五十二分位距」）"],
      ["Shift+Ctrl+Alt+F215", "清除一百五十二分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "triquinquaginticentvdc-toggle") {
      /* homepage-round423：面板已關閉，開關課堂一百五十三分位距比 */
      if (window.__homepage423Qtriquinquaginticentvdc) {
        window.__homepage423Qtriquinquaginticentvdc(false);
      }
    } else if (action === "triquinquaginticentvdc-clear") {
      /* homepage-round423：面板已關閉，清除一百五十三分位距比練習成績 */
      if (window.__homepage423Qtriquinquaginticentvdc) {
        window.__homepage423Qtriquinquaginticentvdc(true);
      }
      /* homepage-round423：一百五十三分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F216", "開關課堂一百五十三分位距比（大圖依 x 分低半與高半，各算一百五十三分位距散布（組內殘差排好後 P99.35 減 P0.65，只看中間一百五十三分之一百五十二），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「一百五十三分位距」）"],
      ["Shift+Ctrl+Alt+F216", "清除一百五十三分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "quadriquinquaginticentvdc-toggle") {
      /* homepage-round424：面板已關閉，開關課堂一百五十四分位距比 */
      if (window.__homepage424Qquadriquinquaginticentvdc) {
        window.__homepage424Qquadriquinquaginticentvdc(false);
      }
    } else if (action === "quadriquinquaginticentvdc-clear") {
      /* homepage-round424：面板已關閉，清除一百五十四分位距比練習成績 */
      if (window.__homepage424Qquadriquinquaginticentvdc) {
        window.__homepage424Qquadriquinquaginticentvdc(true);
      }
      /* homepage-round424：一百五十四分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F217", "開關課堂一百五十四分位距比（大圖依 x 分低半與高半，各算一百五十四分位距散布（組內殘差排好後 P99.35 減 P0.65，只看中間一百五十四分之一百五十一三），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「一百五十四分位距」）"],
      ["Shift+Ctrl+Alt+F217", "清除一百五十四分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "quinquiquinquaginticentvdc-toggle") {
      /* homepage-round425：面板已關閉，開關課堂一百五十五分位距比 */
      if (window.__homepage425Qquinquiquinquaginticentvdc) {
        window.__homepage425Qquinquiquinquaginticentvdc(false);
      }
    } else if (action === "quinquiquinquaginticentvdc-clear") {
      /* homepage-round425：面板已關閉，清除一百五十五分位距比練習成績 */
      if (window.__homepage425Qquinquiquinquaginticentvdc) {
        window.__homepage425Qquinquiquinquaginticentvdc(true);
      }
      /* homepage-round425：一百五十五分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F218", "開關課堂一百五十五分位距比（大圖依 x 分低半與高半，各算一百五十五分位距散布（組內殘差排好後 P99.35 減 P0.65，只看中間一百五十五分之一百五十三），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「一百五十五分位距」）"],
      ["Shift+Ctrl+Alt+F218", "清除一百五十五分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "sexquinquaginticentvdc-toggle") {
      /* homepage-round426：面板已關閉，開關課堂一百五十六分位距比 */
      if (window.__homepage426Qsexquinquaginticentvdc) {
        window.__homepage426Qsexquinquaginticentvdc(false);
      }
    } else if (action === "sexquinquaginticentvdc-clear") {
      /* homepage-round426：面板已關閉，清除一百五十六分位距比練習成績 */
      if (window.__homepage426Qsexquinquaginticentvdc) {
        window.__homepage426Qsexquinquaginticentvdc(true);
      }
      /* homepage-round426：一百五十六分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F219", "開關課堂一百五十六分位距比（大圖依 x 分低半與高半，各算一百五十六分位距散布（組內殘差排好後 P99.36 減 P0.64，只看中間一百五十六分之一百五十四），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「一百五十六分位距」）"],
      ["Shift+Ctrl+Alt+F219", "清除一百五十六分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "septemquinquaginticentvdc-toggle") {
      /* homepage-round427：面板已關閉，開關課堂一百五十七分位距比 */
      if (window.__homepage427Qseptemquinquaginticentvdc) {
        window.__homepage427Qseptemquinquaginticentvdc(false);
      }
    } else if (action === "septemquinquaginticentvdc-clear") {
      /* homepage-round427：面板已關閉，清除一百五十七分位距比練習成績 */
      if (window.__homepage427Qseptemquinquaginticentvdc) {
        window.__homepage427Qseptemquinquaginticentvdc(true);
      }
      /* homepage-round427：一百五十七分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F220", "開關課堂一百五十七分位距比（大圖依 x 分低半與高半，各算一百五十七分位距散布（組內殘差排好後 P99.36 減 P0.64，只看中間一百五十七分之一百五十五），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「一百五十七分位距」）"],
      ["Shift+Ctrl+Alt+F220", "清除一百五十七分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "octoquinquaginticentvdc-toggle") {
      /* homepage-round428：面板已關閉，開關課堂一百五十八分位距比 */
      if (window.__homepage428Qoctoquinquaginticentvdc) {
        window.__homepage428Qoctoquinquaginticentvdc(false);
      }
    } else if (action === "octoquinquaginticentvdc-clear") {
      /* homepage-round428：面板已關閉，清除一百五十八分位距比練習成績 */
      if (window.__homepage428Qoctoquinquaginticentvdc) {
        window.__homepage428Qoctoquinquaginticentvdc(true);
      }
      /* homepage-round428：一百五十八分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F221", "開關課堂一百五十八分位距比（大圖依 x 分低半與高半，各算一百五十八分位距散布（組內殘差排好後 P99.37 減 P0.63，只看中間一百五十八分之一百五十六），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「一百五十八分位距」）"],
      ["Shift+Ctrl+Alt+F221", "清除一百五十八分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "novemquinquaginticentvdc-toggle") {
      /* homepage-round429：面板已關閉，開關課堂一百五十九分位距比 */
      if (window.__homepage429Qnovemquinquaginticentvdc) {
        window.__homepage429Qnovemquinquaginticentvdc(false);
      }
    } else if (action === "novemquinquaginticentvdc-clear") {
      /* homepage-round429：面板已關閉，清除一百五十九分位距比練習成績 */
      if (window.__homepage429Qnovemquinquaginticentvdc) {
        window.__homepage429Qnovemquinquaginticentvdc(true);
      }
      /* homepage-round429：一百五十九分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F222", "開關課堂一百五十九分位距比（大圖依 x 分低半與高半，各算一百五十九分位距散布（組內殘差排好後 P99.37 減 P0.63，只看中間一百五十九分之一百五十七），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「一百五十九分位距」）"],
      ["Shift+Ctrl+Alt+F222", "清除一百五十九分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "sexaginticentvdc-toggle") {
      /* homepage-round430：面板已關閉，開關課堂一百六十分位距比 */
      if (window.__homepage430Qsexaginticentvdc) {
        window.__homepage430Qsexaginticentvdc(false);
      }
    } else if (action === "sexaginticentvdc-clear") {
      /* homepage-round430：面板已關閉，清除一百六十分位距比練習成績 */
      if (window.__homepage430Qsexaginticentvdc) {
        window.__homepage430Qsexaginticentvdc(true);
      }
      /* homepage-round430：一百六十分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F223", "開關課堂一百六十分位距比（大圖依 x 分低半與高半，各算一百六十分位距散布（組內殘差排好後 P99.38 減 P0.63，只看中間一百六十分之一百五十八），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「一百六十分位距」）"],
      ["Shift+Ctrl+Alt+F223", "清除一百六十分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "unsexaginticentvdc-toggle") {
      /* homepage-round431：面板已關閉，開關課堂一百六十一分位距比 */
      if (window.__homepage431Qunsexaginticentvdc) {
        window.__homepage431Qunsexaginticentvdc(false);
      }
    } else if (action === "unsexaginticentvdc-clear") {
      /* homepage-round431：面板已關閉，清除一百六十一分位距比練習成績 */
      if (window.__homepage431Qunsexaginticentvdc) {
        window.__homepage431Qunsexaginticentvdc(true);
      }
      /* homepage-round431：一百六十一分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F224", "開關課堂一百六十一分位距比（大圖依 x 分低半與高半，各算一百六十一分位距散布（組內殘差排好後 P99.38 減 P0.62，只看中間一百六十一分之一百五十九），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「一百六十一分位距」）"],
      ["Shift+Ctrl+Alt+F224", "清除一百六十一分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "duosexaginticentvdc-toggle") {
      /* homepage-round432：面板已關閉，開關課堂一百六十二分位距比 */
      if (window.__homepage432Qduosexaginticentvdc) {
        window.__homepage432Qduosexaginticentvdc(false);
      }
    } else if (action === "duosexaginticentvdc-clear") {
      /* homepage-round432：面板已關閉，清除一百六十二分位距比練習成績 */
      if (window.__homepage432Qduosexaginticentvdc) {
        window.__homepage432Qduosexaginticentvdc(true);
      }
      /* homepage-round432：一百六十二分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F225", "開關課堂一百六十二分位距比（大圖依 x 分低半與高半，各算一百六十二分位距散布（組內殘差排好後 P99.38 減 P0.62，只看中間一百六十二分之一百六十），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「一百六十二分位距」）"],
      ["Shift+Ctrl+Alt+F225", "清除一百六十二分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "tresexaginticentvdc-toggle") {
      /* homepage-round433：面板已關閉，開關課堂一百六十三分位距比 */
      if (window.__homepage433Qtresexaginticentvdc) {
        window.__homepage433Qtresexaginticentvdc(false);
      }
    } else if (action === "tresexaginticentvdc-clear") {
      /* homepage-round433：面板已關閉，清除一百六十三分位距比練習成績 */
      if (window.__homepage433Qtresexaginticentvdc) {
        window.__homepage433Qtresexaginticentvdc(true);
      }
      /* homepage-round433：一百六十三分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F226", "開關課堂一百六十三分位距比（大圖依 x 分低半與高半，各算一百六十三分位距散布（組內殘差排好後 P99.39 減 P0.61，只看中間一百六十三分之一百六十一），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「一百六十三分位距」）"],
      ["Shift+Ctrl+Alt+F226", "清除一百六十三分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "quattuorsexaginticentvdc-toggle") {
      /* homepage-round434：面板已關閉，開關課堂一百六十四分位距比 */
      if (window.__homepage434Qquattuorsexaginticentvdc) {
        window.__homepage434Qquattuorsexaginticentvdc(false);
      }
    } else if (action === "quattuorsexaginticentvdc-clear") {
      /* homepage-round434：面板已關閉，清除一百六十四分位距比練習成績 */
      if (window.__homepage434Qquattuorsexaginticentvdc) {
        window.__homepage434Qquattuorsexaginticentvdc(true);
      }
      /* homepage-round434：一百六十四分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F227", "開關課堂一百六十四分位距比（大圖依 x 分低半與高半，各算一百六十四分位距散布（組內殘差排好後 P99.39 減 P0.61，只看中間一百六十四分之一百六十二），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「一百六十四分位距」）"],
      ["Shift+Ctrl+Alt+F227", "清除一百六十四分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "quinquesexaginticentvdc-toggle") {
      /* homepage-round435：面板已關閉，開關課堂一百六十五分位距比 */
      if (window.__homepage435Qquinquesexaginticentvdc) {
        window.__homepage435Qquinquesexaginticentvdc(false);
      }
    } else if (action === "quinquesexaginticentvdc-clear") {
      /* homepage-round435：面板已關閉，清除一百六十五分位距比練習成績 */
      if (window.__homepage435Qquinquesexaginticentvdc) {
        window.__homepage435Qquinquesexaginticentvdc(true);
      }
      /* homepage-round435：一百六十五分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F228", "開關課堂一百六十五分位距比（大圖依 x 分低半與高半，各算一百六十五分位距散布（組內殘差排好後 P99.39 減 P0.61，只看中間一百六十五分之一百六十三），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「一百六十五分位距」）"],
      ["Shift+Ctrl+Alt+F228", "清除一百六十五分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "sexsexaginticentvdc-toggle") {
      /* homepage-round436：面板已關閉，開關課堂一百六十六分位距比 */
      if (window.__homepage436Qsexsexaginticentvdc) {
        window.__homepage436Qsexsexaginticentvdc(false);
      }
    } else if (action === "sexsexaginticentvdc-clear") {
      /* homepage-round436：面板已關閉，清除一百六十六分位距比練習成績 */
      if (window.__homepage436Qsexsexaginticentvdc) {
        window.__homepage436Qsexsexaginticentvdc(true);
      }
      /* homepage-round436：一百六十六分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F229", "開關課堂一百六十六分位距比（大圖依 x 分低半與高半，各算一百六十六分位距散布（組內殘差排好後 P99.40 減 P0.60，只看中間一百六十六分之一百六十四），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「一百六十六分位距」）"],
      ["Shift+Ctrl+Alt+F229", "清除一百六十六分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "septemsexaginticentvdc-toggle") {
      /* homepage-round437：面板已關閉，開關課堂一百六十七分位距比 */
      if (window.__homepage437Qseptemsexaginticentvdc) {
        window.__homepage437Qseptemsexaginticentvdc(false);
      }
    } else if (action === "septemsexaginticentvdc-clear") {
      /* homepage-round437：面板已關閉，清除一百六十七分位距比練習成績 */
      if (window.__homepage437Qseptemsexaginticentvdc) {
        window.__homepage437Qseptemsexaginticentvdc(true);
      }
      /* homepage-round437：一百六十七分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F230", "開關課堂一百六十七分位距比（大圖依 x 分低半與高半，各算一百六十七分位距散布（組內殘差排好後 P99.401 減 P0.599，只看中間一百六十七分之一百六十五），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「一百六十七分位距」）"],
      ["Shift+Ctrl+Alt+F230", "清除一百六十七分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "octosexaginticentvdc-toggle") {
      /* homepage-round438：面板已關閉，開關課堂一百六十八分位距比 */
      if (window.__homepage438Qoctosexaginticentvdc) {
        window.__homepage438Qoctosexaginticentvdc(false);
      }
    } else if (action === "octosexaginticentvdc-clear") {
      /* homepage-round438：面板已關閉，清除一百六十八分位距比練習成績 */
      if (window.__homepage438Qoctosexaginticentvdc) {
        window.__homepage438Qoctosexaginticentvdc(true);
      }
      /* homepage-round438：一百六十八分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F231", "開關課堂一百六十八分位距比（大圖依 x 分低半與高半，各算一百六十八分位距散布（組內殘差排好後 P99.405 減 P0.595，只看中間一百六十八分之一百六十六），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「一百六十八分位距」）"],
      ["Shift+Ctrl+Alt+F231", "清除一百六十八分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "novemsexaginticentvdc-toggle") {
      /* homepage-round439：面板已關閉，開關課堂一百六十九分位距比 */
      if (window.__homepage439Qnovemsexaginticentvdc) {
        window.__homepage439Qnovemsexaginticentvdc(false);
      }
    } else if (action === "novemsexaginticentvdc-clear") {
      /* homepage-round439：面板已關閉，清除一百六十九分位距比練習成績 */
      if (window.__homepage439Qnovemsexaginticentvdc) {
        window.__homepage439Qnovemsexaginticentvdc(true);
      }
      /* homepage-round439：一百六十九分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F232", "開關課堂一百六十九分位距比（大圖依 x 分低半與高半，各算一百六十九分位距散布（組內殘差排好後 P99.408 減 P0.592，只看中間一百六十九分之一百六十七），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「一百六十九分位距」）"],
      ["Shift+Ctrl+Alt+F232", "清除一百六十九分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "septuaginticentvdc-toggle") {
      /* homepage-round440：面板已關閉，開關課堂一百七十分位距比 */
      if (window.__homepage440Qseptuaginticentvdc) {
        window.__homepage440Qseptuaginticentvdc(false);
      }
    } else if (action === "septuaginticentvdc-clear") {
      /* homepage-round440：面板已關閉，清除一百七十分位距比練習成績 */
      if (window.__homepage440Qseptuaginticentvdc) {
        window.__homepage440Qseptuaginticentvdc(true);
      }
      /* homepage-round440：一百七十分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F233", "開關課堂一百七十分位距比（大圖依 x 分低半與高半，各算一百七十分位距散布（組內殘差排好後 P99.412 減 P0.588，只看中間一百七十分之一百六十八），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「一百七十分位距」）"],
      ["Shift+Ctrl+Alt+F233", "清除一百七十分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "unseptuaginticentvdc-toggle") {
      /* homepage-round441：面板已關閉，開關課堂一百七十一分位距比 */
      if (window.__homepage441Qunseptuaginticentvdc) {
        window.__homepage441Qunseptuaginticentvdc(false);
      }
    } else if (action === "unseptuaginticentvdc-clear") {
      /* homepage-round441：面板已關閉，清除一百七十一分位距比練習成績 */
      if (window.__homepage441Qunseptuaginticentvdc) {
        window.__homepage441Qunseptuaginticentvdc(true);
      }
      /* homepage-round441：一百七十一分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F234", "開關課堂一百七十一分位距比（大圖依 x 分低半與高半，各算一百七十一分位距散布（組內殘差排好後 P99.415 減 P0.585，只看中間一百七十一分之一百六十九），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「一百七十一分位距」）"],
      ["Shift+Ctrl+Alt+F234", "清除一百七十一分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "duoseptuaginticentvdc-toggle") {
      /* homepage-round442：面板已關閉，開關課堂一百七十二分位距比 */
      if (window.__homepage442Qduoseptuaginticentvdc) {
        window.__homepage442Qduoseptuaginticentvdc(false);
      }
    } else if (action === "duoseptuaginticentvdc-clear") {
      /* homepage-round442：面板已關閉，清除一百七十二分位距比練習成績 */
      if (window.__homepage442Qduoseptuaginticentvdc) {
        window.__homepage442Qduoseptuaginticentvdc(true);
      }
      /* homepage-round442：一百七十二分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F235", "開關課堂一百七十二分位距比（大圖依 x 分低半與高半，各算一百七十二分位距散布（組內殘差排好後 P99.419 減 P0.581，只看中間一百七十二分之一百七十），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「一百七十二分位距」）"],
      ["Shift+Ctrl+Alt+F235", "清除一百七十二分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "treseptuaginticentvdc-toggle") {
      /* homepage-round443：面板已關閉，開關課堂一百七十三分位距比 */
      if (window.__homepage443Qtreseptuaginticentvdc) {
        window.__homepage443Qtreseptuaginticentvdc(false);
      }
    } else if (action === "treseptuaginticentvdc-clear") {
      /* homepage-round443：面板已關閉，清除一百七十三分位距比練習成績 */
      if (window.__homepage443Qtreseptuaginticentvdc) {
        window.__homepage443Qtreseptuaginticentvdc(true);
      }
      /* homepage-round443：一百七十三分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F236", "開關課堂一百七十三分位距比（大圖依 x 分低半與高半，各算一百七十三分位距散布（組內殘差排好後 P99.422 減 P0.578，只看中間一百七十三分之一百七十一），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「一百七十三分位距」）"],
      ["Shift+Ctrl+Alt+F236", "清除一百七十三分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "quattuorseptuaginticentvdc-toggle") {
      /* homepage-round444：面板已關閉，開關課堂一百七十四分位距比 */
      if (window.__homepage444Qquattuorseptuaginticentvdc) {
        window.__homepage444Qquattuorseptuaginticentvdc(false);
      }
    } else if (action === "quattuorseptuaginticentvdc-clear") {
      /* homepage-round444：面板已關閉，清除一百七十四分位距比練習成績 */
      if (window.__homepage444Qquattuorseptuaginticentvdc) {
        window.__homepage444Qquattuorseptuaginticentvdc(true);
      }
      /* homepage-round444：一百七十四分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F237", "開關課堂一百七十四分位距比（大圖依 x 分低半與高半，各算一百七十四分位距散布（組內殘差排好後 P99.425 減 P0.575，只看中間一百七十四分之一百七十二），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「一百七十四分位距」）"],
      ["Shift+Ctrl+Alt+F237", "清除一百七十四分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "quinqueseptuaginticentvdc-toggle") {
      /* homepage-round445：面板已關閉，開關課堂一百七十五分位距比 */
      if (window.__homepage445Qquinqueseptuaginticentvdc) {
        window.__homepage445Qquinqueseptuaginticentvdc(false);
      }
    } else if (action === "quinqueseptuaginticentvdc-clear") {
      /* homepage-round445：面板已關閉，清除一百七十五分位距比練習成績 */
      if (window.__homepage445Qquinqueseptuaginticentvdc) {
        window.__homepage445Qquinqueseptuaginticentvdc(true);
      }
      /* homepage-round445：一百七十五分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F238", "開關課堂一百七十五分位距比（大圖依 x 分低半與高半，各算一百七十五分位距散布（組內殘差排好後 P99.429 減 P0.571，只看中間一百七十五分之一百七十四），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「一百七十五分位距」）"],
      ["Shift+Ctrl+Alt+F238", "清除一百七十五分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "sexseptuaginticentvdc-toggle") {
      /* homepage-round446：面板已關閉，開關課堂一百七十六分位距比 */
      if (window.__homepage446Qsexseptuaginticentvdc) {
        window.__homepage446Qsexseptuaginticentvdc(false);
      }
    } else if (action === "sexseptuaginticentvdc-clear") {
      /* homepage-round446：面板已關閉，清除一百七十六分位距比練習成績 */
      if (window.__homepage446Qsexseptuaginticentvdc) {
        window.__homepage446Qsexseptuaginticentvdc(true);
      }
      /* homepage-round446：一百七十六分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F239", "開關課堂一百七十六分位距比（大圖依 x 分低半與高半，各算一百七十六分位距散布（組內殘差排好後 P99.432 減 P0.568，只看中間一百七十六分之一百七十四），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「一百七十六分位距」）"],
      ["Shift+Ctrl+Alt+F239", "清除一百七十六分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "septeseptuaginticentvdc-toggle") {
      /* homepage-round447：面板已關閉，開關課堂一百七十七分位距比 */
      if (window.__homepage447Qsepteseptuaginticentvdc) {
        window.__homepage447Qsepteseptuaginticentvdc(false);
      }
    } else if (action === "septeseptuaginticentvdc-clear") {
      /* homepage-round447：面板已關閉，清除一百七十七分位距比練習成績 */
      if (window.__homepage447Qsepteseptuaginticentvdc) {
        window.__homepage447Qsepteseptuaginticentvdc(true);
      }
      /* homepage-round447：一百七十七分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F240", "開關課堂一百七十七分位距比（大圖依 x 分低半與高半，各算一百七十七分位距散布（組內殘差排好後 P99.435 減 P0.565，只看中間一百七十七分之一百七十五），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「一百七十七分位距」）"],
      ["Shift+Ctrl+Alt+F240", "清除一百七十七分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "octoseptuaginticentvdc-toggle") {
      /* homepage-round448：面板已關閉，開關課堂一百七十八分位距比 */
      if (window.__homepage448Qoctoseptuaginticentvdc) {
        window.__homepage448Qoctoseptuaginticentvdc(false);
      }
    } else if (action === "octoseptuaginticentvdc-clear") {
      /* homepage-round448：面板已關閉，清除一百七十八分位距比練習成績 */
      if (window.__homepage448Qoctoseptuaginticentvdc) {
        window.__homepage448Qoctoseptuaginticentvdc(true);
      }
      /* homepage-round448：一百七十八分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F241", "開關課堂一百七十八分位距比（大圖依 x 分低半與高半，各算一百七十八分位距散布（組內殘差排好後 P99.438 減 P0.562，只看中間一百七十八分之一百七十六），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「一百七十八分位距」）"],
      ["Shift+Ctrl+Alt+F241", "清除一百七十八分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "novemseptuaginticentvdc-toggle") {
      /* homepage-round449：面板已關閉，開關課堂一百七十九分位距比 */
      if (window.__homepage449Qnovemseptuaginticentvdc) {
        window.__homepage449Qnovemseptuaginticentvdc(false);
      }
    } else if (action === "novemseptuaginticentvdc-clear") {
      /* homepage-round449：面板已關閉，清除一百七十九分位距比練習成績 */
      if (window.__homepage449Qnovemseptuaginticentvdc) {
        window.__homepage449Qnovemseptuaginticentvdc(true);
      }
      /* homepage-round449：一百七十九分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F242", "開關課堂一百七十九分位距比（大圖依 x 分低半與高半，各算一百七十九分位距散布（組內殘差排好後 P99.441 減 P0.559，只看中間一百七十九分之一百七十七），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「一百七十九分位距」）"],
      ["Shift+Ctrl+Alt+F242", "清除一百七十九分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "octoginticentvdc-toggle") {
      /* homepage-round450：面板已關閉，開關課堂一百八十分位距比 */
      if (window.__homepage450Qoctoginticentvdc) {
        window.__homepage450Qoctoginticentvdc(false);
      }
    } else if (action === "octoginticentvdc-clear") {
      /* homepage-round450：面板已關閉，清除一百八十分位距比練習成績 */
      if (window.__homepage450Qoctoginticentvdc) {
        window.__homepage450Qoctoginticentvdc(true);
      }
      /* homepage-round450：一百八十分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F243", "開關課堂一百八十分位距比（大圖依 x 分低半與高半，各算一百八十分位距散布（組內殘差排好後 P99.444 減 P0.556，只看中間一百八十分之一百七十八），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「一百八十分位距」）"],
      ["Shift+Ctrl+Alt+F243", "清除一百八十分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "unoctoginticentvdc-toggle") {
      /* homepage-round451：面板已關閉，開關課堂一百八十一分位距比 */
      if (window.__homepage451Qunoctoginticentvdc) {
        window.__homepage451Qunoctoginticentvdc(false);
      }
    } else if (action === "unoctoginticentvdc-clear") {
      /* homepage-round451：面板已關閉，清除一百八十一分位距比練習成績 */
      if (window.__homepage451Qunoctoginticentvdc) {
        window.__homepage451Qunoctoginticentvdc(true);
      }
      /* homepage-round451：一百八十一分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F244", "開關課堂一百八十一分位距比（大圖依 x 分低半與高半，各算一百八十一分位距散布（組內殘差排好後 P99.448 減 P0.552，只看中間一百八十一分之一百七十九），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「一百八十一分位距」）"],
      ["Shift+Ctrl+Alt+F244", "清除一百八十一分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "duooctoginticentvdc-toggle") {
      /* homepage-round452：面板已關閉，開關課堂一百八十二分位距比 */
      if (window.__homepage452Qduooctoginticentvdc) {
        window.__homepage452Qduooctoginticentvdc(false);
      }
    } else if (action === "duooctoginticentvdc-clear") {
      /* homepage-round452：面板已關閉，清除一百八十二分位距比練習成績 */
      if (window.__homepage452Qduooctoginticentvdc) {
        window.__homepage452Qduooctoginticentvdc(true);
      }
      /* homepage-round452：一百八十二分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F245", "開關課堂一百八十二分位距比（大圖依 x 分低半與高半，各算一百八十二分位距散布（組內殘差排好後 P99.451 減 P0.549，只看中間一百八十二分之一百八十），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「一百八十二分位距」）"],
      ["Shift+Ctrl+Alt+F245", "清除一百八十二分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "treoctoginticentvdc-toggle") {
      /* homepage-round453：面板已關閉，開關課堂一百八十三分位距比 */
      if (window.__homepage453Qtreoctoginticentvdc) {
        window.__homepage453Qtreoctoginticentvdc(false);
      }
    } else if (action === "treoctoginticentvdc-clear") {
      /* homepage-round453：面板已關閉，清除一百八十三分位距比練習成績 */
      if (window.__homepage453Qtreoctoginticentvdc) {
        window.__homepage453Qtreoctoginticentvdc(true);
      }
      /* homepage-round453：一百八十三分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F246", "開關課堂一百八十三分位距比（大圖依 x 分低半與高半，各算一百八十三分位距散布（組內殘差排好後 P99.454 減 P0.546，只看中間一百八十三分之一百八十一），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「一百八十三分位距」）"],
      ["Shift+Ctrl+Alt+F246", "清除一百八十三分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "quattuoroctoginticentvdc-toggle") {
      /* homepage-round454：面板已關閉，開關課堂一百八十四分位距比 */
      if (window.__homepage454Qquattuoroctoginticentvdc) {
        window.__homepage454Qquattuoroctoginticentvdc(false);
      }
    } else if (action === "quattuoroctoginticentvdc-clear") {
      /* homepage-round454：面板已關閉，清除一百八十四分位距比練習成績 */
      if (window.__homepage454Qquattuoroctoginticentvdc) {
        window.__homepage454Qquattuoroctoginticentvdc(true);
      }
      /* homepage-round454：一百八十四分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F247", "開關課堂一百八十四分位距比（大圖依 x 分低半與高半，各算一百八十四分位距散布（組內殘差排好後 P99.457 減 P0.543，只看中間一百八十四分之一百八十二），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「一百八十四分位距」）"],
      ["Shift+Ctrl+Alt+F247", "清除一百八十四分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "quinqueoctoginticentvdc-toggle") {
      /* homepage-round455：面板已關閉，開關課堂一百八十五分位距比 */
      if (window.__homepage455Qquinqueoctoginticentvdc) {
        window.__homepage455Qquinqueoctoginticentvdc(false);
      }
    } else if (action === "quinqueoctoginticentvdc-clear") {
      /* homepage-round455：面板已關閉，清除一百八十五分位距比練習成績 */
      if (window.__homepage455Qquinqueoctoginticentvdc) {
        window.__homepage455Qquinqueoctoginticentvdc(true);
      }
      /* homepage-round455：一百八十五分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F248", "開關課堂一百八十五分位距比（大圖依 x 分低半與高半，各算一百八十五分位距散布（組內殘差排好後 P99.459 減 P0.541，只看中間一百八十五分之一百八十三），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「一百八十五分位距」）"],
      ["Shift+Ctrl+Alt+F248", "清除一百八十五分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "sexoctoginticentvdc-toggle") {
      /* homepage-round456：面板已關閉，開關課堂一百八十六分位距比 */
      if (window.__homepage456Qsexoctoginticentvdc) {
        window.__homepage456Qsexoctoginticentvdc(false);
      }
    } else if (action === "sexoctoginticentvdc-clear") {
      /* homepage-round456：面板已關閉，清除一百八十六分位距比練習成績 */
      if (window.__homepage456Qsexoctoginticentvdc) {
        window.__homepage456Qsexoctoginticentvdc(true);
      }
      /* homepage-round456：一百八十六分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F249", "開關課堂一百八十六分位距比（大圖依 x 分低半與高半，各算一百八十六分位距散布（組內殘差排好後 P99.462 減 P0.538，只看中間一百八十六分之一百八十四），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「一百八十六分位距」）"],
      ["Shift+Ctrl+Alt+F249", "清除一百八十六分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "septemoctoginticentvdc-toggle") {
      /* homepage-round457：面板已關閉，開關課堂一百八十七分位距比 */
      if (window.__homepage457Qseptemoctoginticentvdc) {
        window.__homepage457Qseptemoctoginticentvdc(false);
      }
    } else if (action === "septemoctoginticentvdc-clear") {
      /* homepage-round457：面板已關閉，清除一百八十七分位距比練習成績 */
      if (window.__homepage457Qseptemoctoginticentvdc) {
        window.__homepage457Qseptemoctoginticentvdc(true);
      }
      /* homepage-round457：一百八十七分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F250", "開關課堂一百八十七分位距比（大圖依 x 分低半與高半，各算一百八十七分位距散布（組內殘差排好後 P99.465 減 P0.535，只看中間一百八十七分之一百八十五），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「一百八十七分位距」）"],
      ["Shift+Ctrl+Alt+F250", "清除一百八十七分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "octooctoginticentvdc-toggle") {
      /* homepage-round458：面板已關閉，開關課堂一百八十八分位距比 */
      if (window.__homepage458Qoctooctoginticentvdc) {
        window.__homepage458Qoctooctoginticentvdc(false);
      }
    } else if (action === "octooctoginticentvdc-clear") {
      /* homepage-round458：面板已關閉，清除一百八十八分位距比練習成績 */
      if (window.__homepage458Qoctooctoginticentvdc) {
        window.__homepage458Qoctooctoginticentvdc(true);
      }
      /* homepage-round458：一百八十八分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F251", "開關課堂一百八十八分位距比（大圖依 x 分低半與高半，各算一百八十八分位距散布（組內殘差排好後 P99.468 減 P0.532，只看中間一百八十八分之一百八十六），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「一百八十八分位距」）"],
      ["Shift+Ctrl+Alt+F251", "清除一百八十八分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "novemoctoginticentvdc-toggle") {
      /* homepage-round459：面板已關閉，開關課堂一百八十九分位距比 */
      if (window.__homepage459Qnovemoctoginticentvdc) {
        window.__homepage459Qnovemoctoginticentvdc(false);
      }
    } else if (action === "novemoctoginticentvdc-clear") {
      /* homepage-round459：面板已關閉，清除一百八十九分位距比練習成績 */
      if (window.__homepage459Qnovemoctoginticentvdc) {
        window.__homepage459Qnovemoctoginticentvdc(true);
      }
      /* homepage-round459：一百八十九分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F252", "開關課堂一百八十九分位距比（大圖依 x 分低半與高半，各算一百八十九分位距散布（組內殘差排好後 P99.471 減 P0.529，只看中間一百八十九分之一百八十八），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「一百八十九分位距」）"],
      ["Shift+Ctrl+Alt+F252", "清除一百八十九分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "nonaginticentvdc-toggle") {
      /* homepage-round460：面板已關閉，開關課堂一百九十分位距比 */
      if (window.__homepage460Qnonaginticentvdc) {
        window.__homepage460Qnonaginticentvdc(false);
      }
    } else if (action === "nonaginticentvdc-clear") {
      /* homepage-round460：面板已關閉，清除一百九十分位距比練習成績 */
      if (window.__homepage460Qnonaginticentvdc) {
        window.__homepage460Qnonaginticentvdc(true);
      }
      /* homepage-round460：一百九十分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F253", "開關課堂一百九十分位距比（大圖依 x 分低半與高半，各算一百九十分位距散布（組內殘差排好後 P99.474 減 P0.526，只看中間一百九十分之一百八十八），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「一百九十分位距」）"],
      ["Shift+Ctrl+Alt+F253", "清除一百九十分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "unnonaginticentvdc-toggle") {
      /* homepage-round461：面板已關閉，開關課堂一百九十一分位距比 */
      if (window.__homepage461Qunnonaginticentvdc) {
        window.__homepage461Qunnonaginticentvdc(false);
      }
    } else if (action === "unnonaginticentvdc-clear") {
      /* homepage-round461：面板已關閉，清除一百九十一分位距比練習成績 */
      if (window.__homepage461Qunnonaginticentvdc) {
        window.__homepage461Qunnonaginticentvdc(true);
      }
      /* homepage-round461：一百九十一分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F254", "開關課堂一百九十一分位距比（大圖依 x 分低半與高半，各算一百九十一分位距散布（組內殘差排好後 P99.476 減 P0.524，只看中間一百九十一分之一百八十九），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「一百九十一分位距」）"],
      ["Shift+Ctrl+Alt+F254", "清除一百九十一分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "duononaginticentvdc-toggle") {
      /* homepage-round462：面板已關閉，開關課堂一百九十二分位距比 */
      if (window.__homepage462Qduononaginticentvdc) {
        window.__homepage462Qduononaginticentvdc(false);
      }
    } else if (action === "duononaginticentvdc-clear") {
      /* homepage-round462：面板已關閉，清除一百九十二分位距比練習成績 */
      if (window.__homepage462Qduononaginticentvdc) {
        window.__homepage462Qduononaginticentvdc(true);
      }
      /* homepage-round462：一百九十二分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F255", "開關課堂一百九十二分位距比（大圖依 x 分低半與高半，各算一百九十二分位距散布（組內殘差排好後 P99.479 減 P0.521，只看中間一百九十二分之一百九十），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「一百九十二分位距」）"],
      ["Shift+Ctrl+Alt+F255", "清除一百九十二分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "trenonaginticentvdc-toggle") {
      /* homepage-round463：面板已關閉，開關課堂一百九十三分位距比 */
      if (window.__homepage463Qtrenonaginticentvdc) {
        window.__homepage463Qtrenonaginticentvdc(false);
      }
    } else if (action === "trenonaginticentvdc-clear") {
      /* homepage-round463：面板已關閉，清除一百九十三分位距比練習成績 */
      if (window.__homepage463Qtrenonaginticentvdc) {
        window.__homepage463Qtrenonaginticentvdc(true);
      }
      /* homepage-round463：一百九十三分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F256", "開關課堂一百九十三分位距比（大圖依 x 分低半與高半，各算一百九十三分位距散布（組內殘差排好後 P99.482 減 P0.518，只看中間一百九十三分之一百九十二），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「一百九十三分位距」）"],
      ["Shift+Ctrl+Alt+F256", "清除一百九十三分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "quattuornonaginticentvdc-toggle") {
      /* homepage-round464：面板已關閉，開關課堂一百九十四分位距比 */
      if (window.__homepage464Qquattuornonaginticentvdc) {
        window.__homepage464Qquattuornonaginticentvdc(false);
      }
    } else if (action === "quattuornonaginticentvdc-clear") {
      /* homepage-round464：面板已關閉，清除一百九十四分位距比練習成績 */
      if (window.__homepage464Qquattuornonaginticentvdc) {
        window.__homepage464Qquattuornonaginticentvdc(true);
      }
      /* homepage-round464：一百九十四分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F257", "開關課堂一百九十四分位距比（大圖依 x 分低半與高半，各算一百九十四分位距散布（組內殘差排好後 P99.485 減 P0.515，只看中間一百九十四分之一百九十三），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「一百九十四分位距」）"],
      ["Shift+Ctrl+Alt+F257", "清除一百九十四分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "quinquenonaginticentvdc-toggle") {
      /* homepage-round465：面板已關閉，開關課堂一百九十五分位距比 */
      if (window.__homepage465Qquinquenonaginticentvdc) {
        window.__homepage465Qquinquenonaginticentvdc(false);
      }
    } else if (action === "quinquenonaginticentvdc-clear") {
      /* homepage-round465：面板已關閉，清除一百九十五分位距比練習成績 */
      if (window.__homepage465Qquinquenonaginticentvdc) {
        window.__homepage465Qquinquenonaginticentvdc(true);
      }
      /* homepage-round465：一百九十五分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F258", "開關課堂一百九十五分位距比（大圖依 x 分低半與高半，各算一百九十五分位距散布（組內殘差排好後 P99.487 減 P0.513，只看中間一百九十五分之一百九十四），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「一百九十五分位距」）"],
      ["Shift+Ctrl+Alt+F258", "清除一百九十五分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "sexnonaginticentvdc-toggle") {
      /* homepage-round466：面板已關閉，開關課堂一百九十六分位距比 */
      if (window.__homepage466Qsexnonaginticentvdc) {
        window.__homepage466Qsexnonaginticentvdc(false);
      }
    } else if (action === "sexnonaginticentvdc-clear") {
      /* homepage-round466：面板已關閉，清除一百九十六分位距比練習成績 */
      if (window.__homepage466Qsexnonaginticentvdc) {
        window.__homepage466Qsexnonaginticentvdc(true);
      }
      /* homepage-round466：一百九十六分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F259", "開關課堂一百九十六分位距比（大圖依 x 分低半與高半，各算一百九十六分位距散布（組內殘差排好後 P99.490 減 P0.510，只看中間一百九十六分之一百九十六），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「一百九十六分位距」）"],
      ["Shift+Ctrl+Alt+F259", "清除一百九十六分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "septemnonaginticentvdc-toggle") {
      /* homepage-round467：面板已關閉，開關課堂一百九十七分位距比 */
      if (window.__homepage467Qseptemnonaginticentvdc) {
        window.__homepage467Qseptemnonaginticentvdc(false);
      }
    } else if (action === "septemnonaginticentvdc-clear") {
      /* homepage-round467：面板已關閉，清除一百九十七分位距比練習成績 */
      if (window.__homepage467Qseptemnonaginticentvdc) {
        window.__homepage467Qseptemnonaginticentvdc(true);
      }
      /* homepage-round467：一百九十七分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F260", "開關課堂一百九十七分位距比（大圖依 x 分低半與高半，各算一百九十七分位距散布（組內殘差排好後 P99.492 減 P0.508，只看中間一百九十七分之一百九十六），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「一百九十七分位距」）"],
      ["Shift+Ctrl+Alt+F260", "清除一百九十七分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "octononaginticentvdc-toggle") {
      /* homepage-round468：面板已關閉，開關課堂一百九十八分位距比 */
      if (window.__homepage468Qoctononaginticentvdc) {
        window.__homepage468Qoctononaginticentvdc(false);
      }
    } else if (action === "octononaginticentvdc-clear") {
      /* homepage-round468：面板已關閉，清除一百九十八分位距比練習成績 */
      if (window.__homepage468Qoctononaginticentvdc) {
        window.__homepage468Qoctononaginticentvdc(true);
      }
      /* homepage-round468：一百九十八分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F261", "開關課堂一百九十八分位距比（大圖依 x 分低半與高半，各算一百九十八分位距散布（組內殘差排好後 P99.495 減 P0.505，只看中間一百九十八分之一百九十七），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「一百九十八分位距」）"],
      ["Shift+Ctrl+Alt+F261", "清除一百九十八分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "novemnonaginticentvdc-toggle") {
      /* homepage-round469：面板已關閉，開關課堂一百九十九分位距比 */
      if (window.__homepage469Qnovemnonaginticentvdc) {
        window.__homepage469Qnovemnonaginticentvdc(false);
      }
    } else if (action === "novemnonaginticentvdc-clear") {
      /* homepage-round469：面板已關閉，清除一百九十九分位距比練習成績 */
      if (window.__homepage469Qnovemnonaginticentvdc) {
        window.__homepage469Qnovemnonaginticentvdc(true);
      }
      /* homepage-round469：一百九十九分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F262", "開關課堂一百九十九分位距比（大圖依 x 分低半與高半，各算一百九十九分位距散布（組內殘差排好後 P99.497 減 P0.503，只看中間一百九十九分之一百九十八），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「一百九十九分位距」）"],
      ["Shift+Ctrl+Alt+F262", "清除一百九十九分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "ducentvdc-toggle") {
      /* homepage-round470：面板已關閉，開關課堂二百分位距比 */
      if (window.__homepage470Qducentvdc) {
        window.__homepage470Qducentvdc(false);
      }
    } else if (action === "ducentvdc-clear") {
      /* homepage-round470：面板已關閉，清除二百分位距比練習成績 */
      if (window.__homepage470Qducentvdc) {
        window.__homepage470Qducentvdc(true);
      }
      /* homepage-round470：二百分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F263", "開關課堂二百分位距比（大圖依 x 分低半與高半，各算二百分位距散布（組內殘差排好後 P99.5 減 P0.5，只看中間二百分之二百），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「二百分位距」）"],
      ["Shift+Ctrl+Alt+F263", "清除二百分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "unducentvdc-toggle") {
      /* homepage-round471：面板已關閉，開關課堂二百零一分位距比 */
      if (window.__homepage471Qunducentvdc) {
        window.__homepage471Qunducentvdc(false);
      }
    } else if (action === "unducentvdc-clear") {
      /* homepage-round471：面板已關閉，清除二百零一分位距比練習成績 */
      if (window.__homepage471Qunducentvdc) {
        window.__homepage471Qunducentvdc(true);
      }
      /* homepage-round471：二百零一分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F264", "開關課堂二百零一分位距比（大圖依 x 分低半與高半，各算二百零一分位距散布（組內殘差排好後 P99.502 減 P0.498，只看中間二百零一分之一百九十九），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「二百零一分位距」）"],
      ["Shift+Ctrl+Alt+F264", "清除二百零一分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "duoducentvdc-toggle") {
      /* homepage-round472：面板已關閉，開關課堂二百零二分位距比 */
      if (window.__homepage472Qduoducentvdc) {
        window.__homepage472Qduoducentvdc(false);
      }
    } else if (action === "duoducentvdc-clear") {
      /* homepage-round472：面板已關閉，清除二百零二分位距比練習成績 */
      if (window.__homepage472Qduoducentvdc) {
        window.__homepage472Qduoducentvdc(true);
      }
      /* homepage-round472：二百零二分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F265", "開關課堂二百零二分位距比（大圖依 x 分低半與高半，各算二百零二分位距散布（組內殘差排好後 P99.505 減 P0.495，只看中間二百零二分之二百），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「二百零二分位距」）"],
      ["Shift+Ctrl+Alt+F265", "清除二百零二分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "treducentvdc-toggle") {
      /* homepage-round473：面板已關閉，開關課堂二百零三分位距比 */
      if (window.__homepage473Qtreducentvdc) {
        window.__homepage473Qtreducentvdc(false);
      }
    } else if (action === "treducentvdc-clear") {
      /* homepage-round473：面板已關閉，清除二百零三分位距比練習成績 */
      if (window.__homepage473Qtreducentvdc) {
        window.__homepage473Qtreducentvdc(true);
      }
      /* homepage-round473：二百零三分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F266", "開關課堂二百零三分位距比（大圖依 x 分低半與高半，各算二百零三分位距散布（組內殘差排好後 P99.507 減 P0.493，只看中間二百零三分之二百零一），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「二百零三分位距」）"],
      ["Shift+Ctrl+Alt+F266", "清除二百零三分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "quattuorducentvdc-toggle") {
      /* homepage-round474：面板已關閉，開關課堂二百零四分位距比 */
      if (window.__homepage474Qquattuorducentvdc) {
        window.__homepage474Qquattuorducentvdc(false);
      }
    } else if (action === "quattuorducentvdc-clear") {
      /* homepage-round474：面板已關閉，清除二百零四分位距比練習成績 */
      if (window.__homepage474Qquattuorducentvdc) {
        window.__homepage474Qquattuorducentvdc(true);
      }
      /* homepage-round474：二百零四分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F267", "開關課堂二百零四分位距比（大圖依 x 分低半與高半，各算二百零四分位距散布（組內殘差排好後 P99.510 減 P0.490，只看中間二百零四分之二百零二），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「二百零四分位距」）"],
      ["Shift+Ctrl+Alt+F267", "清除二百零四分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "quinqueducentvdc-toggle") {
      /* homepage-round475：面板已關閉，開關課堂二百零五分位距比 */
      if (window.__homepage475Qquinqueducentvdc) {
        window.__homepage475Qquinqueducentvdc(false);
      }
    } else if (action === "quinqueducentvdc-clear") {
      /* homepage-round475：面板已關閉，清除二百零五分位距比練習成績 */
      if (window.__homepage475Qquinqueducentvdc) {
        window.__homepage475Qquinqueducentvdc(true);
      }
      /* homepage-round475：二百零五分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F268", "開關課堂二百零五分位距比（大圖依 x 分低半與高半，各算二百零五分位距散布（組內殘差排好後 P99.512 減 P0.488，只看中間二百零五分之二百零三），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「二百零五分位距」）"],
      ["Shift+Ctrl+Alt+F268", "清除二百零五分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "sexducentvdc-toggle") {
      /* homepage-round476：面板已關閉，開關課堂二百零六分位距比 */
      if (window.__homepage476Qsexducentvdc) {
        window.__homepage476Qsexducentvdc(false);
      }
    } else if (action === "sexducentvdc-clear") {
      /* homepage-round476：面板已關閉，清除二百零六分位距比練習成績 */
      if (window.__homepage476Qsexducentvdc) {
        window.__homepage476Qsexducentvdc(true);
      }
      /* homepage-round476：二百零六分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F269", "開關課堂二百零六分位距比（大圖依 x 分低半與高半，各算二百零六分位距散布（組內殘差排好後 P99.515 減 P0.485，只看中間二百零六分之二百零四），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「二百零六分位距」）"],
      ["Shift+Ctrl+Alt+F269", "清除二百零六分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "septducentvdc-toggle") {
      /* homepage-round477：面板已關閉，開關課堂二百零七分位距比 */
      if (window.__homepage477Qseptducentvdc) {
        window.__homepage477Qseptducentvdc(false);
      }
    } else if (action === "septducentvdc-clear") {
      /* homepage-round477：面板已關閉，清除二百零七分位距比練習成績 */
      if (window.__homepage477Qseptducentvdc) {
        window.__homepage477Qseptducentvdc(true);
      }
      /* homepage-round477：二百零七分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F270", "開關課堂二百零七分位距比（大圖依 x 分低半與高半，各算二百零七分位距散布（組內殘差排好後 P99.517 減 P0.483，只看中間二百零七分之二百零五），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「二百零七分位距」）"],
      ["Shift+Ctrl+Alt+F270", "清除二百零七分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "octducentvdc-toggle") {
      /* homepage-round478：面板已關閉，開關課堂二百零八分位距比 */
      if (window.__homepage478Qoctducentvdc) {
        window.__homepage478Qoctducentvdc(false);
      }
    } else if (action === "octducentvdc-clear") {
      /* homepage-round478：面板已關閉，清除二百零八分位距比練習成績 */
      if (window.__homepage478Qoctducentvdc) {
        window.__homepage478Qoctducentvdc(true);
      }
      /* homepage-round478：二百零八分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F271", "開關課堂二百零八分位距比（大圖依 x 分低半與高半，各算二百零八分位距散布（組內殘差排好後 P99.519 減 P0.481，只看中間二百零八分之二百零六），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「二百零八分位距」）"],
      ["Shift+Ctrl+Alt+F271", "清除二百零八分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "novemducentvdc-toggle") {
      /* homepage-round479：面板已關閉，開關課堂二百零九分位距比 */
      if (window.__homepage479Qnovemducentvdc) {
        window.__homepage479Qnovemducentvdc(false);
      }
    } else if (action === "novemducentvdc-clear") {
      /* homepage-round479：面板已關閉，清除二百零九分位距比練習成績 */
      if (window.__homepage479Qnovemducentvdc) {
        window.__homepage479Qnovemducentvdc(true);
      }
      /* homepage-round479：二百零九分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F272", "開關課堂二百零九分位距比（大圖依 x 分低半與高半，各算二百零九分位距散布（組內殘差排好後 P99.522 減 P0.478，只看中間二百零九分之二百零七），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「二百零九分位距」）"],
      ["Shift+Ctrl+Alt+F272", "清除二百零九分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "decemducentvdc-toggle") {
      /* homepage-round480：面板已關閉，開關課堂二百一十分位距比 */
      if (window.__homepage480Qdecemducentvdc) {
        window.__homepage480Qdecemducentvdc(false);
      }
    } else if (action === "decemducentvdc-clear") {
      /* homepage-round480：面板已關閉，清除二百一十分位距比練習成績 */
      if (window.__homepage480Qdecemducentvdc) {
        window.__homepage480Qdecemducentvdc(true);
      }
      /* homepage-round480：二百一十分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F273", "開關課堂二百一十分位距比（大圖依 x 分低半與高半，各算二百一十分位距散布（組內殘差排好後 P99.524 減 P0.476，只看中間二百一十分之二百零八），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「二百一十分位距」）"],
      ["Shift+Ctrl+Alt+F273", "清除二百一十分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "undecemducentvdc-toggle") {
      /* homepage-round481：面板已關閉，開關課堂二百一十一分位距比 */
      if (window.__homepage481Qundecemducentvdc) {
        window.__homepage481Qundecemducentvdc(false);
      }
    } else if (action === "undecemducentvdc-clear") {
      /* homepage-round481：面板已關閉，清除二百一十一分位距比練習成績 */
      if (window.__homepage481Qundecemducentvdc) {
        window.__homepage481Qundecemducentvdc(true);
      }
      /* homepage-round481：二百一十一分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F274", "開關課堂二百一十一分位距比（大圖依 x 分低半與高半，各算二百一十一分位距散布（組內殘差排好後 P99.526 減 P0.474，只看中間二百一十一分之二百零九），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「二百一十一分位距」）"],
      ["Shift+Ctrl+Alt+F274", "清除二百一十一分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "duodecemducentvdc-toggle") {
      /* homepage-round482：面板已關閉，開關課堂二百一十二分位距比 */
      if (window.__homepage482Qduodecemducentvdc) {
        window.__homepage482Qduodecemducentvdc(false);
      }
    } else if (action === "duodecemducentvdc-clear") {
      /* homepage-round482：面板已關閉，清除二百一十二分位距比練習成績 */
      if (window.__homepage482Qduodecemducentvdc) {
        window.__homepage482Qduodecemducentvdc(true);
      }
      /* homepage-round482：二百一十二分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F275", "開關課堂二百一十二分位距比（大圖依 x 分低半與高半，各算二百一十二分位距散布（組內殘差排好後 P99.528 減 P0.472，只看中間二百一十二分之二百一十），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「二百一十二分位距」）"],
      ["Shift+Ctrl+Alt+F275", "清除二百一十二分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "tredecemducentvdc-toggle") {
      /* homepage-round483：面板已關閉，開關課堂二百一十一三分位距比 */
      if (window.__homepage483Qtredecemducentvdc) {
        window.__homepage483Qtredecemducentvdc(false);
      }
    } else if (action === "tredecemducentvdc-clear") {
      /* homepage-round483：面板已關閉，清除二百一十一三分位距比練習成績 */
      if (window.__homepage483Qtredecemducentvdc) {
        window.__homepage483Qtredecemducentvdc(true);
      }
      /* homepage-round483：二百一十一三分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F276", "開關課堂二百一十一三分位距比（大圖依 x 分低半與高半，各算二百一十一三分位距散布（組內殘差排好後 P99.531 減 P0.469，只看中間二百一十三分之二百一十一），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「二百一十一三分位距」）"],
      ["Shift+Ctrl+Alt+F276", "清除二百一十一三分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "quattuordecemducentvdc-toggle") {
      /* homepage-round484：面板已關閉，開關課堂二百一十四分位距比 */
      if (window.__homepage484Qquattuordecemducentvdc) {
        window.__homepage484Qquattuordecemducentvdc(false);
      }
    } else if (action === "quattuordecemducentvdc-clear") {
      /* homepage-round484：面板已關閉，清除二百一十四分位距比練習成績 */
      if (window.__homepage484Qquattuordecemducentvdc) {
        window.__homepage484Qquattuordecemducentvdc(true);
      }
      /* homepage-round484：二百一十四分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F277", "開關課堂二百一十四分位距比（大圖依 x 分低半與高半，各算二百一十四分位距散布（組內殘差排好後 P99.533 減 P0.467，只看中間二百一十四分之二百一十二），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「二百一十四分位距」）"],
      ["Shift+Ctrl+Alt+F277", "清除二百一十四分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "quindecemducentvdc-toggle") {
      /* homepage-round485：面板已關閉，開關課堂二百一十五分位距比 */
      if (window.__homepage485Qquindecemducentvdc) {
        window.__homepage485Qquindecemducentvdc(false);
      }
    } else if (action === "quindecemducentvdc-clear") {
      /* homepage-round485：面板已關閉，清除二百一十五分位距比練習成績 */
      if (window.__homepage485Qquindecemducentvdc) {
        window.__homepage485Qquindecemducentvdc(true);
      }
      /* homepage-round485：二百一十五分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F278", "開關課堂二百一十五分位距比（大圖依 x 分低半與高半，各算二百一十五分位距散布（組內殘差排好後 P99.535 減 P0.465，只看中間二百一十五分之二百一十三），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「二百一十五分位距」）"],
      ["Shift+Ctrl+Alt+F278", "清除二百一十五分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "sedecemducentvdc-toggle") {
      /* homepage-round486：面板已關閉，開關課堂二百一十六分位距比 */
      if (window.__homepage486Qsedecemducentvdc) {
        window.__homepage486Qsedecemducentvdc(false);
      }
    } else if (action === "sedecemducentvdc-clear") {
      /* homepage-round486：面板已關閉，清除二百一十六分位距比練習成績 */
      if (window.__homepage486Qsedecemducentvdc) {
        window.__homepage486Qsedecemducentvdc(true);
      }
      /* homepage-round486：二百一十六分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F279", "開關課堂二百一十六分位距比（大圖依 x 分低半與高半，各算二百一十六分位距散布（組內殘差排好後 P99.537 減 P0.463，只看中間二百一十六分之二百一十四），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「二百一十六分位距」）"],
      ["Shift+Ctrl+Alt+F279", "清除二百一十六分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "septendecemducentvdc-toggle") {
      /* homepage-round487：面板已關閉，開關課堂二百一十七分位距比 */
      if (window.__homepage487Qseptendecemducentvdc) {
        window.__homepage487Qseptendecemducentvdc(false);
      }
    } else if (action === "septendecemducentvdc-clear") {
      /* homepage-round487：面板已關閉，清除二百一十七分位距比練習成績 */
      if (window.__homepage487Qseptendecemducentvdc) {
        window.__homepage487Qseptendecemducentvdc(true);
      }
      /* homepage-round487：二百一十七分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F280", "開關課堂二百一十七分位距比（大圖依 x 分低半與高半，各算二百一十七分位距散布（組內殘差排好後 P99.539 減 P0.461，只看中間二百一十七分之二百一十五），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「二百一十七分位距」）"],
      ["Shift+Ctrl+Alt+F280", "清除二百一十七分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "octodecemducentvdc-toggle") {
      /* homepage-round488：面板已關閉，開關課堂二百一十八分位距比 */
      if (window.__homepage488Qoctodecemducentvdc) {
        window.__homepage488Qoctodecemducentvdc(false);
      }
    } else if (action === "octodecemducentvdc-clear") {
      /* homepage-round488：面板已關閉，清除二百一十八分位距比練習成績 */
      if (window.__homepage488Qoctodecemducentvdc) {
        window.__homepage488Qoctodecemducentvdc(true);
      }
      /* homepage-round488：二百一十八分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F281", "開關課堂二百一十八分位距比（大圖依 x 分低半與高半，各算二百一十八分位距散布（組內殘差排好後 P99.541 減 P0.459，只看中間二百一十八分之二百一十六），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「二百一十八分位距」）"],
      ["Shift+Ctrl+Alt+F281", "清除二百一十八分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "novemdecemducentvdc-toggle") {
      /* homepage-round489：面板已關閉，開關課堂二百一十九分位距比 */
      if (window.__homepage489Qnovemdecemducentvdc) {
        window.__homepage489Qnovemdecemducentvdc(false);
      }
    } else if (action === "novemdecemducentvdc-clear") {
      /* homepage-round489：面板已關閉，清除二百一十九分位距比練習成績 */
      if (window.__homepage489Qnovemdecemducentvdc) {
        window.__homepage489Qnovemdecemducentvdc(true);
      }
      /* homepage-round489：二百一十九分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F282", "開關課堂二百一十九分位距比（大圖依 x 分低半與高半，各算二百一十九分位距散布（組內殘差排好後 P99.543 減 P0.457，只看中間二百一十九分之二百一十七），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「二百一十九分位距」）"],
      ["Shift+Ctrl+Alt+F282", "清除二百一十九分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "vigintiducentvdc-toggle") {
      /* homepage-round490：面板已關閉，開關課堂二百二十分位距比 */
      if (window.__homepage490Qvigintiducentvdc) {
        window.__homepage490Qvigintiducentvdc(false);
      }
    } else if (action === "vigintiducentvdc-clear") {
      /* homepage-round490：面板已關閉，清除二百二十分位距比練習成績 */
      if (window.__homepage490Qvigintiducentvdc) {
        window.__homepage490Qvigintiducentvdc(true);
      }
      /* homepage-round490：二百二十分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F283", "開關課堂二百二十分位距比（大圖依 x 分低半與高半，各算二百二十分位距散布（組內殘差排好後 P99.545 減 P0.455，只看中間二百二十分之二百一十八），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「二百二十分位距」）"],
      ["Shift+Ctrl+Alt+F283", "清除二百二十分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "unvigintiducentvdc-toggle") {
      /* homepage-round491：面板已關閉，開關課堂二百二十一分位距比 */
      if (window.__homepage491Qunvigintiducentvdc) {
        window.__homepage491Qunvigintiducentvdc(false);
      }
    } else if (action === "unvigintiducentvdc-clear") {
      /* homepage-round491：面板已關閉，清除二百二十一分位距比練習成績 */
      if (window.__homepage491Qunvigintiducentvdc) {
        window.__homepage491Qunvigintiducentvdc(true);
      }
      /* homepage-round491：二百二十一分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F284", "開關課堂二百二十一分位距比（大圖依 x 分低半與高半，各算二百二十一分位距散布（組內殘差排好後 P99.548 減 P0.452，只看中間二百二十一分之二百一十九），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「二百二十一分位距」）"],
      ["Shift+Ctrl+Alt+F284", "清除二百二十一分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "duovigintiducentvdc-toggle") {
      /* homepage-round492：面板已關閉，開關課堂二百二十二分位距比 */
      if (window.__homepage492Qduovigintiducentvdc) {
        window.__homepage492Qduovigintiducentvdc(false);
      }
    } else if (action === "duovigintiducentvdc-clear") {
      /* homepage-round492：面板已關閉，清除二百二十二分位距比練習成績 */
      if (window.__homepage492Qduovigintiducentvdc) {
        window.__homepage492Qduovigintiducentvdc(true);
      }
      /* homepage-round492：二百二十二分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F285", "開關課堂二百二十二分位距比（大圖依 x 分低半與高半，各算二百二十二分位距散布（組內殘差排好後 P99.550 減 P0.450，只看中間二百二十二分之二百二十），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「二百二十二分位距」）"],
      ["Shift+Ctrl+Alt+F285", "清除二百二十二分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "trivigintiducentvdc-toggle") {
      /* homepage-round493：面板已關閉，開關課堂二百二十三分位距比 */
      if (window.__homepage493Qtrivigintiducentvdc) {
        window.__homepage493Qtrivigintiducentvdc(false);
      }
    } else if (action === "trivigintiducentvdc-clear") {
      /* homepage-round493：面板已關閉，清除二百二十三分位距比練習成績 */
      if (window.__homepage493Qtrivigintiducentvdc) {
        window.__homepage493Qtrivigintiducentvdc(true);
      }
      /* homepage-round493：二百二十三分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F286", "開關課堂二百二十三分位距比（大圖依 x 分低半與高半，各算二百二十三分位距散布（組內殘差排好後 P99.552 減 P0.448，只看中間二百二十三分之二百二十一），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「二百二十三分位距」）"],
      ["Shift+Ctrl+Alt+F286", "清除二百二十三分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "quattuorvigintiducentvdc-toggle") {
      /* homepage-round494：面板已關閉，開關課堂二百二十四分位距比 */
      if (window.__homepage494Qquattuorvigintiducentvdc) {
        window.__homepage494Qquattuorvigintiducentvdc(false);
      }
    } else if (action === "quattuorvigintiducentvdc-clear") {
      /* homepage-round494：面板已關閉，清除二百二十四分位距比練習成績 */
      if (window.__homepage494Qquattuorvigintiducentvdc) {
        window.__homepage494Qquattuorvigintiducentvdc(true);
      }
      /* homepage-round494：二百二十四分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F287", "開關課堂二百二十四分位距比（大圖依 x 分低半與高半，各算二百二十四分位距散布（組內殘差排好後 P99.554 減 P0.446，只看中間二百二十四分之二百二十二），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「二百二十四分位距」）"],
      ["Shift+Ctrl+Alt+F287", "清除二百二十四分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "quinquevigintiducentvdc-toggle") {
      /* homepage-round495：面板已關閉，開關課堂二百二十五分位距比 */
      if (window.__homepage495Qquinquevigintiducentvdc) {
        window.__homepage495Qquinquevigintiducentvdc(false);
      }
    } else if (action === "quinquevigintiducentvdc-clear") {
      /* homepage-round495：面板已關閉，清除二百二十五分位距比練習成績 */
      if (window.__homepage495Qquinquevigintiducentvdc) {
        window.__homepage495Qquinquevigintiducentvdc(true);
      }
      /* homepage-round495：二百二十五分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F288", "開關課堂二百二十五分位距比（大圖依 x 分低半與高半，各算二百二十五分位距散布（組內殘差排好後 P99.556 減 P0.444，只看中間二百二十五分之二百二十三），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「二百二十五分位距」）"],
      ["Shift+Ctrl+Alt+F288", "清除二百二十五分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "sexvigintiducentvdc-toggle") {
      /* homepage-round496：面板已關閉，開關課堂二百二十六分位距比 */
      if (window.__homepage496Qsexvigintiducentvdc) {
        window.__homepage496Qsexvigintiducentvdc(false);
      }
    } else if (action === "sexvigintiducentvdc-clear") {
      /* homepage-round496：面板已關閉，清除二百二十六分位距比練習成績 */
      if (window.__homepage496Qsexvigintiducentvdc) {
        window.__homepage496Qsexvigintiducentvdc(true);
      }
      /* homepage-round496：二百二十六分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F289", "開關課堂二百二十六分位距比（大圖依 x 分低半與高半，各算二百二十六分位距散布（組內殘差排好後 P99.558 減 P0.442，只看中間二百二十六分之二百二十四），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「二百二十六分位距」）"],
      ["Shift+Ctrl+Alt+F289", "清除二百二十六分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "septemvigintiducentvdc-toggle") {
      /* homepage-round497：面板已關閉，開關課堂二百二十七分位距比 */
      if (window.__homepage497Qseptemvigintiducentvdc) {
        window.__homepage497Qseptemvigintiducentvdc(false);
      }
    } else if (action === "septemvigintiducentvdc-clear") {
      /* homepage-round497：面板已關閉，清除二百二十七分位距比練習成績 */
      if (window.__homepage497Qseptemvigintiducentvdc) {
        window.__homepage497Qseptemvigintiducentvdc(true);
      }
      /* homepage-round497：二百二十七分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F290", "開關課堂二百二十七分位距比（大圖依 x 分低半與高半，各算二百二十七分位距散布（組內殘差排好後 P99.559 減 P0.441，只看中間二百二十七分之二百二十五），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「二百二十七分位距」）"],
      ["Shift+Ctrl+Alt+F290", "清除二百二十七分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "octovigintiducentvdc-toggle") {
      /* homepage-round498：面板已關閉，開關課堂二百二十八分位距比 */
      if (window.__homepage498Qoctovigintiducentvdc) {
        window.__homepage498Qoctovigintiducentvdc(false);
      }
    } else if (action === "octovigintiducentvdc-clear") {
      /* homepage-round498：面板已關閉，清除二百二十八分位距比練習成績 */
      if (window.__homepage498Qoctovigintiducentvdc) {
        window.__homepage498Qoctovigintiducentvdc(true);
      }
      /* homepage-round498：二百二十八分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F291", "開關課堂二百二十八分位距比（大圖依 x 分低半與高半，各算二百二十八分位距散布（組內殘差排好後 P99.561 減 P0.439，只看中間二百二十八分之二百二十六），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「二百二十八分位距」）"],
      ["Shift+Ctrl+Alt+F291", "清除二百二十八分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "novemvigintiducentvdc-toggle") {
      /* homepage-round499：面板已關閉，開關課堂二百二十九分位距比 */
      if (window.__homepage499Qnovemvigintiducentvdc) {
        window.__homepage499Qnovemvigintiducentvdc(false);
      }
    } else if (action === "novemvigintiducentvdc-clear") {
      /* homepage-round499：面板已關閉，清除二百二十九分位距比練習成績 */
      if (window.__homepage499Qnovemvigintiducentvdc) {
        window.__homepage499Qnovemvigintiducentvdc(true);
      }
      /* homepage-round499：二百二十九分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F292", "開關課堂二百二十九分位距比（大圖依 x 分低半與高半，各算二百二十九分位距散布（組內殘差排好後 P99.563 減 P0.437，只看中間二百二十九分之二百二十七），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「二百二十九分位距」）"],
      ["Shift+Ctrl+Alt+F292", "清除二百二十九分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "trigintiducentvdc-toggle") {
      /* homepage-round500：面板已關閉，開關課堂二百三十分位距比 */
      if (window.__homepage500Qtrigintiducentvdc) {
        window.__homepage500Qtrigintiducentvdc(false);
      }
    } else if (action === "trigintiducentvdc-clear") {
      /* homepage-round500：面板已關閉，清除二百三十分位距比練習成績 */
      if (window.__homepage500Qtrigintiducentvdc) {
        window.__homepage500Qtrigintiducentvdc(true);
      }
      /* homepage-round500：二百三十分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F293", "開關課堂二百三十分位距比（大圖依 x 分低半與高半，各算二百三十分位距散布（組內殘差排好後 P99.565 減 P0.435，只看中間二百三十分之二百二十八），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「二百三十分位距」）"],
      ["Shift+Ctrl+Alt+F293", "清除二百三十分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "untrigintiducentvdc-toggle") {
      /* homepage-round501：面板已關閉，開關課堂二百三十一分位距比 */
      if (window.__homepage501Quntrigintiducentvdc) {
        window.__homepage501Quntrigintiducentvdc(false);
      }
    } else if (action === "untrigintiducentvdc-clear") {
      /* homepage-round501：面板已關閉，清除二百三十一分位距比練習成績 */
      if (window.__homepage501Quntrigintiducentvdc) {
        window.__homepage501Quntrigintiducentvdc(true);
      }
      /* homepage-round501：二百三十一分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F294", "開關課堂二百三十一分位距比（大圖依 x 分低半與高半，各算二百三十一分位距散布（組內殘差排好後 P99.567 減 P0.433，只看中間二百三十一分之二百二十九），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「二百三十一分位距」）"],
      ["Shift+Ctrl+Alt+F294", "清除二百三十一分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "duotrigintiducentvdc-toggle") {
      /* homepage-round502：面板已關閉，開關課堂二百三十二分位距比 */
      if (window.__homepage502Qduotrigintiducentvdc) {
        window.__homepage502Qduotrigintiducentvdc(false);
      }
    } else if (action === "duotrigintiducentvdc-clear") {
      /* homepage-round502：面板已關閉，清除二百三十二分位距比練習成績 */
      if (window.__homepage502Qduotrigintiducentvdc) {
        window.__homepage502Qduotrigintiducentvdc(true);
      }
      /* homepage-round502：二百三十二分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F295", "開關課堂二百三十二分位距比（大圖依 x 分低半與高半，各算二百三十二分位距散布（組內殘差排好後 P99.569 減 P0.431，只看中間二百三十二分之二百三十），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「二百三十二分位距」）"],
      ["Shift+Ctrl+Alt+F295", "清除二百三十二分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "tritrigintiducentvdc-toggle") {
      /* homepage-round503：面板已關閉，開關課堂二百三十三分位距比 */
      if (window.__homepage503Qtritrigintiducentvdc) {
        window.__homepage503Qtritrigintiducentvdc(false);
      }
    } else if (action === "tritrigintiducentvdc-clear") {
      /* homepage-round503：面板已關閉，清除二百三十三分位距比練習成績 */
      if (window.__homepage503Qtritrigintiducentvdc) {
        window.__homepage503Qtritrigintiducentvdc(true);
      }
      /* homepage-round503：二百三十三分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F296", "開關課堂二百三十三分位距比（大圖依 x 分低半與高半，各算二百三十三分位距散布（組內殘差排好後 P99.571 減 P0.429，只看中間二百三十三分之二百三十一），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「二百三十三分位距」）"],
      ["Shift+Ctrl+Alt+F296", "清除二百三十三分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "quattuortrigintiducentvdc-toggle") {
      /* homepage-round504：面板已關閉，開關課堂二百三十四分位距比 */
      if (window.__homepage504Qquattuortrigintiducentvdc) {
        window.__homepage504Qquattuortrigintiducentvdc(false);
      }
    } else if (action === "quattuortrigintiducentvdc-clear") {
      /* homepage-round504：面板已關閉，清除二百三十四分位距比練習成績 */
      if (window.__homepage504Qquattuortrigintiducentvdc) {
        window.__homepage504Qquattuortrigintiducentvdc(true);
      }
      /* homepage-round504：二百三十四分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F297", "開關課堂二百三十四分位距比（大圖依 x 分低半與高半，各算二百三十四分位距散布（組內殘差排好後 P99.573 減 P0.427，只看中間二百三十四分之二百三十二），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「二百三十四分位距」）"],
      ["Shift+Ctrl+Alt+F297", "清除二百三十四分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "quinquetrigintiducentvdc-toggle") {
      /* homepage-round505：面板已關閉，開關課堂二百三十五分位距比 */
      if (window.__homepage505Qquinquetrigintiducentvdc) {
        window.__homepage505Qquinquetrigintiducentvdc(false);
      }
    } else if (action === "quinquetrigintiducentvdc-clear") {
      /* homepage-round505：面板已關閉，清除二百三十五分位距比練習成績 */
      if (window.__homepage505Qquinquetrigintiducentvdc) {
        window.__homepage505Qquinquetrigintiducentvdc(true);
      }
      /* homepage-round505：二百三十五分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F298", "開關課堂二百三十五分位距比（大圖依 x 分低半與高半，各算二百三十五分位距散布（組內殘差排好後 P99.574 減 P0.426，只看中間二百三十五分之二百三十三），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「二百三十五分位距」）"],
      ["Shift+Ctrl+Alt+F298", "清除二百三十五分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "sextrigintiducentvdc-toggle") {
      /* homepage-round506：面板已關閉，開關課堂二百三十六分位距比 */
      if (window.__homepage506Qsextrigintiducentvdc) {
        window.__homepage506Qsextrigintiducentvdc(false);
      }
    } else if (action === "sextrigintiducentvdc-clear") {
      /* homepage-round506：面板已關閉，清除二百三十六分位距比練習成績 */
      if (window.__homepage506Qsextrigintiducentvdc) {
        window.__homepage506Qsextrigintiducentvdc(true);
      }
      /* homepage-round506：二百三十六分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F299", "開關課堂二百三十六分位距比（大圖依 x 分低半與高半，各算二百三十六分位距散布（組內殘差排好後 P99.576 減 P0.424，只看中間二百三十六分之二百三十四），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「二百三十六分位距」）"],
      ["Shift+Ctrl+Alt+F299", "清除二百三十六分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "septemtrigintiducentvdc-toggle") {
      /* homepage-round507：面板已關閉，開關課堂二百三十七分位距比 */
      if (window.__homepage507Qseptemtrigintiducentvdc) {
        window.__homepage507Qseptemtrigintiducentvdc(false);
      }
    } else if (action === "septemtrigintiducentvdc-clear") {
      /* homepage-round507：面板已關閉，清除二百三十七分位距比練習成績 */
      if (window.__homepage507Qseptemtrigintiducentvdc) {
        window.__homepage507Qseptemtrigintiducentvdc(true);
      }
      /* homepage-round507：二百三十七分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F300", "開關課堂二百三十七分位距比（大圖依 x 分低半與高半，各算二百三十七分位距散布（組內殘差排好後 P99.578 減 P0.422，只看中間二百三十七分之二百三十五），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「二百三十七分位距」）"],
      ["Shift+Ctrl+Alt+F300", "清除二百三十七分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "octotrigintiducentvdc-toggle") {
      /* homepage-round508：面板已關閉，開關課堂二百三十八分位距比 */
      if (window.__homepage508Qoctotrigintiducentvdc) {
        window.__homepage508Qoctotrigintiducentvdc(false);
      }
    } else if (action === "octotrigintiducentvdc-clear") {
      /* homepage-round508：面板已關閉，清除二百三十八分位距比練習成績 */
      if (window.__homepage508Qoctotrigintiducentvdc) {
        window.__homepage508Qoctotrigintiducentvdc(true);
      }
      /* homepage-round508：二百三十八分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F301", "開關課堂二百三十八分位距比（大圖依 x 分低半與高半，各算二百三十八分位距散布（組內殘差排好後 P99.580 減 P0.420，只看中間二百三十八分之二百三十六），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「二百三十八分位距」）"],
      ["Shift+Ctrl+Alt+F301", "清除二百三十八分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "novemtrigintiducentvdc-toggle") {
      /* homepage-round509：面板已關閉，開關課堂二百三十九分位距比 */
      if (window.__homepage509Qnovemtrigintiducentvdc) {
        window.__homepage509Qnovemtrigintiducentvdc(false);
      }
    } else if (action === "novemtrigintiducentvdc-clear") {
      /* homepage-round509：面板已關閉，清除二百三十九分位距比練習成績 */
      if (window.__homepage509Qnovemtrigintiducentvdc) {
        window.__homepage509Qnovemtrigintiducentvdc(true);
      }
      /* homepage-round509：二百三十九分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F302", "開關課堂二百三十九分位距比（大圖依 x 分低半與高半，各算二百三十九分位距散布（組內殘差排好後 P99.582 減 P0.418，只看中間二百三十九分之二百三十七），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「二百三十九分位距」）"],
      ["Shift+Ctrl+Alt+F302", "清除二百三十九分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "quadragintaducentvdc-toggle") {
      /* homepage-round510：面板已關閉，開關課堂二百四十分位距比 */
      if (window.__homepage510Qquadragintaducentvdc) {
        window.__homepage510Qquadragintaducentvdc(false);
      }
    } else if (action === "quadragintaducentvdc-clear") {
      /* homepage-round510：面板已關閉，清除二百四十分位距比練習成績 */
      if (window.__homepage510Qquadragintaducentvdc) {
        window.__homepage510Qquadragintaducentvdc(true);
      }
      /* homepage-round510：二百四十分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F303", "開關課堂二百四十分位距比（大圖依 x 分低半與高半，各算二百四十分位距散布（組內殘差排好後 P99.583 減 P0.417，只看中間二百四十分之二百三十八），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「二百四十分位距」）"],
      ["Shift+Ctrl+Alt+F303", "清除二百四十分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "unquadragintaducentvdc-toggle") {
      /* homepage-round511：面板已關閉，開關課堂二百四十一分位距比 */
      if (window.__homepage511Qununquadragintaducentvdc) {
        window.__homepage511Qununquadragintaducentvdc(false);
      }
    } else if (action === "unquadragintaducentvdc-clear") {
      /* homepage-round511：面板已關閉，清除二百四十一分位距比練習成績 */
      if (window.__homepage511Qununquadragintaducentvdc) {
        window.__homepage511Qununquadragintaducentvdc(true);
      }
      /* homepage-round511：二百四十一分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F304", "開關課堂二百四十一分位距比（大圖依 x 分低半與高半，各算二百四十一分位距散布（組內殘差排好後 P99.585 減 P0.415，只看中間二百四十一分之二百三十九），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「二百四十一分位距」）"],
      ["Shift+Ctrl+Alt+F304", "清除二百四十一分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "duoquadragintaducentvdc-toggle") {
      /* homepage-round512：面板已關閉，開關課堂二百四十二分位距比 */
      if (window.__homepage512Qunduoquadragintaducentvdc) {
        window.__homepage512Qunduoquadragintaducentvdc(false);
      }
    } else if (action === "duoquadragintaducentvdc-clear") {
      /* homepage-round512：面板已關閉，清除二百四十二分位距比練習成績 */
      if (window.__homepage512Qunduoquadragintaducentvdc) {
        window.__homepage512Qunduoquadragintaducentvdc(true);
      }
      /* homepage-round512：二百四十二分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F305", "開關課堂二百四十二分位距比（大圖依 x 分低半與高半，各算二百四十二分位距散布（組內殘差排好後 P99.587 減 P0.413，只看中間二百四十二分之二百四十），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「二百四十二分位距」）"],
      ["Shift+Ctrl+Alt+F305", "清除二百四十二分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "triquadragintaducentvdc-toggle") {
      /* homepage-round513：面板已關閉，開關課堂二百四十三分位距比 */
      if (window.__homepage513Quntriquadragintaducentvdc) {
        window.__homepage513Quntriquadragintaducentvdc(false);
      }
    } else if (action === "triquadragintaducentvdc-clear") {
      /* homepage-round513：面板已關閉，清除二百四十三分位距比練習成績 */
      if (window.__homepage513Quntriquadragintaducentvdc) {
        window.__homepage513Quntriquadragintaducentvdc(true);
      }
      /* homepage-round513：二百四十三分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F306", "開關課堂二百四十三分位距比（大圖依 x 分低半與高半，各算二百四十三分位距散布（組內殘差排好後 P99.588 減 P0.412，只看中間二百四十三分之二百四十一），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「二百四十三分位距」）"],
      ["Shift+Ctrl+Alt+F306", "清除二百四十三分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "quattuorquadragintaducentvdc-toggle") {
      /* homepage-round514：面板已關閉，開關課堂二百四十四分位距比 */
      if (window.__homepage514Qunquattuorquadragintaducentvdc) {
        window.__homepage514Qunquattuorquadragintaducentvdc(false);
      }
    } else if (action === "quattuorquadragintaducentvdc-clear") {
      /* homepage-round514：面板已關閉，清除二百四十四分位距比練習成績 */
      if (window.__homepage514Qunquattuorquadragintaducentvdc) {
        window.__homepage514Qunquattuorquadragintaducentvdc(true);
      }
      /* homepage-round514：二百四十四分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F307", "開關課堂二百四十四分位距比（大圖依 x 分低半與高半，各算二百四十四分位距散布（組內殘差排好後 P99.590 減 P0.410，只看中間二百四十四分之二百四十二），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「二百四十四分位距」）"],
      ["Shift+Ctrl+Alt+F307", "清除二百四十四分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "quinquequadragintaducentvdc-toggle") {
      /* homepage-round515：面板已關閉，開關課堂二百四十五分位距比 */
      if (window.__homepage515Qunquinquequadragintaducentvdc) {
        window.__homepage515Qunquinquequadragintaducentvdc(false);
      }
    } else if (action === "quinquequadragintaducentvdc-clear") {
      /* homepage-round515：面板已關閉，清除二百四十五分位距比練習成績 */
      if (window.__homepage515Qunquinquequadragintaducentvdc) {
        window.__homepage515Qunquinquequadragintaducentvdc(true);
      }
      /* homepage-round515：二百四十五分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F308", "開關課堂二百四十五分位距比（大圖依 x 分低半與高半，各算二百四十五分位距散布（組內殘差排好後 P99.592 減 P0.408，只看中間二百四十五分之二百四十三），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「二百四十五分位距」）"],
      ["Shift+Ctrl+Alt+F308", "清除二百四十五分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "sexquadragintaducentvdc-toggle") {
      /* homepage-round516：面板已關閉，開關課堂二百四十六分位距比 */
      if (window.__homepage516Qunsexquadragintaducentvdc) {
        window.__homepage516Qunsexquadragintaducentvdc(false);
      }
    } else if (action === "sexquadragintaducentvdc-clear") {
      /* homepage-round516：面板已關閉，清除二百四十六分位距比練習成績 */
      if (window.__homepage516Qunsexquadragintaducentvdc) {
        window.__homepage516Qunsexquadragintaducentvdc(true);
      }
      /* homepage-round516：二百四十六分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F309", "開關課堂二百四十六分位距比（大圖依 x 分低半與高半，各算二百四十六分位距散布（組內殘差排好後 P99.593 減 P0.407，只看中間二百四十六分之二百四十四），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「二百四十六分位距」）"],
      ["Shift+Ctrl+Alt+F309", "清除二百四十六分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "septemquadragintaducentvdc-toggle") {
      /* homepage-round517：面板已關閉，開關課堂二百四十七分位距比 */
      if (window.__homepage517Qunseptemquadragintaducentvdc) {
        window.__homepage517Qunseptemquadragintaducentvdc(false);
      }
    } else if (action === "septemquadragintaducentvdc-clear") {
      /* homepage-round517：面板已關閉，清除二百四十七分位距比練習成績 */
      if (window.__homepage517Qunseptemquadragintaducentvdc) {
        window.__homepage517Qunseptemquadragintaducentvdc(true);
      }
      /* homepage-round517：二百四十七分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F310", "開關課堂二百四十七分位距比（大圖依 x 分低半與高半，各算二百四十七分位距散布（組內殘差排好後 P99.595 減 P0.405，只看中間二百四十七分之二百四十五），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「二百四十七分位距」）"],
      ["Shift+Ctrl+Alt+F310", "清除二百四十七分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "octoquadragintaducentvdc-toggle") {
      /* homepage-round518：面板已關閉，開關課堂二百四十八分位距比 */
      if (window.__homepage518Qunoctoquadragintaducentvdc) {
        window.__homepage518Qunoctoquadragintaducentvdc(false);
      }
    } else if (action === "octoquadragintaducentvdc-clear") {
      /* homepage-round518：面板已關閉，清除二百四十八分位距比練習成績 */
      if (window.__homepage518Qunoctoquadragintaducentvdc) {
        window.__homepage518Qunoctoquadragintaducentvdc(true);
      }
      /* homepage-round518：二百四十八分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F311", "開關課堂二百四十八分位距比（大圖依 x 分低半與高半，各算二百四十八分位距散布（組內殘差排好後 P99.597 減 P0.403，只看中間二百四十八分之二百四十六），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「二百四十八分位距」）"],
      ["Shift+Ctrl+Alt+F311", "清除二百四十八分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "novemquadragintaducentvdc-toggle") {
      /* homepage-round519：面板已關閉，開關課堂二百四十九分位距比 */
      if (window.__homepage519Qunnovemquadragintaducentvdc) {
        window.__homepage519Qunnovemquadragintaducentvdc(false);
      }
    } else if (action === "novemquadragintaducentvdc-clear") {
      /* homepage-round519：面板已關閉，清除二百四十九分位距比練習成績 */
      if (window.__homepage519Qunnovemquadragintaducentvdc) {
        window.__homepage519Qunnovemquadragintaducentvdc(true);
      }
      /* homepage-round519：二百四十九分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F312", "開關課堂二百四十九分位距比（大圖依 x 分低半與高半，各算二百四十九分位距散布（組內殘差排好後 P99.598 減 P0.402，只看中間二百四十九分之二百四十七），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「二百四十九分位距」）"],
      ["Shift+Ctrl+Alt+F312", "清除二百四十九分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "quinquagintaducentvdc-toggle") {
      /* homepage-round520：面板已關閉，開關課堂二百五十分位距比 */
      if (window.__homepage520Qquinquagintaducentvdc) {
        window.__homepage520Qquinquagintaducentvdc(false);
      }
    } else if (action === "quinquagintaducentvdc-clear") {
      /* homepage-round520：面板已關閉，清除二百五十分位距比練習成績 */
      if (window.__homepage520Qquinquagintaducentvdc) {
        window.__homepage520Qquinquagintaducentvdc(true);
      }
      /* homepage-round520：二百五十分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F313", "開關課堂二百五十分位距比（大圖依 x 分低半與高半，各算二百五十分位距散布（組內殘差排好後 P99.6 減 P0.4，只看中間二百五十分之二百四十八），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「二百五十分位距」）"],
      ["Shift+Ctrl+Alt+F313", "清除二百五十分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "unquinquagintaducentvdc-toggle") {
      /* homepage-round521：面板已關閉，開關課堂二百五十一分位距比 */
      if (window.__homepage521Qunquinquagintaducentvdc) {
        window.__homepage521Qunquinquagintaducentvdc(false);
      }
    } else if (action === "unquinquagintaducentvdc-clear") {
      /* homepage-round521：面板已關閉，清除二百五十一分位距比練習成績 */
      if (window.__homepage521Qunquinquagintaducentvdc) {
        window.__homepage521Qunquinquagintaducentvdc(true);
      }
      /* homepage-round521：二百五十一分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F314", "開關課堂二百五十一分位距比（大圖依 x 分低半與高半，各算二百五十一分位距散布（組內殘差排好後 P99.602 減 P0.398，只看中間二百五十一分之二百四十九），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「二百五十一分位距」）"],
      ["Shift+Ctrl+Alt+F314", "清除二百五十一分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "duoquinquagintaducentvdc-toggle") {
      /* homepage-round522：面板已關閉，開關課堂二百五十二分位距比 */
      if (window.__homepage522Qduoquinquagintaducentvdc) {
        window.__homepage522Qduoquinquagintaducentvdc(false);
      }
    } else if (action === "duoquinquagintaducentvdc-clear") {
      /* homepage-round522：面板已關閉，清除二百五十二分位距比練習成績 */
      if (window.__homepage522Qduoquinquagintaducentvdc) {
        window.__homepage522Qduoquinquagintaducentvdc(true);
      }
      /* homepage-round522：二百五十二分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F315", "開關課堂二百五十二分位距比（大圖依 x 分低半與高半，各算二百五十二分位距散布（組內殘差排好後 P99.603 減 P0.397，只看中間二百五十二分之二百五十），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「二百五十二分位距」）"],
      ["Shift+Ctrl+Alt+F315", "清除二百五十二分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "triquinquagintaducentvdc-toggle") {
      /* homepage-round523：面板已關閉，開關課堂二百五十三分位距比 */
      if (window.__homepage523Qtriquinquagintaducentvdc) {
        window.__homepage523Qtriquinquagintaducentvdc(false);
      }
    } else if (action === "triquinquagintaducentvdc-clear") {
      /* homepage-round523：面板已關閉，清除二百五十三分位距比練習成績 */
      if (window.__homepage523Qtriquinquagintaducentvdc) {
        window.__homepage523Qtriquinquagintaducentvdc(true);
      }
      /* homepage-round523：二百五十三分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F316", "開關課堂二百五十三分位距比（大圖依 x 分低半與高半，各算二百五十三分位距散布（組內殘差排好後 P99.605 減 P0.395，只看中間二百五十三分之二百五十一），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「二百五十三分位距」）"],
      ["Shift+Ctrl+Alt+F316", "清除二百五十三分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "quattuorquinquagintaducentvdc-toggle") {
      /* homepage-round524：面板已關閉，開關課堂二百五十四分位距比 */
      if (window.__homepage524Qquattuorquinquagintaducentvdc) {
        window.__homepage524Qquattuorquinquagintaducentvdc(false);
      }
    } else if (action === "quattuorquinquagintaducentvdc-clear") {
      /* homepage-round524：面板已關閉，清除二百五十四分位距比練習成績 */
      if (window.__homepage524Qquattuorquinquagintaducentvdc) {
        window.__homepage524Qquattuorquinquagintaducentvdc(true);
      }
      /* homepage-round524：二百五十四分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F317", "開關課堂二百五十四分位距比（大圖依 x 分低半與高半，各算二百五十四分位距散布（組內殘差排好後 P99.606 減 P0.394，只看中間二百五十四分之二百五十二），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「二百五十四分位距」）"],
      ["Shift+Ctrl+Alt+F317", "清除二百五十四分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "quinquequinquagintaducentvdc-toggle") {
      /* homepage-round525：面板已關閉，開關課堂二百五十五分位距比 */
      if (window.__homepage525Qquinquequinquagintaducentvdc) {
        window.__homepage525Qquinquequinquagintaducentvdc(false);
      }
    } else if (action === "quinquequinquagintaducentvdc-clear") {
      /* homepage-round525：面板已關閉，清除二百五十五分位距比練習成績 */
      if (window.__homepage525Qquinquequinquagintaducentvdc) {
        window.__homepage525Qquinquequinquagintaducentvdc(true);
      }
      /* homepage-round525：二百五十五分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F318", "開關課堂二百五十五分位距比（大圖依 x 分低半與高半，各算二百五十五分位距散布（組內殘差排好後 P99.608 減 P0.392，只看中間二百五十五分之二百五十三），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「二百五十五分位距」）"],
      ["Shift+Ctrl+Alt+F318", "清除二百五十五分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "sexquinquagintaducentvdc-toggle") {
      /* homepage-round526：面板已關閉，開關課堂二百五十六分位距比 */
      if (window.__homepage526Qsexquinquagintaducentvdc) {
        window.__homepage526Qsexquinquagintaducentvdc(false);
      }
    } else if (action === "sexquinquagintaducentvdc-clear") {
      /* homepage-round526：面板已關閉，清除二百五十六分位距比練習成績 */
      if (window.__homepage526Qsexquinquagintaducentvdc) {
        window.__homepage526Qsexquinquagintaducentvdc(true);
      }
      /* homepage-round526：二百五十六分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F319", "開關課堂二百五十六分位距比（大圖依 x 分低半與高半，各算二百五十六分位距散布（組內殘差排好後 P99.609 減 P0.391，只看中間二百五十六分之二百五十四），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「二百五十六分位距」）"],
      ["Shift+Ctrl+Alt+F319", "清除二百五十六分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "septemquinquagintaducentvdc-toggle") {
      /* homepage-round527：面板已關閉，開關課堂二百五十七分位距比 */
      if (window.__homepage527Qseptemquinquagintaducentvdc) {
        window.__homepage527Qseptemquinquagintaducentvdc(false);
      }
    } else if (action === "septemquinquagintaducentvdc-clear") {
      /* homepage-round527：面板已關閉，清除二百五十七分位距比練習成績 */
      if (window.__homepage527Qseptemquinquagintaducentvdc) {
        window.__homepage527Qseptemquinquagintaducentvdc(true);
      }
      /* homepage-round527：二百五十七分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F320", "開關課堂二百五十七分位距比（大圖依 x 分低半與高半，各算二百五十七分位距散布（組內殘差排好後 P99.611 減 P0.389，只看中間二百五十七分之二百五十五），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「二百五十七分位距」）"],
      ["Shift+Ctrl+Alt+F320", "清除二百五十七分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "octoquinquagintaducentvdc-toggle") {
      /* homepage-round528：面板已關閉，開關課堂二百五十八分位距比 */
      if (window.__homepage528Qoctoquinquagintaducentvdc) {
        window.__homepage528Qoctoquinquagintaducentvdc(false);
      }
    } else if (action === "octoquinquagintaducentvdc-clear") {
      /* homepage-round528：面板已關閉，清除二百五十八分位距比練習成績 */
      if (window.__homepage528Qoctoquinquagintaducentvdc) {
        window.__homepage528Qoctoquinquagintaducentvdc(true);
      }
      /* homepage-round528：二百五十八分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F321", "開關課堂二百五十八分位距比（大圖依 x 分低半與高半，各算二百五十八分位距散布（組內殘差排好後 P99.612 減 P0.388，只看中間二百五十八分之二百五十六），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「二百五十八分位距」）"],
      ["Shift+Ctrl+Alt+F321", "清除二百五十八分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "novemquinquagintaducentvdc-toggle") {
      /* homepage-round529：面板已關閉，開關課堂二百五十九分位距比 */
      if (window.__homepage529Qnovemquinquagintaducentvdc) {
        window.__homepage529Qnovemquinquagintaducentvdc(false);
      }
    } else if (action === "novemquinquagintaducentvdc-clear") {
      /* homepage-round529：面板已關閉，清除二百五十九分位距比練習成績 */
      if (window.__homepage529Qnovemquinquagintaducentvdc) {
        window.__homepage529Qnovemquinquagintaducentvdc(true);
      }
      /* homepage-round529：二百五十九分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F322", "開關課堂二百五十九分位距比（大圖依 x 分低半與高半，各算二百五十九分位距散布（組內殘差排好後 P99.614 減 P0.386，只看中間二百五十九分之二百五十七），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「二百五十九分位距」）"],
      ["Shift+Ctrl+Alt+F322", "清除二百五十九分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "sexagintaducentvdc-toggle") {
      /* homepage-round530：面板已關閉，開關課堂二百六十分位距比 */
      if (window.__homepage530Qsexagintaducentvdc) {
        window.__homepage530Qsexagintaducentvdc(false);
      }
    } else if (action === "sexagintaducentvdc-clear") {
      /* homepage-round530：面板已關閉，清除二百六十分位距比練習成績 */
      if (window.__homepage530Qsexagintaducentvdc) {
        window.__homepage530Qsexagintaducentvdc(true);
      }
      /* homepage-round530：二百六十分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F323", "開關課堂二百六十分位距比（大圖依 x 分低半與高半，各算二百六十分位距散布（組內殘差排好後 P99.615 減 P0.385，只看中間二百六十分之二百五十八），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「二百六十分位距」）"],
      ["Shift+Ctrl+Alt+F323", "清除二百六十分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "unsexagintaducentvdc-toggle") {
      /* homepage-round531：面板已關閉，開關課堂二百六十一分位距比 */
      if (window.__homepage531Qunsexagintaducentvdc) {
        window.__homepage531Qunsexagintaducentvdc(false);
      }
    } else if (action === "unsexagintaducentvdc-clear") {
      /* homepage-round531：面板已關閉，清除二百六十一分位距比練習成績 */
      if (window.__homepage531Qunsexagintaducentvdc) {
        window.__homepage531Qunsexagintaducentvdc(true);
      }
      /* homepage-round531：二百六十一分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F324", "開關課堂二百六十一分位距比（大圖依 x 分低半與高半，各算二百六十一分位距散布（組內殘差排好後 P99.617 減 P0.383，只看中間二百六十一分之二百五十九），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「二百六十一分位距」）"],
      ["Shift+Ctrl+Alt+F324", "清除二百六十一分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "duosexagintaducentvdc-toggle") {
      /* homepage-round532：面板已關閉，開關課堂二百六十二分位距比 */
      if (window.__homepage532Qduosexagintaducentvdc) {
        window.__homepage532Qduosexagintaducentvdc(false);
      }
    } else if (action === "duosexagintaducentvdc-clear") {
      /* homepage-round532：面板已關閉，清除二百六十二分位距比練習成績 */
      if (window.__homepage532Qduosexagintaducentvdc) {
        window.__homepage532Qduosexagintaducentvdc(true);
      }
      /* homepage-round532：二百六十二分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F325", "開關課堂二百六十二分位距比（大圖依 x 分低半與高半，各算二百六十二分位距散布（組內殘差排好後 P99.618 減 P0.382，只看中間二百六十二分之二百六十），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「二百六十二分位距」）"],
      ["Shift+Ctrl+Alt+F325", "清除二百六十二分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "octotriginticentvdc-toggle") {
    } else if (action === "trisexagintaducentvdc-toggle") {
      /* homepage-round533：面板已關閉，開關課堂二百六十三分位距比 */
      if (window.__homepage533Qtrisexagintaducentvdc) {
        window.__homepage533Qtrisexagintaducentvdc(false);
      }
    } else if (action === "trisexagintaducentvdc-clear") {
      /* homepage-round533：面板已關閉，清除二百六十三分位距比練習成績 */
      if (window.__homepage533Qtrisexagintaducentvdc) {
        window.__homepage533Qtrisexagintaducentvdc(true);
      }
      /* homepage-round533：二百六十三分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F326", "開關課堂二百六十三分位距比（大圖依 x 分低半與高半，各算二百六十三分位距散布（組內殘差排好後 P99.620 減 P0.380，只看中間二百六十三分之二百六十一），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「二百六十三分位距」）"],
      ["Shift+Ctrl+Alt+F326", "清除二百六十三分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "octotriginticentvdc-toggle") {
    } else if (action === "quattuorsexagintaducentvdc-toggle") {
      /* homepage-round534：面板已關閉，開關課堂二百六十四分位距比 */
      if (window.__homepage534Qquattuorsexagintaducentvdc) {
        window.__homepage534Qquattuorsexagintaducentvdc(false);
      }
    } else if (action === "quattuorsexagintaducentvdc-clear") {
      /* homepage-round534：面板已關閉，清除二百六十四分位距比練習成績 */
      if (window.__homepage534Qquattuorsexagintaducentvdc) {
        window.__homepage534Qquattuorsexagintaducentvdc(true);
      }
      /* homepage-round534：二百六十四分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F327", "開關課堂二百六十四分位距比（大圖依 x 分低半與高半，各算二百六十四分位距散布（組內殘差排好後 P99.621 減 P0.379，只看中間二百六十四分之二百六十二），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「二百六十四分位距」）"],
      ["Shift+Ctrl+Alt+F327", "清除二百六十四分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "octotriginticentvdc-toggle") {
    } else if (action === "quinquesexagintaducentvdc-toggle") {
      /* homepage-round535：面板已關閉，開關課堂二百六十五分位距比 */
      if (window.__homepage535Qquinquesexagintaducentvdc) {
        window.__homepage535Qquinquesexagintaducentvdc(false);
      }
    } else if (action === "quinquesexagintaducentvdc-clear") {
      /* homepage-round535：面板已關閉，清除二百六十五分位距比練習成績 */
      if (window.__homepage535Qquinquesexagintaducentvdc) {
        window.__homepage535Qquinquesexagintaducentvdc(true);
      }
      /* homepage-round535：二百六十五分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F328", "開關課堂二百六十五分位距比（大圖依 x 分低半與高半，各算二百六十五分位距散布（組內殘差排好後 P99.623 減 P0.377，只看中間二百六十五分之二百六十三），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「二百六十五分位距」）"],
      ["Shift+Ctrl+Alt+F328", "清除二百六十五分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "octotriginticentvdc-toggle") {
    } else if (action === "sexsexagintaducentvdc-toggle") {
      /* homepage-round536：面板已關閉，開關課堂二百六十六分位距比 */
      if (window.__homepage536Qsexsexagintaducentvdc) {
        window.__homepage536Qsexsexagintaducentvdc(false);
      }
    } else if (action === "sexsexagintaducentvdc-clear") {
      /* homepage-round536：面板已關閉，清除二百六十六分位距比練習成績 */
      if (window.__homepage536Qsexsexagintaducentvdc) {
        window.__homepage536Qsexsexagintaducentvdc(true);
      }
      /* homepage-round536：二百六十六分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F329", "開關課堂二百六十六分位距比（大圖依 x 分低半與高半，各算二百六十六分位距散布（組內殘差排好後 P99.624 減 P0.376，只看中間二百六十六分之二百六十四），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「二百六十六分位距」）"],
      ["Shift+Ctrl+Alt+F329", "清除二百六十六分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "octotriginticentvdc-toggle") {
    } else if (action === "septemsexagintaducentvdc-toggle") {
      /* homepage-round537：面板已關閉，開關課堂二百六十七分位距比 */
      if (window.__homepage537Qseptemsexagintaducentvdc) {
        window.__homepage537Qseptemsexagintaducentvdc(false);
      }
    } else if (action === "septemsexagintaducentvdc-clear") {
      /* homepage-round537：面板已關閉，清除二百六十七分位距比練習成績 */
      if (window.__homepage537Qseptemsexagintaducentvdc) {
        window.__homepage537Qseptemsexagintaducentvdc(true);
      }
      /* homepage-round537：二百六十七分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F330", "開關課堂二百六十七分位距比（大圖依 x 分低半與高半，各算二百六十七分位距散布（組內殘差排好後 P99.625 減 P0.375，只看中間二百六十七分之二百六十五），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「二百六十七分位距」）"],
      ["Shift+Ctrl+Alt+F330", "清除二百六十七分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "octotriginticentvdc-toggle") {
    } else if (action === "octosexagintaducentvdc-toggle") {
      /* homepage-round538：面板已關閉，開關課堂二百六十八分位距比 */
      if (window.__homepage538Qoctosexagintaducentvdc) {
        window.__homepage538Qoctosexagintaducentvdc(false);
      }
    } else if (action === "octosexagintaducentvdc-clear") {
      /* homepage-round538：面板已關閉，清除二百六十八分位距比練習成績 */
      if (window.__homepage538Qoctosexagintaducentvdc) {
        window.__homepage538Qoctosexagintaducentvdc(true);
      }
      /* homepage-round538：二百六十八分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F331", "開關課堂二百六十八分位距比（大圖依 x 分低半與高半，各算二百六十八分位距散布（組內殘差排好後 P99.627 減 P0.373，只看中間二百六十八分之二百六十六），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「二百六十八分位距」）"],
      ["Shift+Ctrl+Alt+F331", "清除二百六十八分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "octotriginticentvdc-toggle") {
    } else if (action === "novemsexagintaducentvdc-toggle") {
      /* homepage-round539：面板已關閉，開關課堂二百六十九分位距比 */
      if (window.__homepage539Qnovemsexagintaducentvdc) {
        window.__homepage539Qnovemsexagintaducentvdc(false);
      }
    } else if (action === "novemsexagintaducentvdc-clear") {
      /* homepage-round539：面板已關閉，清除二百六十九分位距比練習成績 */
      if (window.__homepage539Qnovemsexagintaducentvdc) {
        window.__homepage539Qnovemsexagintaducentvdc(true);
      }
      /* homepage-round539：二百六十九分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F332", "開關課堂二百六十九分位距比（大圖依 x 分低半與高半，各算二百六十九分位距散布（組內殘差排好後 P99.628 減 P0.372，只看中間二百六十九分之二百六十七），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「二百六十九分位距」）"],
      ["Shift+Ctrl+Alt+F332", "清除二百六十九分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "octotriginticentvdc-toggle") {
    } else if (action === "septuagintaducentvdc-toggle") {
      /* homepage-round540：面板已關閉，開關課堂二百七十分位距比 */
      if (window.__homepage540Qseptuagintaducentvdc) {
        window.__homepage540Qseptuagintaducentvdc(false);
      }
    } else if (action === "septuagintaducentvdc-clear") {
      /* homepage-round540：面板已關閉，清除二百七十分位距比練習成績 */
      if (window.__homepage540Qseptuagintaducentvdc) {
        window.__homepage540Qseptuagintaducentvdc(true);
      }
      /* homepage-round540：二百七十分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F333", "開關課堂二百七十分位距比（大圖依 x 分低半與高半，各算二百七十分位距散布（組內殘差排好後 P99.630 減 P0.370，只看中間二百七十分之二百六十八），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「二百七十分位距」）"],
      ["Shift+Ctrl+Alt+F333", "清除二百七十分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "octotriginticentvdc-toggle") {
    } else if (action === "unseptuagintaducentvdc-toggle") {
      /* homepage-round541：面板已關閉，開關課堂二百七十一分位距比 */
      if (window.__homepage541Qunseptuagintaducentvdc) {
        window.__homepage541Qunseptuagintaducentvdc(false);
      }
    } else if (action === "unseptuagintaducentvdc-clear") {
      /* homepage-round541：面板已關閉，清除二百七十一分位距比練習成績 */
      if (window.__homepage541Qunseptuagintaducentvdc) {
        window.__homepage541Qunseptuagintaducentvdc(true);
      }
      /* homepage-round541：二百七十一分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F334", "開關課堂二百七十一分位距比（大圖依 x 分低半與高半，各算二百七十一分位距散布（組內殘差排好後 P99.631 減 P0.369，只看中間二百七十一分之二百六十九），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「二百七十一分位距」）"],
      ["Shift+Ctrl+Alt+F334", "清除二百七十一分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "octotriginticentvdc-toggle") {
    } else if (action === "duoseptuagintaducentvdc-toggle") {
      /* homepage-round542：面板已關閉，開關課堂二百七十二分位距比 */
      if (window.__homepage542Qduoseptuagintaducentvdc) {
        window.__homepage542Qduoseptuagintaducentvdc(false);
      }
    } else if (action === "duoseptuagintaducentvdc-clear") {
      /* homepage-round542：面板已關閉，清除二百七十二分位距比練習成績 */
      if (window.__homepage542Qduoseptuagintaducentvdc) {
        window.__homepage542Qduoseptuagintaducentvdc(true);
      }
      /* homepage-round542：二百七十二分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F335", "開關課堂二百七十二分位距比（大圖依 x 分低半與高半，各算二百七十二分位距散布（組內殘差排好後 P99.632 減 P0.368，只看中間二百七十二分之二百七十），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「二百七十二分位距」）"],
      ["Shift+Ctrl+Alt+F335", "清除二百七十二分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "octotriginticentvdc-toggle") {
    } else if (action === "treseptuagintaducentvdc-toggle") {
      /* homepage-round543：面板已關閉，開關課堂二百七十三分位距比 */
      if (window.__homepage543Qtreseptuagintaducentvdc) {
        window.__homepage543Qtreseptuagintaducentvdc(false);
      }
    } else if (action === "treseptuagintaducentvdc-clear") {
      /* homepage-round543：面板已關閉，清除二百七十三分位距比練習成績 */
      if (window.__homepage543Qtreseptuagintaducentvdc) {
        window.__homepage543Qtreseptuagintaducentvdc(true);
      }
      /* homepage-round543：二百七十三分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F336", "開關課堂二百七十三分位距比（大圖依 x 分低半與高半，各算二百七十三分位距散布（組內殘差排好後 P99.634 減 P0.366，只看中間二百七十三分之二百七十一），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「二百七十三分位距」）"],
      ["Shift+Ctrl+Alt+F336", "清除二百七十三分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "quattuorseptuagintaducentvdc-toggle") {
      /* homepage-round544：面板已關閉，開關課堂二百七十四分位距比 */
      if (window.__homepage544Qquattuorseptuagintaducentvdc) {
        window.__homepage544Qquattuorseptuagintaducentvdc(false);
      }
    } else if (action === "quattuorseptuagintaducentvdc-clear") {
      /* homepage-round544：面板已關閉，清除二百七十四分位距比練習成績 */
      if (window.__homepage544Qquattuorseptuagintaducentvdc) {
        window.__homepage544Qquattuorseptuagintaducentvdc(true);
      }
      /* homepage-round544：二百七十四分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F337", "開關課堂二百七十四分位距比（大圖依 x 分低半與高半，各算二百七十四分位距散布（組內殘差排好後 P99.635 減 P0.365，只看中間二百七十四分之二百七十二），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「二百七十四分位距」）"],
      ["Shift+Ctrl+Alt+F337", "清除二百七十四分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "quinqueseptuagintaducentvdc-toggle") {
      /* homepage-round545：面板已關閉，開關課堂二百七十五分位距比 */
      if (window.__homepage545Qquinqueseptuagintaducentvdc) {
        window.__homepage545Qquinqueseptuagintaducentvdc(false);
      }
    } else if (action === "quinqueseptuagintaducentvdc-clear") {
      /* homepage-round545：面板已關閉，清除二百七十五分位距比練習成績 */
      if (window.__homepage545Qquinqueseptuagintaducentvdc) {
        window.__homepage545Qquinqueseptuagintaducentvdc(true);
      }
      /* homepage-round545：二百七十五分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F338", "開關課堂二百七十五分位距比（大圖依 x 分低半與高半，各算二百七十五分位距散布（組內殘差排好後 P99.636 減 P0.364，只看中間二百七十五分之二百七十三），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「二百七十五分位距」）"],
      ["Shift+Ctrl+Alt+F338", "清除二百七十五分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "sexseptuagintaducentvdc-toggle") {
      /* homepage-round546：面板已關閉，開關課堂二百七十六分位距比 */
      if (window.__homepage546Qsexseptuagintaducentvdc) {
        window.__homepage546Qsexseptuagintaducentvdc(false);
      }
    } else if (action === "sexseptuagintaducentvdc-clear") {
      /* homepage-round546：面板已關閉，清除二百七十六分位距比練習成績 */
      if (window.__homepage546Qsexseptuagintaducentvdc) {
        window.__homepage546Qsexseptuagintaducentvdc(true);
      }
      /* homepage-round546：二百七十六分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F339", "開關課堂二百七十六分位距比（大圖依 x 分低半與高半，各算二百七十六分位距散布（組內殘差排好後 P99.638 減 P0.362，只看中間二百七十六分之二百七十四），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「二百七十六分位距」）"],
      ["Shift+Ctrl+Alt+F339", "清除二百七十六分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "septeseptuagintaducentvdc-toggle") {
      /* homepage-round547：面板已關閉，開關課堂二百七十七分位距比 */
      if (window.__homepage547Qsepteseptuagintaducentvdc) {
        window.__homepage547Qsepteseptuagintaducentvdc(false);
      }
    } else if (action === "septeseptuagintaducentvdc-clear") {
      /* homepage-round547：面板已關閉，清除二百七十七分位距比練習成績 */
      if (window.__homepage547Qsepteseptuagintaducentvdc) {
        window.__homepage547Qsepteseptuagintaducentvdc(true);
      }
      /* homepage-round547：二百七十七分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F340", "開關課堂二百七十七分位距比（大圖依 x 分低半與高半，各算二百七十七分位距散布（組內殘差排好後 P99.639 減 P0.361，只看中間二百七十七分之二百七十五），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「二百七十七分位距」）"],
      ["Shift+Ctrl+Alt+F340", "清除二百七十七分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "octoseptuagintaducentvdc-toggle") {
      /* homepage-round548：面板已關閉，開關課堂二百七十八分位距比 */
      if (window.__homepage548Qoctoseptuagintaducentvdc) {
        window.__homepage548Qoctoseptuagintaducentvdc(false);
      }
    } else if (action === "octoseptuagintaducentvdc-clear") {
      /* homepage-round548：面板已關閉，清除二百七十八分位距比練習成績 */
      if (window.__homepage548Qoctoseptuagintaducentvdc) {
        window.__homepage548Qoctoseptuagintaducentvdc(true);
      }
      /* homepage-round548：二百七十八分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F341", "開關課堂二百七十八分位距比（大圖依 x 分低半與高半，各算二百七十八分位距散布（組內殘差排好後 P99.640 減 P0.360，只看中間二百七十八分之二百七十六），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「二百七十八分位距」）"],
      ["Shift+Ctrl+Alt+F341", "清除二百七十八分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "novemseptuagintaducentvdc-toggle") {
      /* homepage-round549：面板已關閉，開關課堂二百七十九分位距比 */
      if (window.__homepage549Qnovemseptuagintaducentvdc) {
        window.__homepage549Qnovemseptuagintaducentvdc(false);
      }
    } else if (action === "novemseptuagintaducentvdc-clear") {
      /* homepage-round549：面板已關閉，清除二百七十九分位距比練習成績 */
      if (window.__homepage549Qnovemseptuagintaducentvdc) {
        window.__homepage549Qnovemseptuagintaducentvdc(true);
      }
      /* homepage-round549：二百七十九分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F342", "開關課堂二百七十九分位距比（大圖依 x 分低半與高半，各算二百七十九分位距散布（組內殘差排好後 P99.642 減 P0.358，只看中間二百七十九分之二百七十七），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「二百七十九分位距」）"],
      ["Shift+Ctrl+Alt+F342", "清除二百七十九分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "octogintaducentvdc-toggle") {
      /* homepage-round550：面板已關閉，開關課堂二百八十分位距比 */
      if (window.__homepage550Qoctogintaducentvdc) {
        window.__homepage550Qoctogintaducentvdc(false);
      }
    } else if (action === "octogintaducentvdc-clear") {
      /* homepage-round550：面板已關閉，清除二百八十分位距比練習成績 */
      if (window.__homepage550Qoctogintaducentvdc) {
        window.__homepage550Qoctogintaducentvdc(true);
      }
      /* homepage-round550：二百八十分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F343", "開關課堂二百八十分位距比（大圖依 x 分低半與高半，各算二百八十分位距散布（組內殘差排好後 P99.643 減 P0.357，只看中間二百八十分之二百七十八），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「二百八十分位距」）"],
      ["Shift+Ctrl+Alt+F343", "清除二百八十分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "unoctogintaducentvdc-toggle") {
      /* homepage-round551：面板已關閉，開關課堂二百八十一分位距比 */
      if (window.__homepage551Qunoctogintaducentvdc) {
        window.__homepage551Qunoctogintaducentvdc(false);
      }
    } else if (action === "unoctogintaducentvdc-clear") {
      /* homepage-round551：面板已關閉，清除二百八十一分位距比練習成績 */
      if (window.__homepage551Qunoctogintaducentvdc) {
        window.__homepage551Qunoctogintaducentvdc(true);
      }
      /* homepage-round551：二百八十一分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F344", "開關課堂二百八十一分位距比（大圖依 x 分低半與高半，各算二百八十一分位距散布（組內殘差排好後 P99.644 減 P0.356，只看中間二百八十一分之二百七十九），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「二百八十一分位距」）"],
      ["Shift+Ctrl+Alt+F344", "清除二百八十一分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "duooctogintaducentvdc-toggle") {
      /* homepage-round552：面板已關閉，開關課堂二百八十二分位距比 */
      if (window.__homepage552Qduooctogintaducentvdc) {
        window.__homepage552Qduooctogintaducentvdc(false);
      }
    } else if (action === "duooctogintaducentvdc-clear") {
      /* homepage-round552：面板已關閉，清除二百八十二分位距比練習成績 */
      if (window.__homepage552Qduooctogintaducentvdc) {
        window.__homepage552Qduooctogintaducentvdc(true);
      }
      /* homepage-round552：二百八十二分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F345", "開關課堂二百八十二分位距比（大圖依 x 分低半與高半，各算二百八十二分位距散布（組內殘差排好後 P99.645 減 P0.355，只看中間二百八十二分之二百八十），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「二百八十二分位距」）"],
      ["Shift+Ctrl+Alt+F345", "清除二百八十二分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "tresoctogintaducentvdc-toggle") {
      /* homepage-round553：面板已關閉，開關課堂二百八十三分位距比 */
      if (window.__homepage553Qtresoctogintaducentvdc) {
        window.__homepage553Qtresoctogintaducentvdc(false);
      }
    } else if (action === "tresoctogintaducentvdc-clear") {
      /* homepage-round553：面板已關閉，清除二百八十三分位距比練習成績 */
      if (window.__homepage553Qtresoctogintaducentvdc) {
        window.__homepage553Qtresoctogintaducentvdc(true);
      }
      /* homepage-round553：二百八十三分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F346", "開關課堂二百八十三分位距比（大圖依 x 分低半與高半，各算二百八十三分位距散布（組內殘差排好後 P99.647 減 P0.353，只看中間二百八十三分之二百八十一），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「二百八十三分位距」）"],
      ["Shift+Ctrl+Alt+F346", "清除二百八十三分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "quattuoroctogintaducentvdc-toggle") {
      /* homepage-round554：面板已關閉，開關課堂二百八十四分位距比 */
      if (window.__homepage554Qquattuoroctogintaducentvdc) {
        window.__homepage554Qquattuoroctogintaducentvdc(false);
      }
    } else if (action === "quattuoroctogintaducentvdc-clear") {
      /* homepage-round554：面板已關閉，清除二百八十四分位距比練習成績 */
      if (window.__homepage554Qquattuoroctogintaducentvdc) {
        window.__homepage554Qquattuoroctogintaducentvdc(true);
      }
      /* homepage-round554：二百八十四分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F347", "開關課堂二百八十四分位距比（大圖依 x 分低半與高半，各算二百八十四分位距散布（組內殘差排好後 P99.648 減 P0.352，只看中間二百八十四分之二百八十一二），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「二百八十四分位距」）"],
      ["Shift+Ctrl+Alt+F347", "清除二百八十四分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "quinqueoctogintaducentvdc-toggle") {
      /* homepage-round555：面板已關閉，開關課堂二百八十五分位距比 */
      if (window.__homepage555Qquinqueoctogintaducentvdc) {
        window.__homepage555Qquinqueoctogintaducentvdc(false);
      }
    } else if (action === "quinqueoctogintaducentvdc-clear") {
      /* homepage-round555：面板已關閉，清除二百八十五分位距比練習成績 */
      if (window.__homepage555Qquinqueoctogintaducentvdc) {
        window.__homepage555Qquinqueoctogintaducentvdc(true);
      }
      /* homepage-round555：二百八十五分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F348", "開關課堂二百八十五分位距比（大圖依 x 分低半與高半，各算二百八十五分位距散布（組內殘差排好後 P99.649 減 P0.351，只看中間二百八十五分之二百八十三），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「二百八十五分位距」）"],
      ["Shift+Ctrl+Alt+F348", "清除二百八十五分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "sexoctogintaducentvdc-toggle") {
      /* homepage-round556：面板已關閉，開關課堂二百八十六分位距比 */
      if (window.__homepage556Qsexoctogintaducentvdc) {
        window.__homepage556Qsexoctogintaducentvdc(false);
      }
    } else if (action === "sexoctogintaducentvdc-clear") {
      /* homepage-round556：面板已關閉，清除二百八十六分位距比練習成績 */
      if (window.__homepage556Qsexoctogintaducentvdc) {
        window.__homepage556Qsexoctogintaducentvdc(true);
      }
      /* homepage-round556：二百八十六分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F349", "開關課堂二百八十六分位距比（大圖依 x 分低半與高半，各算二百八十六分位距散布（組內殘差排好後 P99.650 減 P0.350，只看中間二百八十六分之二百八十四），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「二百八十六分位距」）"],
      ["Shift+Ctrl+Alt+F349", "清除二百八十六分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "septemoctogintaducentvdc-toggle") {
      /* homepage-round557：面板已關閉，開關課堂二百八十七分位距比 */
      if (window.__homepage557Qseptemoctogintaducentvdc) {
        window.__homepage557Qseptemoctogintaducentvdc(false);
      }
    } else if (action === "septemoctogintaducentvdc-clear") {
      /* homepage-round557：面板已關閉，清除二百八十七分位距比練習成績 */
      if (window.__homepage557Qseptemoctogintaducentvdc) {
        window.__homepage557Qseptemoctogintaducentvdc(true);
      }
      /* homepage-round557：二百八十七分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F350", "開關課堂二百八十七分位距比（大圖依 x 分低半與高半，各算二百八十七分位距散布（組內殘差排好後 P99.652 減 P0.348，只看中間二百八十七分之二百八十五），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「二百八十七分位距」）"],
      ["Shift+Ctrl+Alt+F350", "清除二百八十七分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "octotriginticentvdc-toggle") {
    } else if (action === "octooctogintaducentvdc-toggle") {
      /* homepage-round558：面板已關閉，開關課堂二百八十八分位距比 */
      if (window.__homepage558Qoctooctogintaducentvdc) {
        window.__homepage558Qoctooctogintaducentvdc(false);
      }
    } else if (action === "octooctogintaducentvdc-clear") {
      /* homepage-round558：面板已關閉，清除二百八十八分位距比練習成績 */
      if (window.__homepage558Qoctooctogintaducentvdc) {
        window.__homepage558Qoctooctogintaducentvdc(true);
      }
      /* homepage-round558：二百八十八分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F351", "開關課堂二百八十八分位距比（大圖依 x 分低半與高半，各算二百八十八分位距散布（組內殘差排好後 P99.653 減 P0.347，只看中間二百八十八分之二百八十六），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「二百八十八分位距」）"],
      ["Shift+Ctrl+Alt+F351", "清除二百八十八分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "novemoctogintaducentvdc-toggle") {
      /* homepage-round559：面板已關閉，開關課堂二百八十九分位距比 */
      if (window.__homepage559Qnovemoctogintaducentvdc) {
        window.__homepage559Qnovemoctogintaducentvdc(false);
      }
    } else if (action === "novemoctogintaducentvdc-clear") {
      /* homepage-round559：面板已關閉，清除二百八十九分位距比練習成績 */
      if (window.__homepage559Qnovemoctogintaducentvdc) {
        window.__homepage559Qnovemoctogintaducentvdc(true);
      }
      /* homepage-round559：二百八十九分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F352", "開關課堂二百八十九分位距比（大圖依 x 分低半與高半，各算二百八十九分位距散布（組內殘差排好後 P99.654 減 P0.346，只看中間二百八十九分之二百八十七），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「二百八十九分位距」）"],
      ["Shift+Ctrl+Alt+F352", "清除二百八十九分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "nonagintaducentvdc-toggle") {
      /* homepage-round560：面板已關閉，開關課堂二百九十分位距比 */
      if (window.__homepage560Qnonagintaducentvdc) {
        window.__homepage560Qnonagintaducentvdc(false);
      }
    } else if (action === "nonagintaducentvdc-clear") {
      /* homepage-round560：面板已關閉，清除二百九十分位距比練習成績 */
      if (window.__homepage560Qnonagintaducentvdc) {
        window.__homepage560Qnonagintaducentvdc(true);
      }
      /* homepage-round560：二百九十分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F353", "開關課堂二百九十分位距比（大圖依 x 分低半與高半，各算二百九十分位距散布（組內殘差排好後 P99.655 減 P0.345，只看中間二百九十分之二百八十八），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「二百九十分位距」）"],
      ["Shift+Ctrl+Alt+F353", "清除二百九十分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "unnonagintaducentvdc-toggle") {
      /* homepage-round561：面板已關閉，開關課堂二百九十一分位距比 */
      if (window.__homepage561Qunnonagintaducentvdc) {
        window.__homepage561Qunnonagintaducentvdc(false);
      }
    } else if (action === "unnonagintaducentvdc-clear") {
      /* homepage-round561：面板已關閉，清除二百九十一分位距比練習成績 */
      if (window.__homepage561Qunnonagintaducentvdc) {
        window.__homepage561Qunnonagintaducentvdc(true);
      }
      /* homepage-round561：二百九十一分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F354", "開關課堂二百九十一分位距比（大圖依 x 分低半與高半，各算二百九十一分位距散布（組內殘差排好後 P99.656 減 P0.344，只看中間二百九十一分之二百八十九），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「二百九十一分位距」）"],
      ["Shift+Ctrl+Alt+F354", "清除二百九十一分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "duononagintaducentvdc-toggle") {
      /* homepage-round562：面板已關閉，開關課堂二百九十二分位距比 */
      if (window.__homepage562Qduononagintaducentvdc) {
        window.__homepage562Qduononagintaducentvdc(false);
      }
    } else if (action === "duononagintaducentvdc-clear") {
      /* homepage-round562：面板已關閉，清除二百九十二分位距比練習成績 */
      if (window.__homepage562Qduononagintaducentvdc) {
        window.__homepage562Qduononagintaducentvdc(true);
      }
      /* homepage-round562：二百九十二分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F355", "開關課堂二百九十二分位距比（大圖依 x 分低半與高半，各算二百九十二分位距散布（組內殘差排好後 P99.658 減 P0.342，只看中間二百九十二分之二百九十），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「二百九十二分位距」）"],
      ["Shift+Ctrl+Alt+F355", "清除二百九十二分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "trenonagintaducentvdc-toggle") {
      /* homepage-round563：面板已關閉，開關課堂二百九十三分位距比 */
      if (window.__homepage563Qtrenonagintaducentvdc) {
        window.__homepage563Qtrenonagintaducentvdc(false);
      }
    } else if (action === "trenonagintaducentvdc-clear") {
      /* homepage-round563：面板已關閉，清除二百九十三分位距比練習成績 */
      if (window.__homepage563Qtrenonagintaducentvdc) {
        window.__homepage563Qtrenonagintaducentvdc(true);
      }
      /* homepage-round563：二百九十三分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F356", "開關課堂二百九十三分位距比（大圖依 x 分低半與高半，各算二百九十三分位距散布（組內殘差排好後 P99.659 減 P0.341，只看中間二百九十三分之二百九十一），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「二百九十三分位距」）"],
      ["Shift+Ctrl+Alt+F356", "清除二百九十三分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "quattuornonagintaducentvdc-toggle") {
      /* homepage-round564：面板已關閉，開關課堂二百九十四分位距比 */
      if (window.__homepage564Qquattuornonagintaducentvdc) {
        window.__homepage564Qquattuornonagintaducentvdc(false);
      }
    } else if (action === "quattuornonagintaducentvdc-clear") {
      /* homepage-round564：面板已關閉，清除二百九十四分位距比練習成績 */
      if (window.__homepage564Qquattuornonagintaducentvdc) {
        window.__homepage564Qquattuornonagintaducentvdc(true);
      }
      /* homepage-round564：二百九十四分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F357", "開關課堂二百九十四分位距比（大圖依 x 分低半與高半，各算二百九十四分位距散布（組內殘差排好後 P99.660 減 P0.340，只看中間二百九十四分之二百九十二），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「二百九十四分位距」）"],
      ["Shift+Ctrl+Alt+F357", "清除二百九十四分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "quinquenonagintaducentvdc-toggle") {
      /* homepage-round565：面板已關閉，開關課堂二百九十五分位距比 */
      if (window.__homepage565Qquinquenonagintaducentvdc) {
        window.__homepage565Qquinquenonagintaducentvdc(false);
      }
    } else if (action === "quinquenonagintaducentvdc-clear") {
      /* homepage-round565：面板已關閉，清除二百九十五分位距比練習成績 */
      if (window.__homepage565Qquinquenonagintaducentvdc) {
        window.__homepage565Qquinquenonagintaducentvdc(true);
      }
      /* homepage-round565：二百九十五分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F358", "開關課堂二百九十五分位距比（大圖依 x 分低半與高半，各算二百九十五分位距散布（組內殘差排好後 P99.661 減 P0.339，只看中間二百九十五分之二百九十三），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「二百九十五分位距」）"],
      ["Shift+Ctrl+Alt+F358", "清除二百九十五分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "sexnonagintaducentvdc-toggle") {
      /* homepage-round566：面板已關閉，開關課堂二百九十六分位距比 */
      if (window.__homepage566Qsexnonagintaducentvdc) {
        window.__homepage566Qsexnonagintaducentvdc(false);
      }
    } else if (action === "sexnonagintaducentvdc-clear") {
      /* homepage-round566：面板已關閉，清除二百九十六分位距比練習成績 */
      if (window.__homepage566Qsexnonagintaducentvdc) {
        window.__homepage566Qsexnonagintaducentvdc(true);
      }
      /* homepage-round566：二百九十六分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F359", "開關課堂二百九十六分位距比（大圖依 x 分低半與高半，各算二百九十六分位距散布（組內殘差排好後 P99.662 減 P0.338，只看中間二百九十六分之二百九十四），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「二百九十六分位距」）"],
      ["Shift+Ctrl+Alt+F359", "清除二百九十六分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "septemnonagintaducentvdc-toggle") {
      /* homepage-round567：面板已關閉，開關課堂二百九十七分位距比 */
      if (window.__homepage567Qseptemnonagintaducentvdc) {
        window.__homepage567Qseptemnonagintaducentvdc(false);
      }
    } else if (action === "septemnonagintaducentvdc-clear") {
      /* homepage-round567：面板已關閉，清除二百九十七分位距比練習成績 */
      if (window.__homepage567Qseptemnonagintaducentvdc) {
        window.__homepage567Qseptemnonagintaducentvdc(true);
      }
      /* homepage-round567：二百九十七分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F360", "開關課堂二百九十七分位距比（大圖依 x 分低半與高半，各算二百九十七分位距散布（組內殘差排好後 P99.663 減 P0.337，只看中間二百九十七分之二百九十五），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「二百九十七分位距」）"],
      ["Shift+Ctrl+Alt+F360", "清除二百九十七分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "octononagintaducentvdc-toggle") {
      /* homepage-round568：面板已關閉，開關課堂二百九十八分位距比 */
      if (window.__homepage568Qoctononagintaducentvdc) {
        window.__homepage568Qoctononagintaducentvdc(false);
      }
    } else if (action === "octononagintaducentvdc-clear") {
      /* homepage-round568：面板已關閉，清除二百九十八分位距比練習成績 */
      if (window.__homepage568Qoctononagintaducentvdc) {
        window.__homepage568Qoctononagintaducentvdc(true);
      }
      /* homepage-round568：二百九十八分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F361", "開關課堂二百九十八分位距比（大圖依 x 分低半與高半，各算二百九十八分位距散布（組內殘差排好後 P99.664 減 P0.336，只看中間二百九十八分之二百九十六），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「二百九十八分位距」）"],
      ["Shift+Ctrl+Alt+F361", "清除二百九十八分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "novemnonagintaducentvdc-toggle") {
      /* homepage-round569：面板已關閉，開關課堂二百九十九分位距比 */
      if (window.__homepage569Qnovemnonagintaducentvdc) {
        window.__homepage569Qnovemnonagintaducentvdc(false);
      }
    } else if (action === "novemnonagintaducentvdc-clear") {
      /* homepage-round569：面板已關閉，清除二百九十九分位距比練習成績 */
      if (window.__homepage569Qnovemnonagintaducentvdc) {
        window.__homepage569Qnovemnonagintaducentvdc(true);
      }
      /* homepage-round569：二百九十九分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F362", "開關課堂二百九十九分位距比（大圖依 x 分低半與高半，各算二百九十九分位距散布（組內殘差排好後 P99.666 減 P0.334，只看中間二百九十九分之二百九十七），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「二百九十九分位距」）"],
      ["Shift+Ctrl+Alt+F362", "清除二百九十九分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "tercentvdc-toggle") {
      /* homepage-round570：面板已關閉，開關課堂三百分位距比 */
      if (window.__homepage570Qtercentvdc) {
        window.__homepage570Qtercentvdc(false);
      }
    } else if (action === "tercentvdc-clear") {
      /* homepage-round570：面板已關閉，清除三百分位距比練習成績 */
      if (window.__homepage570Qtercentvdc) {
        window.__homepage570Qtercentvdc(true);
      }
      /* homepage-round570：三百分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F363", "開關課堂三百分位距比（大圖依 x 分低半與高半，各算三百分位距散布（組內殘差排好後 P99.667 減 P0.333，只看中間三百分之二百九十八），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「三百分位距」）"],
      ["Shift+Ctrl+Alt+F363", "清除三百分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "untrecentvdc-toggle") {
      /* homepage-round571：面板已關閉，開關課堂三百零一分位距比 */
      if (window.__homepage571Quntrecentvdc) {
        window.__homepage571Quntrecentvdc(false);
      }
    } else if (action === "untrecentvdc-clear") {
      /* homepage-round571：面板已關閉，清除三百零一分位距比練習成績 */
      if (window.__homepage571Quntrecentvdc) {
        window.__homepage571Quntrecentvdc(true);
      }
      /* homepage-round571：三百零一分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F364", "開關課堂三百零一分位距比（大圖依 x 分低半與高半，各算三百零一分位距散布（組內殘差排好後 P99.668 減 P0.332，只看中間三百零一分之二百九十九），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「三百零一分位距」）"],
      ["Shift+Ctrl+Alt+F364", "清除三百零一分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "duotrecentvdc-toggle") {
      /* homepage-round572：面板已關閉，開關課堂三百零二分位距比 */
      if (window.__homepage572Qduotrecentvdc) {
        window.__homepage572Qduotrecentvdc(false);
      }
    } else if (action === "duotrecentvdc-clear") {
      /* homepage-round572：面板已關閉，清除三百零二分位距比練習成績 */
      if (window.__homepage572Qduotrecentvdc) {
        window.__homepage572Qduotrecentvdc(true);
      }
      /* homepage-round572：三百零二分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F365", "開關課堂三百零二分位距比（大圖依 x 分低半與高半，各算三百零二分位距散布（組內殘差排好後 P99.669 減 P0.331，只看中間三百零二分之三百），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「三百零二分位距」）"],
      ["Shift+Ctrl+Alt+F365", "清除三百零二分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "tretrecentvdc-toggle") {
      /* homepage-round573：面板已關閉，開關課堂三百零三分位距比 */
      if (window.__homepage573Qtretrecentvdc) {
        window.__homepage573Qtretrecentvdc(false);
      }
    } else if (action === "tretrecentvdc-clear") {
      /* homepage-round573：面板已關閉，清除三百零三分位距比練習成績 */
      if (window.__homepage573Qtretrecentvdc) {
        window.__homepage573Qtretrecentvdc(true);
      }
      /* homepage-round573：三百零三分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F366", "開關課堂三百零三分位距比（大圖依 x 分低半與高半，各算三百零三分位距散布（組內殘差排好後 P99.670 減 P0.330，只看中間三百零三分之三百零一），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「三百零三分位距」）"],
      ["Shift+Ctrl+Alt+F366", "清除三百零三分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "quattuortrecentvdc-toggle") {
      /* homepage-round574：面板已關閉，開關課堂三百零四分位距比 */
      if (window.__homepage574Qquattuortrecentvdc) {
        window.__homepage574Qquattuortrecentvdc(false);
      }
    } else if (action === "quattuortrecentvdc-clear") {
      /* homepage-round574：面板已關閉，清除三百零四分位距比練習成績 */
      if (window.__homepage574Qquattuortrecentvdc) {
        window.__homepage574Qquattuortrecentvdc(true);
      }
      /* homepage-round574：三百零四分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F367", "開關課堂三百零四分位距比（大圖依 x 分低半與高半，各算三百零四分位距散布（組內殘差排好後 P99.671 減 P0.329，只看中間三百零四分之三百零二），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「三百零四分位距」）"],
      ["Shift+Ctrl+Alt+F367", "清除三百零四分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "quinquetrecentvdc-toggle") {
      /* homepage-round575：面板已關閉，開關課堂三百零五分位距比 */
      if (window.__homepage575Qquinquetrecentvdc) {
        window.__homepage575Qquinquetrecentvdc(false);
      }
    } else if (action === "quinquetrecentvdc-clear") {
      /* homepage-round575：面板已關閉，清除三百零五分位距比練習成績 */
      if (window.__homepage575Qquinquetrecentvdc) {
        window.__homepage575Qquinquetrecentvdc(true);
      }
      /* homepage-round575：三百零五分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F368", "開關課堂三百零五分位距比（大圖依 x 分低半與高半，各算三百零五分位距散布（組內殘差排好後 P99.672 減 P0.328，只看中間三百零五分之三百零三），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「三百零五分位距」）"],
      ["Shift+Ctrl+Alt+F368", "清除三百零五分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "sextrecentvdc-toggle") {
      /* homepage-round576：面板已關閉，開關課堂三百零六分位距比 */
      if (window.__homepage576Qsextrecentvdc) {
        window.__homepage576Qsextrecentvdc(false);
      }
    } else if (action === "sextrecentvdc-clear") {
      /* homepage-round576：面板已關閉，清除三百零六分位距比練習成績 */
      if (window.__homepage576Qsextrecentvdc) {
        window.__homepage576Qsextrecentvdc(true);
      }
      /* homepage-round576：三百零六分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F369", "開關課堂三百零六分位距比（大圖依 x 分低半與高半，各算三百零六分位距散布（組內殘差排好後 P99.673 減 P0.327，只看中間三百零六分之三百零四），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「三百零六分位距」）"],
      ["Shift+Ctrl+Alt+F369", "清除三百零六分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "septrecentvdc-toggle") {
      /* homepage-round577：面板已關閉，開關課堂三百零七分位距比 */
      if (window.__homepage577Qseptrecentvdc) {
        window.__homepage577Qseptrecentvdc(false);
      }
    } else if (action === "septrecentvdc-clear") {
      /* homepage-round577：面板已關閉，清除三百零七分位距比練習成績 */
      if (window.__homepage577Qseptrecentvdc) {
        window.__homepage577Qseptrecentvdc(true);
      }
      /* homepage-round577：三百零七分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F370", "開關課堂三百零七分位距比（大圖依 x 分低半與高半，各算三百零七分位距散布（組內殘差排好後 P99.674 減 P0.326，只看中間三百零七分之三百零五），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「三百零七分位距」）"],
      ["Shift+Ctrl+Alt+F370", "清除三百零七分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "octotrecentvdc-toggle") {
      /* homepage-round578：面板已關閉，開關課堂三百零八分位距比 */
      if (window.__homepage578Qoctotrecentvdc) {
        window.__homepage578Qoctotrecentvdc(false);
      }
    } else if (action === "octotrecentvdc-clear") {
      /* homepage-round578：面板已關閉，清除三百零八分位距比練習成績 */
      if (window.__homepage578Qoctotrecentvdc) {
        window.__homepage578Qoctotrecentvdc(true);
      }
      /* homepage-round578：三百零八分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F371", "開關課堂三百零八分位距比（大圖依 x 分低半與高半，各算三百零八分位距散布（組內殘差排好後 P99.675 減 P0.325，只看中間三百零八分之三百零六），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「三百零八分位距」）"],
      ["Shift+Ctrl+Alt+F371", "清除三百零八分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "novemtrecentvdc-toggle") {
      /* homepage-round579：面板已關閉，開關課堂三百零九分位距比 */
      if (window.__homepage579Qnovemtrecentvdc) {
        window.__homepage579Qnovemtrecentvdc(false);
      }
    } else if (action === "novemtrecentvdc-clear") {
      /* homepage-round579：面板已關閉，清除三百零九分位距比練習成績 */
      if (window.__homepage579Qnovemtrecentvdc) {
        window.__homepage579Qnovemtrecentvdc(true);
      }
      /* homepage-round579：三百零九分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F372", "開關課堂三百零九分位距比（大圖依 x 分低半與高半，各算三百零九分位距散布（組內殘差排好後 P99.676 減 P0.324，只看中間三百零九分之三百零七），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「三百零九分位距」）"],
      ["Shift+Ctrl+Alt+F372", "清除三百零九分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "decemtrecentvdc-toggle") {
      /* homepage-round580：面板已關閉，開關課堂三百一十分位距比 */
      if (window.__homepage580Qdecemtrecentvdc) {
        window.__homepage580Qdecemtrecentvdc(false);
      }
    } else if (action === "decemtrecentvdc-clear") {
      /* homepage-round580：面板已關閉，清除三百一十分位距比練習成績 */
      if (window.__homepage580Qdecemtrecentvdc) {
        window.__homepage580Qdecemtrecentvdc(true);
      }
      /* homepage-round580：三百一十分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F373", "開關課堂三百一十分位距比（大圖依 x 分低半與高半，各算三百一十分位距散布（組內殘差排好後 P99.677 減 P0.323，只看中間三百一十分之三百零八），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「三百一十分位距」）"],
      ["Shift+Ctrl+Alt+F373", "清除三百一十分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "undecimtrecentvdc-toggle") {
      /* homepage-round581：面板已關閉，開關課堂三百一十一分位距比 */
      if (window.__homepage581Qundecimtrecentvdc) {
        window.__homepage581Qundecimtrecentvdc(false);
      }
    } else if (action === "undecimtrecentvdc-clear") {
      /* homepage-round581：面板已關閉，清除三百一十一分位距比練習成績 */
      if (window.__homepage581Qundecimtrecentvdc) {
        window.__homepage581Qundecimtrecentvdc(true);
      }
      /* homepage-round581：三百一十一分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F374", "開關課堂三百一十一分位距比（大圖依 x 分低半與高半，各算三百一十一分位距散布（組內殘差排好後 P99.678 減 P0.322，只看中間三百一十一分之三百零九），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「三百一十一分位距」）"],
      ["Shift+Ctrl+Alt+F374", "清除三百一十一分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "duodecimtrecentvdc-toggle") {
      /* homepage-round582：面板已關閉，開關課堂三百一十二分位距比 */
      if (window.__homepage582Qduodecimtrecentvdc) {
        window.__homepage582Qduodecimtrecentvdc(false);
      }
    } else if (action === "duodecimtrecentvdc-clear") {
      /* homepage-round582：面板已關閉，清除三百一十二分位距比練習成績 */
      if (window.__homepage582Qduodecimtrecentvdc) {
        window.__homepage582Qduodecimtrecentvdc(true);
      }
      /* homepage-round582：三百一十二分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F375", "開關課堂三百一十二分位距比（大圖依 x 分低半與高半，各算三百一十二分位距散布（組內殘差排好後 P99.679 減 P0.321，只看中間三百一十二分之三百一十），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「三百一十二分位距」）"],
      ["Shift+Ctrl+Alt+F375", "清除三百一十二分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "tredecimtrecentvdc-toggle") {
      /* homepage-round583：面板已關閉，開關課堂三百一十三分位距比 */
      if (window.__homepage583Qtredecimtrecentvdc) {
        window.__homepage583Qtredecimtrecentvdc(false);
      }
    } else if (action === "tredecimtrecentvdc-clear") {
      /* homepage-round583：面板已關閉，清除三百一十三分位距比練習成績 */
      if (window.__homepage583Qtredecimtrecentvdc) {
        window.__homepage583Qtredecimtrecentvdc(true);
      }
      /* homepage-round583：三百一十三分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F376", "開關課堂三百一十三分位距比（大圖依 x 分低半與高半，各算三百一十三分位距散布（組內殘差排好後 P99.681 減 P0.319，只看中間三百一十三分之三百一十一），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「三百一十三分位距」）"],
      ["Shift+Ctrl+Alt+F376", "清除三百一十三分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "quattuordecimtrecentvdc-toggle") {
      /* homepage-round584：面板已關閉，開關課堂三百一十四分位距比 */
      if (window.__homepage584Qquattuordecimtrecentvdc) {
        window.__homepage584Qquattuordecimtrecentvdc(false);
      }
    } else if (action === "quattuordecimtrecentvdc-clear") {
      /* homepage-round584：面板已關閉，清除三百一十四分位距比練習成績 */
      if (window.__homepage584Qquattuordecimtrecentvdc) {
        window.__homepage584Qquattuordecimtrecentvdc(true);
      }
      /* homepage-round584：三百一十四分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F377", "開關課堂三百一十四分位距比（大圖依 x 分低半與高半，各算三百一十四分位距散布（組內殘差排好後 P99.682 減 P0.318，只看中間三百一十四分之三百一十二），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「三百一十四分位距」）"],
      ["Shift+Ctrl+Alt+F377", "清除三百一十四分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "quindecimtrecentvdc-toggle") {
      /* homepage-round585：面板已關閉，開關課堂三百一十五分位距比 */
      if (window.__homepage585Qquindecimtrecentvdc) {
        window.__homepage585Qquindecimtrecentvdc(false);
      }
    } else if (action === "quindecimtrecentvdc-clear") {
      /* homepage-round585：面板已關閉，清除三百一十五分位距比練習成績 */
      if (window.__homepage585Qquindecimtrecentvdc) {
        window.__homepage585Qquindecimtrecentvdc(true);
      }
      /* homepage-round585：三百一十五分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F378", "開關課堂三百一十五分位距比（大圖依 x 分低半與高半，各算三百一十五分位距散布（組內殘差排好後 P99.683 減 P0.317，只看中間三百一十五分之三百一十三），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「三百一十五分位距」）"],
      ["Shift+Ctrl+Alt+F378", "清除三百一十五分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "sedecimtrecentvdc-toggle") {
      /* homepage-round586：面板已關閉，開關課堂三百一十六分位距比 */
      if (window.__homepage586Qsedecimtrecentvdc) {
        window.__homepage586Qsedecimtrecentvdc(false);
      }
    } else if (action === "sedecimtrecentvdc-clear") {
      /* homepage-round586：面板已關閉，清除三百一十六分位距比練習成績 */
      if (window.__homepage586Qsedecimtrecentvdc) {
        window.__homepage586Qsedecimtrecentvdc(true);
      }
      /* homepage-round586：三百一十六分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F379", "開關課堂三百一十六分位距比（大圖依 x 分低半與高半，各算三百一十六分位距散布（組內殘差排好後 P99.684 減 P0.316，只看中間三百一十六分之三百一十四），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「三百一十六分位距」）"],
      ["Shift+Ctrl+Alt+F379", "清除三百一十六分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "septendecimtrecentvdc-toggle") {
      /* homepage-round587：面板已關閉，開關課堂三百一十七分位距比 */
      if (window.__homepage587Qseptendecimtrecentvdc) {
        window.__homepage587Qseptendecimtrecentvdc(false);
      }
    } else if (action === "septendecimtrecentvdc-clear") {
      /* homepage-round587：面板已關閉，清除三百一十七分位距比練習成績 */
      if (window.__homepage587Qseptendecimtrecentvdc) {
        window.__homepage587Qseptendecimtrecentvdc(true);
      }
      /* homepage-round587：三百一十七分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F380", "開關課堂三百一十七分位距比（大圖依 x 分低半與高半，各算三百一十七分位距散布（組內殘差排好後 P99.685 減 P0.315，只看中間三百一十七分之三百一十五），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「三百一十七分位距」）"],
      ["Shift+Ctrl+Alt+F380", "清除三百一十七分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "octodecimtrecentvdc-toggle") {
      /* homepage-round588：面板已關閉，開關課堂三百一十八分位距比 */
      if (window.__homepage588Qoctodecimtrecentvdc) {
        window.__homepage588Qoctodecimtrecentvdc(false);
      }
    } else if (action === "octodecimtrecentvdc-clear") {
      /* homepage-round588：面板已關閉，清除三百一十八分位距比練習成績 */
      if (window.__homepage588Qoctodecimtrecentvdc) {
        window.__homepage588Qoctodecimtrecentvdc(true);
      }
      /* homepage-round588：三百一十八分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F381", "開關課堂三百一十八分位距比（大圖依 x 分低半與高半，各算三百一十八分位距散布（組內殘差排好後 P99.686 減 P0.314，只看中間三百一十八分之三百一十六），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「三百一十八分位距」）"],
      ["Shift+Ctrl+Alt+F381", "清除三百一十八分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "novemdecimtrecentvdc-toggle") {
      /* homepage-round589：面板已關閉，開關課堂三百一十九分位距比 */
      if (window.__homepage589Qnovemdecimtrecentvdc) {
        window.__homepage589Qnovemdecimtrecentvdc(false);
      }
    } else if (action === "novemdecimtrecentvdc-clear") {
      /* homepage-round589：面板已關閉，清除三百一十九分位距比練習成績 */
      if (window.__homepage589Qnovemdecimtrecentvdc) {
        window.__homepage589Qnovemdecimtrecentvdc(true);
      }
      /* homepage-round589：三百一十九分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F382", "開關課堂三百一十九分位距比（大圖依 x 分低半與高半，各算三百一十九分位距散布（組內殘差排好後 P99.687 減 P0.313，只看中間三百一十九分之三百一十七），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「三百一十九分位距」）"],
      ["Shift+Ctrl+Alt+F382", "清除三百一十九分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "vigintitrecentvdc-toggle") {
      /* homepage-round590：面板已關閉，開關課堂三百二十分位距比 */
      if (window.__homepage590Qvigintitrecentvdc) {
        window.__homepage590Qvigintitrecentvdc(false);
      }
    } else if (action === "vigintitrecentvdc-clear") {
      /* homepage-round590：面板已關閉，清除三百二十分位距比練習成績 */
      if (window.__homepage590Qvigintitrecentvdc) {
        window.__homepage590Qvigintitrecentvdc(true);
      }
      /* homepage-round590：三百二十分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F383", "開關課堂三百二十分位距比（大圖依 x 分低半與高半，各算三百二十分位距散布（組內殘差排好後 P99.688 減 P0.313，只看中間三百二十分之三百一十八），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「三百二十分位距」）"],
      ["Shift+Ctrl+Alt+F383", "清除三百二十分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "unvigintitrecentvdc-toggle") {
      /* homepage-round591：面板已關閉，開關課堂三百二十一分位距比 */
      if (window.__homepage591Qunvigintitrecentvdc) {
        window.__homepage591Qunvigintitrecentvdc(false);
      }
    } else if (action === "unvigintitrecentvdc-clear") {
      /* homepage-round591：面板已關閉，清除三百二十一分位距比練習成績 */
      if (window.__homepage591Qunvigintitrecentvdc) {
        window.__homepage591Qunvigintitrecentvdc(true);
      }
      /* homepage-round591：三百二十一分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F384", "開關課堂三百二十一分位距比（大圖依 x 分低半與高半，各算三百二十一分位距散布（組內殘差排好後 P99.688 減 P0.312，只看中間三百二十一分之三百一十九），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「三百二十一分位距」）"],
      ["Shift+Ctrl+Alt+F384", "清除三百二十一分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "duovigintitrecentvdc-toggle") {
      /* homepage-round592：面板已關閉，開關課堂三百二十二分位距比 */
      if (window.__homepage592Qduovigintitrecentvdc) {
        window.__homepage592Qduovigintitrecentvdc(false);
      }
    } else if (action === "duovigintitrecentvdc-clear") {
      /* homepage-round592：面板已關閉，清除三百二十二分位距比練習成績 */
      if (window.__homepage592Qduovigintitrecentvdc) {
        window.__homepage592Qduovigintitrecentvdc(true);
      }
      /* homepage-round592：三百二十二分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F385", "開關課堂三百二十二分位距比（大圖依 x 分低半與高半，各算三百二十二分位距散布（組內殘差排好後 P99.689 減 P0.311，只看中間三百二十二分之三百二十），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「三百二十二分位距」）"],
      ["Shift+Ctrl+Alt+F385", "清除三百二十二分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "trevigintitrecentvdc-toggle") {
      /* homepage-round593：面板已關閉，開關課堂三百二十三分位距比 */
      if (window.__homepage593Qtrevigintitrecentvdc) {
        window.__homepage593Qtrevigintitrecentvdc(false);
      }
    } else if (action === "trevigintitrecentvdc-clear") {
      /* homepage-round593：面板已關閉，清除三百二十三分位距比練習成績 */
      if (window.__homepage593Qtrevigintitrecentvdc) {
        window.__homepage593Qtrevigintitrecentvdc(true);
      }
      /* homepage-round593：三百二十三分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F386", "開關課堂三百二十三分位距比（大圖依 x 分低半與高半，各算三百二十三分位距散布（組內殘差排好後 P99.690 減 P0.310，只看中間三百二十三分之三百二十一），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「三百二十三分位距」）"],
      ["Shift+Ctrl+Alt+F386", "清除三百二十三分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "quattuorvigintitrecentvdc-toggle") {
      /* homepage-round594：面板已關閉，開關課堂三百二十四分位距比 */
      if (window.__homepage594Qquattuorvigintitrecentvdc) {
        window.__homepage594Qquattuorvigintitrecentvdc(false);
      }
    } else if (action === "quattuorvigintitrecentvdc-clear") {
      /* homepage-round594：面板已關閉，清除三百二十四分位距比練習成績 */
      if (window.__homepage594Qquattuorvigintitrecentvdc) {
        window.__homepage594Qquattuorvigintitrecentvdc(true);
      }
      /* homepage-round594：三百二十四分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F387", "開關課堂三百二十四分位距比（大圖依 x 分低半與高半，各算三百二十四分位距散布（組內殘差排好後 P99.691 減 P0.309，只看中間三百二十四分之三百二十二），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「三百二十四分位距」）"],
      ["Shift+Ctrl+Alt+F387", "清除三百二十四分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "quinquevigintitrecentvdc-toggle") {
      /* homepage-round595：面板已關閉，開關課堂三百二十五分位距比 */
      if (window.__homepage595Qquinquevigintitrecentvdc) {
        window.__homepage595Qquinquevigintitrecentvdc(false);
      }
    } else if (action === "quinquevigintitrecentvdc-clear") {
      /* homepage-round595：面板已關閉，清除三百二十五分位距比練習成績 */
      if (window.__homepage595Qquinquevigintitrecentvdc) {
        window.__homepage595Qquinquevigintitrecentvdc(true);
      }
      /* homepage-round595：三百二十五分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F388", "開關課堂三百二十五分位距比（大圖依 x 分低半與高半，各算三百二十五分位距散布（組內殘差排好後 P99.692 減 P0.308，只看中間三百二十五分之三百二十三），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「三百二十五分位距」）"],
      ["Shift+Ctrl+Alt+F388", "清除三百二十五分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "sexvigintitrecentvdc-toggle") {
      /* homepage-round596：面板已關閉，開關課堂三百二十六分位距比 */
      if (window.__homepage596Qsexvigintitrecentvdc) {
        window.__homepage596Qsexvigintitrecentvdc(false);
      }
    } else if (action === "sexvigintitrecentvdc-clear") {
      /* homepage-round596：面板已關閉，清除三百二十六分位距比練習成績 */
      if (window.__homepage596Qsexvigintitrecentvdc) {
        window.__homepage596Qsexvigintitrecentvdc(true);
      }
      /* homepage-round596：三百二十六分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F389", "開關課堂三百二十六分位距比（大圖依 x 分低半與高半，各算三百二十六分位距散布（組內殘差排好後 P99.693 減 P0.307，只看中間三百二十六分之三百二十四），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「三百二十六分位距」）"],
      ["Shift+Ctrl+Alt+F389", "清除三百二十六分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "septemvigintitrecentvdc-toggle") {
      /* homepage-round597：面板已關閉，開關課堂三百二十七分位距比 */
      if (window.__homepage597Qseptemvigintitrecentvdc) {
        window.__homepage597Qseptemvigintitrecentvdc(false);
      }
    } else if (action === "septemvigintitrecentvdc-clear") {
      /* homepage-round597：面板已關閉，清除三百二十七分位距比練習成績 */
      if (window.__homepage597Qseptemvigintitrecentvdc) {
        window.__homepage597Qseptemvigintitrecentvdc(true);
      }
      /* homepage-round597：三百二十七分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F390", "開關課堂三百二十七分位距比（大圖依 x 分低半與高半，各算三百二十七分位距散布（組內殘差排好後 P99.694 減 P0.306，只看中間三百二十七分之三百二十五），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「三百二十七分位距」）"],
      ["Shift+Ctrl+Alt+F390", "清除三百二十七分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "octovigintitrecentvdc-toggle") {
      /* homepage-round598：面板已關閉，開關課堂三百二十八分位距比 */
      if (window.__homepage598Qoctovigintitrecentvdc) {
        window.__homepage598Qoctovigintitrecentvdc(false);
      }
    } else if (action === "octovigintitrecentvdc-clear") {
      /* homepage-round598：面板已關閉，清除三百二十八分位距比練習成績 */
      if (window.__homepage598Qoctovigintitrecentvdc) {
        window.__homepage598Qoctovigintitrecentvdc(true);
      }
      /* homepage-round598：三百二十八分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F391", "開關課堂三百二十八分位距比（大圖依 x 分低半與高半，各算三百二十八分位距散布（組內殘差排好後 P99.695 減 P0.305，只看中間三百二十八分之三百二十六），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「三百二十八分位距」）"],
      ["Shift+Ctrl+Alt+F391", "清除三百二十八分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "novemvigintitrecentvdc-toggle") {
      /* homepage-round599：面板已關閉，開關課堂三百二十九分位距比 */
      if (window.__homepage599Qnovemvigintitrecentvdc) {
        window.__homepage599Qnovemvigintitrecentvdc(false);
      }
    } else if (action === "novemvigintitrecentvdc-clear") {
      /* homepage-round599：面板已關閉，清除三百二十九分位距比練習成績 */
      if (window.__homepage599Qnovemvigintitrecentvdc) {
        window.__homepage599Qnovemvigintitrecentvdc(true);
      }
      /* homepage-round599：三百二十九分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F392", "開關課堂三百二十九分位距比（大圖依 x 分低半與高半，各算三百二十九分位距散布（組內殘差排好後 P99.696 減 P0.304，只看中間三百二十九分之三百二十七），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「三百二十九分位距」）"],
      ["Shift+Ctrl+Alt+F392", "清除三百二十九分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "unsexagintatrecentvdc-toggle") {
      /* homepage-round631：面板已關閉，開關課堂三百六十一分位距比 */
      if (window.__homepage631Qunsexagintatrecentvdc) {
        window.__homepage631Qunsexagintatrecentvdc(false);
      }
    } else if (action === "unsexagintatrecentvdc-clear") {
      /* homepage-round631：面板已關閉，清除三百六十一分位距比練習成績 */
      if (window.__homepage631Qunsexagintatrecentvdc) {
        window.__homepage631Qunsexagintatrecentvdc(true);
      }
      /* homepage-round631：三百六十一分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F424", "開關課堂三百六十一分位距比（大圖依 x 分低半與高半，各算三百六十一分位距散布（組內殘差排好後 P99.723 減 P0.277，只看中間三百六十一一分之三百五十九），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「三百六十一分位距」）"],
      ["Shift+Ctrl+Alt+F424", "清除三百六十一分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "duosexagintatrecentvdc-toggle") {
      /* homepage-round632：面板已關閉，開關課堂三百六十二分位距比 */
      if (window.__homepage632Qduosexagintatrecentvdc) {
        window.__homepage632Qduosexagintatrecentvdc(false);
      }
    } else if (action === "duosexagintatrecentvdc-clear") {
      /* homepage-round632：面板已關閉，清除三百六十二分位距比練習成績 */
      if (window.__homepage632Qduosexagintatrecentvdc) {
        window.__homepage632Qduosexagintatrecentvdc(true);
      }
      /* homepage-round632：三百六十二分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F425", "開關課堂三百六十二分位距比（大圖依 x 分低半與高半，各算三百六十二分位距散布（組內殘差排好後 P99.724 減 P0.276，只看中間三百六十二分之三百六十），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「三百六十二分位距」）"],
      ["Shift+Ctrl+Alt+F425", "清除三百六十二分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "tresexagintatrecentvdc-toggle") {
      /* homepage-round633：面板已關閉，開關課堂三百六十三分位距比 */
      if (window.__homepage633Qtresexagintatrecentvdc) {
        window.__homepage633Qtresexagintatrecentvdc(false);
      }
    } else if (action === "tresexagintatrecentvdc-clear") {
      /* homepage-round633：面板已關閉，清除三百六十三分位距比練習成績 */
      if (window.__homepage633Qtresexagintatrecentvdc) {
        window.__homepage633Qtresexagintatrecentvdc(true);
      }
      /* homepage-round633：三百六十三分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F426", "開關課堂三百六十三分位距比（大圖依 x 分低半與高半，各算三百六十三分位距散布（組內殘差排好後 P99.725 減 P0.275，只看中間三百六十三分之三百六十一），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「三百六十三分位距」）"],
      ["Shift+Ctrl+Alt+F426", "清除三百六十三分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "quattuorsexagintatrecentvdc-toggle") {
      /* homepage-round634：面板已關閉，開關課堂三百六十四分位距比 */
      if (window.__homepage634Qquattuorsexagintatrecentvdc) {
        window.__homepage634Qquattuorsexagintatrecentvdc(false);
      }
    } else if (action === "quattuorsexagintatrecentvdc-clear") {
      /* homepage-round634：面板已關閉，清除三百六十四分位距比練習成績 */
      if (window.__homepage634Qquattuorsexagintatrecentvdc) {
        window.__homepage634Qquattuorsexagintatrecentvdc(true);
      }
      /* homepage-round634：三百六十四分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F427", "開關課堂三百六十四分位距比（大圖依 x 分低半與高半，各算三百六十四分位距散布（組內殘差排好後 P99.725 減 P0.275，只看中間三百六十四分之三百六十二），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「三百六十四分位距」）"],
      ["Shift+Ctrl+Alt+F427", "清除三百六十四分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "quinquesexagintatrecentvdc-toggle") {
      /* homepage-round635：面板已關閉，開關課堂三百六十五分位距比 */
      if (window.__homepage635Qquinquesexagintatrecentvdc) {
        window.__homepage635Qquinquesexagintatrecentvdc(false);
      }
    } else if (action === "quinquesexagintatrecentvdc-clear") {
      /* homepage-round635：面板已關閉，清除三百六十五分位距比練習成績 */
      if (window.__homepage635Qquinquesexagintatrecentvdc) {
        window.__homepage635Qquinquesexagintatrecentvdc(true);
      }
      /* homepage-round635：三百六十五分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F428", "開關課堂三百六十五分位距比（大圖依 x 分低半與高半，各算三百六十五分位距散布（組內殘差排好後 P99.726 減 P0.274，只看中間三百六十五分之三百六十三），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「三百六十五分位距」）"],
      ["Shift+Ctrl+Alt+F428", "清除三百六十五分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "sexagintatrecentvdc-toggle") {
    } else if (action === "sexsexagintatrecentvdc-toggle") {
      /* homepage-round636：面板已關閉，開關課堂三百六十六分位距比 */
      if (window.__homepage636Qsexsexagintatrecentvdc) {
        window.__homepage636Qsexsexagintatrecentvdc(false);
      }
    } else if (action === "sexsexagintatrecentvdc-clear") {
      /* homepage-round636：面板已關閉，清除三百六十六分位距比練習成績 */
      if (window.__homepage636Qsexsexagintatrecentvdc) {
        window.__homepage636Qsexsexagintatrecentvdc(true);
      }
      /* homepage-round636：三百六十六分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F429", "開關課堂三百六十六分位距比（大圖依 x 分低半與高半，各算三百六十六分位距散布（組內殘差排好後 P99.727 減 P0.273，只看中間三百六十六分之三百六十四），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「三百六十六分位距」）"],
      ["Shift+Ctrl+Alt+F429", "清除三百六十六分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "septemsexagintatrecentvdc-toggle") {
      /* homepage-round637：面板已關閉，開關課堂三百六十七分位距比 */
      if (window.__homepage637Qseptemsexagintatrecentvdc) {
        window.__homepage637Qseptemsexagintatrecentvdc(false);
      }
    } else if (action === "septemsexagintatrecentvdc-clear") {
      /* homepage-round637：面板已關閉，清除三百六十七分位距比練習成績 */
      if (window.__homepage637Qseptemsexagintatrecentvdc) {
        window.__homepage637Qseptemsexagintatrecentvdc(true);
      }
      /* homepage-round637：三百六十七分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F430", "開關課堂三百六十七分位距比（大圖依 x 分低半與高半，各算三百六十七分位距散布（組內殘差排好後 P99.728 減 P0.272，只看中間三百六十七分之三百六十五），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「三百六十七分位距」）"],
      ["Shift+Ctrl+Alt+F430", "清除三百六十七分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "octosexagintatrecentvdc-toggle") {
      /* homepage-round638：面板已關閉，開關課堂三百六十八分位距比 */
      if (window.__homepage638Qoctosexagintatrecentvdc) {
        window.__homepage638Qoctosexagintatrecentvdc(false);
      }
    } else if (action === "octosexagintatrecentvdc-clear") {
      /* homepage-round638：面板已關閉，清除三百六十八分位距比練習成績 */
      if (window.__homepage638Qoctosexagintatrecentvdc) {
        window.__homepage638Qoctosexagintatrecentvdc(true);
      }
      /* homepage-round638：三百六十八分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F431", "開關課堂三百六十八分位距比（大圖依 x 分低半與高半，各算三百六十八分位距散布（組內殘差排好後 P99.728 減 P0.272，只看中間三百六十八分之三百六十六），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「三百六十八分位距」）"],
      ["Shift+Ctrl+Alt+F431", "清除三百六十八分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "novemsexagintatrecentvdc-toggle") {
      /* homepage-round639：面板已關閉，開關課堂三百六十九分位距比 */
      if (window.__homepage639Qnovemsexagintatrecentvdc) {
        window.__homepage639Qnovemsexagintatrecentvdc(false);
      }
    } else if (action === "novemsexagintatrecentvdc-clear") {
      /* homepage-round639：面板已關閉，清除三百六十九分位距比練習成績 */
      if (window.__homepage639Qnovemsexagintatrecentvdc) {
        window.__homepage639Qnovemsexagintatrecentvdc(true);
      }
      /* homepage-round639：三百六十九分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F432", "開關課堂三百六十九分位距比（大圖依 x 分低半與高半，各算三百六十九分位距散布（組內殘差排好後 P99.729 減 P0.271，只看中間三百六十九分之三百六十七），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「三百六十九分位距」）"],
      ["Shift+Ctrl+Alt+F432", "清除三百六十九分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "septuagintatrecentvdc-toggle") {
      /* homepage-round640：面板已關閉，開關課堂三百七十分位距比 */
      if (window.__homepage640Qseptuagintatrecentvdc) {
        window.__homepage640Qseptuagintatrecentvdc(false);
      }
    } else if (action === "septuagintatrecentvdc-clear") {
      /* homepage-round640：面板已關閉，清除三百七十分位距比練習成績 */
      if (window.__homepage640Qseptuagintatrecentvdc) {
        window.__homepage640Qseptuagintatrecentvdc(true);
      }
      /* homepage-round640：三百七十分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F433", "開關課堂三百七十分位距比（大圖依 x 分低半與高半，各算三百七十分位距散布（組內殘差排好後 P99.730 減 P0.270，只看中間三百七十分之三百六十八），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「三百七十分位距」）"],
      ["Shift+Ctrl+Alt+F433", "清除三百七十分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "unseptuagintatrecentvdc-toggle") {
      /* homepage-round641：面板已關閉，開關課堂三百七十一分位距比 */
      if (window.__homepage641Qunseptuagintatrecentvdc) {
        window.__homepage641Qunseptuagintatrecentvdc(false);
      }
    } else if (action === "unseptuagintatrecentvdc-clear") {
      /* homepage-round641：面板已關閉，清除三百七十一分位距比練習成績 */
      if (window.__homepage641Qunseptuagintatrecentvdc) {
        window.__homepage641Qunseptuagintatrecentvdc(true);
      }
      /* homepage-round641：三百七十一分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F434", "開關課堂三百七十一分位距比（大圖依 x 分低半與高半，各算三百七十一分位距散布（組內殘差排好後 P99.730 減 P0.270，只看中間三百七十一分之三百六十九），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「三百七十一分位距」）"],
      ["Shift+Ctrl+Alt+F434", "清除三百七十一分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "duoseptuagintatrecentvdc-toggle") {
      /* homepage-round642：面板已關閉，開關課堂三百七十二分位距比 */
      if (window.__homepage642Qduoseptuagintatrecentvdc) {
        window.__homepage642Qduoseptuagintatrecentvdc(false);
      }
    } else if (action === "duoseptuagintatrecentvdc-clear") {
      /* homepage-round642：面板已關閉，清除三百七十二分位距比練習成績 */
      if (window.__homepage642Qduoseptuagintatrecentvdc) {
        window.__homepage642Qduoseptuagintatrecentvdc(true);
      }
      /* homepage-round642：三百七十二分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F435", "開關課堂三百七十二分位距比（大圖依 x 分低半與高半，各算三百七十二分位距散布（組內殘差排好後 P99.731 減 P0.269，只看中間三百七十二分之三百七十），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「三百七十二分位距」）"],
      ["Shift+Ctrl+Alt+F435", "清除三百七十二分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "treseptuagintatrecentvdc-toggle") {
      /* homepage-round643：面板已關閉，開關課堂三百七十三分位距比 */
      if (window.__homepage643Qtreseptuagintatrecentvdc) {
        window.__homepage643Qtreseptuagintatrecentvdc(false);
      }
    } else if (action === "treseptuagintatrecentvdc-clear") {
      /* homepage-round643：面板已關閉，清除三百七十三分位距比練習成績 */
      if (window.__homepage643Qtreseptuagintatrecentvdc) {
        window.__homepage643Qtreseptuagintatrecentvdc(true);
      }
      /* homepage-round643：三百七十三分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F436", "開關課堂三百七十三分位距比（大圖依 x 分低半與高半，各算三百七十三分位距散布（組內殘差排好後 P99.732 減 P0.268，只看中間三百七十三分之三百七十一），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「三百七十三分位距」）"],
      ["Shift+Ctrl+Alt+F436", "清除三百七十三分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "quattuorseptuagintatrecentvdc-toggle") {
      /* homepage-round644：面板已關閉，開關課堂三百七十四分位距比 */
      if (window.__homepage644Qquattuorseptuagintatrecentvdc) {
        window.__homepage644Qquattuorseptuagintatrecentvdc(false);
      }
    } else if (action === "quattuorseptuagintatrecentvdc-clear") {
      /* homepage-round644：面板已關閉，清除三百七十四分位距比練習成績 */
      if (window.__homepage644Qquattuorseptuagintatrecentvdc) {
        window.__homepage644Qquattuorseptuagintatrecentvdc(true);
      }
      /* homepage-round644：三百七十四分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F437", "開關課堂三百七十四分位距比（大圖依 x 分低半與高半，各算三百七十四分位距散布（組內殘差排好後 P99.733 減 P0.267，只看中間三百七十四分之三百七十二），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「三百七十四分位距」）"],
      ["Shift+Ctrl+Alt+F437", "清除三百七十四分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "quinqueseptuagintatrecentvdc-toggle") {
      /* homepage-round645：面板已關閉，開關課堂三百七十五分位距比 */
      if (window.__homepage645Qquinqueseptuagintatrecentvdc) {
        window.__homepage645Qquinqueseptuagintatrecentvdc(false);
      }
    } else if (action === "quinqueseptuagintatrecentvdc-clear") {
      /* homepage-round645：面板已關閉，清除三百七十五分位距比練習成績 */
      if (window.__homepage645Qquinqueseptuagintatrecentvdc) {
        window.__homepage645Qquinqueseptuagintatrecentvdc(true);
      }
      /* homepage-round645：三百七十五分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F438", "開關課堂三百七十五分位距比（大圖依 x 分低半與高半，各算三百七十五分位距散布（組內殘差排好後 P99.733 減 P0.267，只看中間三百七十五分之三百七十三），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「三百七十五分位距」）"],
      ["Shift+Ctrl+Alt+F438", "清除三百七十五分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "sexseptuagintatrecentvdc-toggle") {
      /* homepage-round646：面板已關閉，開關課堂三百七十六分位距比 */
      if (window.__homepage646Qsexseptuagintatrecentvdc) {
        window.__homepage646Qsexseptuagintatrecentvdc(false);
      }
    } else if (action === "sexseptuagintatrecentvdc-clear") {
      /* homepage-round646：面板已關閉，清除三百七十六分位距比練習成績 */
      if (window.__homepage646Qsexseptuagintatrecentvdc) {
        window.__homepage646Qsexseptuagintatrecentvdc(true);
      }
      /* homepage-round646：三百七十六分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F439", "開關課堂三百七十六分位距比（大圖依 x 分低半與高半，各算三百七十六分位距散布（組內殘差排好後 P99.734 減 P0.266，只看中間三百七十六分之三百七十四），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「三百七十六分位距」）"],
      ["Shift+Ctrl+Alt+F439", "清除三百七十六分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "septemseptuagintatrecentvdc-toggle") {
      /* homepage-round647：面板已關閉，開關課堂三百七十七分位距比 */
      if (window.__homepage647Qseptemseptuagintatrecentvdc) {
        window.__homepage647Qseptemseptuagintatrecentvdc(false);
      }
    } else if (action === "septemseptuagintatrecentvdc-clear") {
      /* homepage-round647：面板已關閉，清除三百七十七分位距比練習成績 */
      if (window.__homepage647Qseptemseptuagintatrecentvdc) {
        window.__homepage647Qseptemseptuagintatrecentvdc(true);
      }
      /* homepage-round647：三百七十七分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F440", "開關課堂三百七十七分位距比（大圖依 x 分低半與高半，各算三百七十七分位距散布（組內殘差排好後 P99.735 減 P0.265，只看中間三百七十七分之三百七十五），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「三百七十七分位距」）"],
      ["Shift+Ctrl+Alt+F440", "清除三百七十七分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "octoseptuagintatrecentvdc-toggle") {
      /* homepage-round648：面板已關閉，開關課堂三百七十八分位距比 */
      if (window.__homepage648Qoctoseptuagintatrecentvdc) {
        window.__homepage648Qoctoseptuagintatrecentvdc(false);
      }
    } else if (action === "octoseptuagintatrecentvdc-clear") {
      /* homepage-round648：面板已關閉，清除三百七十八分位距比練習成績 */
      if (window.__homepage648Qoctoseptuagintatrecentvdc) {
        window.__homepage648Qoctoseptuagintatrecentvdc(true);
      }
      /* homepage-round648：三百七十八分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F441", "開關課堂三百七十八分位距比（大圖依 x 分低半與高半，各算三百七十八分位距散布（組內殘差排好後 P99.735 減 P0.265，只看中間三百七十八分之三百七十六），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「三百七十八分位距」）"],
      ["Shift+Ctrl+Alt+F441", "清除三百七十八分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "novemoctogintatrecentvdc-toggle") {
      /* homepage-round659：面板已關閉，開關課堂三百八十九分位距比 */
      if (window.__homepage659Qnovemoctogintatrecentvdc) {
        window.__homepage659Qnovemoctogintatrecentvdc(false);
      }
    } else if (action === "novemoctogintatrecentvdc-clear") {
      /* homepage-round659：面板已關閉，清除三百八十九分位距比練習成績 */
      if (window.__homepage659Qnovemoctogintatrecentvdc) {
        window.__homepage659Qnovemoctogintatrecentvdc(true);
      }
      /* homepage-round659：三百八十九分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F452", "開關課堂三百八十九分位距比（大圖依 x 分低半與高半，各算三百八十九分位距散布（組內殘差排好後 P99.743 減 P0.257，只看中間三百八十九分之三百八十七），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「三百八十九分位距」）"],
      ["Shift+Ctrl+Alt+F452", "清除三百八十九分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "nonagintatrecentvdc-toggle") {
      /* homepage-round660：面板已關閉，開關課堂三百九十分位距比 */
      if (window.__homepage660Qnonagintatrecentvdc) {
        window.__homepage660Qnonagintatrecentvdc(false);
      }
    } else if (action === "nonagintatrecentvdc-clear") {
      /* homepage-round660：面板已關閉，清除三百九十分位距比練習成績 */
      if (window.__homepage660Qnonagintatrecentvdc) {
        window.__homepage660Qnonagintatrecentvdc(true);
      }
      /* homepage-round660：三百九十分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F453", "開關課堂三百九十分位距比（大圖依 x 分低半與高半，各算三百九十分位距散布（組內殘差排好後 P99.744 減 P0.256，只看中間三百九十分之三百八十八），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「三百九十分位距」）"],
      ["Shift+Ctrl+Alt+F453", "清除三百九十分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "unnonagintatrecentvdc-toggle") {
      /* homepage-round661：面板已關閉，開關課堂三百九十一分位距比 */
      if (window.__homepage661Qunnonagintatrecentvdc) {
        window.__homepage661Qunnonagintatrecentvdc(false);
      }
    } else if (action === "unnonagintatrecentvdc-clear") {
      /* homepage-round661：面板已關閉，清除三百九十一分位距比練習成績 */
      if (window.__homepage661Qunnonagintatrecentvdc) {
        window.__homepage661Qunnonagintatrecentvdc(true);
      }
      /* homepage-round661：三百九十一分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F454", "開關課堂三百九十一分位距比（大圖依 x 分低半與高半，各算三百九十一分位距散布（組內殘差排好後 P99.744 減 P0.256，只看中間三百九十一分之三百八十九），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「三百九十一分位距」）"],
      ["Shift+Ctrl+Alt+F454", "清除三百九十一分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "duononagintatrecentvdc-toggle") {
      /* homepage-round662：面板已關閉，開關課堂三百九十二分位距比 */
      if (window.__homepage662Qduononagintatrecentvdc) {
        window.__homepage662Qduononagintatrecentvdc(false);
      }
    } else if (action === "duononagintatrecentvdc-clear") {
      /* homepage-round662：面板已關閉，清除三百九十二分位距比練習成績 */
      if (window.__homepage662Qduononagintatrecentvdc) {
        window.__homepage662Qduononagintatrecentvdc(true);
      }
      /* homepage-round662：三百九十二分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F455", "開關課堂三百九十二分位距比（大圖依 x 分低半與高半，各算三百九十二分位距散布（組內殘差排好後 P99.745 減 P0.255，只看中間三百九十二分之三百九十），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「三百九十二分位距」）"],
      ["Shift+Ctrl+Alt+F455", "清除三百九十二分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "trinonagintatrecentvdc-toggle") {
      /* homepage-round663：面板已關閉，開關課堂三百九十三分位距比 */
      if (window.__homepage663Qtrinonagintatrecentvdc) {
        window.__homepage663Qtrinonagintatrecentvdc(false);
      }
    } else if (action === "trinonagintatrecentvdc-clear") {
      /* homepage-round663：面板已關閉，清除三百九十三分位距比練習成績 */
      if (window.__homepage663Qtrinonagintatrecentvdc) {
        window.__homepage663Qtrinonagintatrecentvdc(true);
      }
      /* homepage-round663：三百九十三分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F456", "開關課堂三百九十三分位距比（大圖依 x 分低半與高半，各算三百九十三分位距散布（組內殘差排好後 P99.746 減 P0.254，只看中間三百九十三分之三百九十一），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「三百九十三分位距」）"],
      ["Shift+Ctrl+Alt+F456", "清除三百九十三分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "quattuornonagintatrecentvdc-toggle") {
      /* homepage-round664：面板已關閉，開關課堂三百九十四分位距比 */
      if (window.__homepage664Qquattuornonagintatrecentvdc) {
        window.__homepage664Qquattuornonagintatrecentvdc(false);
      }
    } else if (action === "quattuornonagintatrecentvdc-clear") {
      /* homepage-round664：面板已關閉，清除三百九十四分位距比練習成績 */
      if (window.__homepage664Qquattuornonagintatrecentvdc) {
        window.__homepage664Qquattuornonagintatrecentvdc(true);
      }
      /* homepage-round664：三百九十四分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F457", "開關課堂三百九十四分位距比（大圖依 x 分低半與高半，各算三百九十四分位距散布（組內殘差排好後 P99.746 減 P0.254，只看中間三百九十四分之三百九十二），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「三百九十四分位距」）"],
      ["Shift+Ctrl+Alt+F457", "清除三百九十四分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "quinquenonagintatrecentvdc-toggle") {
      /* homepage-round665：面板已關閉，開關課堂三百九十五分位距比 */
      if (window.__homepage665Qquinquenonagintatrecentvdc) {
        window.__homepage665Qquinquenonagintatrecentvdc(false);
      }
    } else if (action === "quinquenonagintatrecentvdc-clear") {
      /* homepage-round665：面板已關閉，清除三百九十五分位距比練習成績 */
      if (window.__homepage665Qquinquenonagintatrecentvdc) {
        window.__homepage665Qquinquenonagintatrecentvdc(true);
      }
      /* homepage-round665：三百九十五分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F458", "開關課堂三百九十五分位距比（大圖依 x 分低半與高半，各算三百九十五分位距散布（組內殘差排好後 P99.747 減 P0.253，只看中間三百九十五分之三百九十三），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「三百九十五分位距」）"],
      ["Shift+Ctrl+Alt+F458", "清除三百九十五分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "sexnonagintatrecentvdc-toggle") {
      /* homepage-round666：面板已關閉，開關課堂三百九十六分位距比 */
      if (window.__homepage666Qsexnonagintatrecentvdc) {
        window.__homepage666Qsexnonagintatrecentvdc(false);
      }
    } else if (action === "sexnonagintatrecentvdc-clear") {
      /* homepage-round666：面板已關閉，清除三百九十六分位距比練習成績 */
      if (window.__homepage666Qsexnonagintatrecentvdc) {
        window.__homepage666Qsexnonagintatrecentvdc(true);
      }
      /* homepage-round666：三百九十六分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F459", "開關課堂三百九十六分位距比（大圖依 x 分低半與高半，各算三百九十六分位距散布（組內殘差排好後 P99.747 減 P0.253，只看中間三百九十六分之三百九十四），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「三百九十六分位距」）"],
      ["Shift+Ctrl+Alt+F459", "清除三百九十六分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "septemnonagintatrecentvdc-toggle") {
      /* homepage-round667：面板已關閉，開關課堂三百九十七分位距比 */
      if (window.__homepage667Qseptemnonagintatrecentvdc) {
        window.__homepage667Qseptemnonagintatrecentvdc(false);
      }
    } else if (action === "septemnonagintatrecentvdc-clear") {
      /* homepage-round667：面板已關閉，清除三百九十七分位距比練習成績 */
      if (window.__homepage667Qseptemnonagintatrecentvdc) {
        window.__homepage667Qseptemnonagintatrecentvdc(true);
      }
      /* homepage-round667：三百九十七分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F460", "開關課堂三百九十七分位距比（大圖依 x 分低半與高半，各算三百九十七分位距散布（組內殘差排好後 P99.748 減 P0.252，只看中間三百九十七分之三百九十五），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「三百九十七分位距」）"],
      ["Shift+Ctrl+Alt+F460", "清除三百九十七分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "octononagintatrecentvdc-toggle") {
      /* homepage-round668：面板已關閉，開關課堂三百九十八分位距比 */
      if (window.__homepage668Qoctononagintatrecentvdc) {
        window.__homepage668Qoctononagintatrecentvdc(false);
      }
    } else if (action === "octononagintatrecentvdc-clear") {
      /* homepage-round668：面板已關閉，清除三百九十八分位距比練習成績 */
      if (window.__homepage668Qoctononagintatrecentvdc) {
        window.__homepage668Qoctononagintatrecentvdc(true);
      }
      /* homepage-round668：三百九十八分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F461", "開關課堂三百九十八分位距比（大圖依 x 分低半與高半，各算三百九十八分位距散布（組內殘差排好後 P99.749 減 P0.251，只看中間三百九十八分之三百九十六），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「三百九十八分位距」）"],
      ["Shift+Ctrl+Alt+F461", "清除三百九十八分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "novemnonagintatrecentvdc-toggle") {
      /* homepage-round669：面板已關閉，開關課堂三百九十九分位距比 */
      if (window.__homepage669Qnovemnonagintatrecentvdc) {
        window.__homepage669Qnovemnonagintatrecentvdc(false);
      }
    } else if (action === "novemnonagintatrecentvdc-clear") {
      /* homepage-round669：面板已關閉，清除三百九十九分位距比練習成績 */
      if (window.__homepage669Qnovemnonagintatrecentvdc) {
        window.__homepage669Qnovemnonagintatrecentvdc(true);
      }
      /* homepage-round669：三百九十九分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F462", "開關課堂三百九十九分位距比（大圖依 x 分低半與高半，各算三百九十九分位距散布（組內殘差排好後 P99.749 減 P0.251，只看中間三百九十九分之三百九十七），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「三百九十九分位距」）"],
      ["Shift+Ctrl+Alt+F462", "清除三百九十九分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "quadringentvdc-toggle") {
      /* homepage-round670：面板已關閉，開關課堂四百分位距比 */
      if (window.__homepage670Qquadringentvdc) {
        window.__homepage670Qquadringentvdc(false);
      }
    } else if (action === "quadringentvdc-clear") {
      /* homepage-round670：面板已關閉，清除四百分位距比練習成績 */
      if (window.__homepage670Qquadringentvdc) {
        window.__homepage670Qquadringentvdc(true);
      }
      /* homepage-round670：四百分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F463", "開關課堂四百分位距比（大圖依 x 分低半與高半，各算四百分位距散布（組內殘差排好後 P99.750 減 P0.250，只看中間四百分之三百九十八），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「四百分位距」）"],
      ["Shift+Ctrl+Alt+F463", "清除四百分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "unquadringentvdc-toggle") {
      /* homepage-round671：面板已關閉，開關課堂四百零一分位距比 */
      if (window.__homepage671Qunquadringentvdc) {
        window.__homepage671Qunquadringentvdc(false);
      }
    } else if (action === "unquadringentvdc-clear") {
      /* homepage-round671：面板已關閉，清除四百零一分位距比練習成績 */
      if (window.__homepage671Qunquadringentvdc) {
        window.__homepage671Qunquadringentvdc(true);
      }
      /* homepage-round671：四百零一分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F464", "開關課堂四百零一分位距比（大圖依 x 分低半與高半，各算四百零一分位距散布（組內殘差排好後 P99.751 減 P0.249，只看中間四百零一分之三百九十九），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「四百零一分位距」）"],
      ["Shift+Ctrl+Alt+F464", "清除四百零一分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "duoquadringentvdc-toggle") {
      /* homepage-round672：面板已關閉，開關課堂四百零二分位距比 */
      if (window.__homepage672Qduoquadringentvdc) {
        window.__homepage672Qduoquadringentvdc(false);
      }
    } else if (action === "duoquadringentvdc-clear") {
      /* homepage-round672：面板已關閉，清除四百零二分位距比練習成績 */
      if (window.__homepage672Qduoquadringentvdc) {
        window.__homepage672Qduoquadringentvdc(true);
      }
      /* homepage-round672：四百零二分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F465", "開關課堂四百零二分位距比（大圖依 x 分低半與高半，各算四百零二分位距散布（組內殘差排好後 P99.751 減 P0.249，只看中間四百零二分之四百），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「四百零二分位距」）"],
      ["Shift+Ctrl+Alt+F465", "清除四百零二分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "triquadringentvdc-toggle") {
      /* homepage-round673：面板已關閉，開關課堂四百零三分位距比 */
      if (window.__homepage673Qtriquadringentvdc) {
        window.__homepage673Qtriquadringentvdc(false);
      }
    } else if (action === "triquadringentvdc-clear") {
      /* homepage-round673：面板已關閉，清除四百零三分位距比練習成績 */
      if (window.__homepage673Qtriquadringentvdc) {
        window.__homepage673Qtriquadringentvdc(true);
      }
      /* homepage-round673：四百零三分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F466", "開關課堂四百零三分位距比（大圖依 x 分低半與高半，各算四百零三分位距散布（組內殘差排好後 P99.752 減 P0.248，只看中間四百零三分之四百零一），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「四百零三分位距」）"],
      ["Shift+Ctrl+Alt+F466", "清除四百零三分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "quattuorquadringentvdc-toggle") {
      /* homepage-round674：面板已關閉，開關課堂四百零四分位距比 */
      if (window.__homepage674Qquattuorquadringentvdc) {
        window.__homepage674Qquattuorquadringentvdc(false);
      }
    } else if (action === "quattuorquadringentvdc-clear") {
      /* homepage-round674：面板已關閉，清除四百零四分位距比練習成績 */
      if (window.__homepage674Qquattuorquadringentvdc) {
        window.__homepage674Qquattuorquadringentvdc(true);
      }
      /* homepage-round674：四百零四分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F467", "開關課堂四百零四分位距比（大圖依 x 分低半與高半，各算四百零四分位距散布（組內殘差排好後 P99.752 減 P0.248，只看中間四百零四分之四百零二），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「四百零四分位距」）"],
      ["Shift+Ctrl+Alt+F467", "清除四百零四分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "quinquequadringentvdc-toggle") {
      /* homepage-round675：面板已關閉，開關課堂四百零五分位距比 */
      if (window.__homepage675Qquinquequadringentvdc) {
        window.__homepage675Qquinquequadringentvdc(false);
      }
    } else if (action === "quinquequadringentvdc-clear") {
      /* homepage-round675：面板已關閉，清除四百零五分位距比練習成績 */
      if (window.__homepage675Qquinquequadringentvdc) {
        window.__homepage675Qquinquequadringentvdc(true);
      }
      /* homepage-round675：四百零五分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F468", "開關課堂四百零五分位距比（大圖依 x 分低半與高半，各算四百零五分位距散布（組內殘差排好後 P99.753 減 P0.247，只看中間四百零五分之四百零三），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「四百零五分位距」）"],
      ["Shift+Ctrl+Alt+F468", "清除四百零五分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "sexquadringentvdc-toggle") {
      /* homepage-round676：面板已關閉，開關課堂四百零六分位距比 */
      if (window.__homepage676Qsexquadringentvdc) {
        window.__homepage676Qsexquadringentvdc(false);
      }
    } else if (action === "sexquadringentvdc-clear") {
      /* homepage-round676：面板已關閉，清除四百零六分位距比練習成績 */
      if (window.__homepage676Qsexquadringentvdc) {
        window.__homepage676Qsexquadringentvdc(true);
      }
      /* homepage-round676：四百零六分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F469", "開關課堂四百零六分位距比（大圖依 x 分低半與高半，各算四百零六分位距散布（組內殘差排好後 P99.754 減 P0.246，只看中間四百零六分之四百零四），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「四百零六分位距」）"],
      ["Shift+Ctrl+Alt+F469", "清除四百零六分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "septemquadringentvdc-toggle") {
      /* homepage-round677：面板已關閉，開關課堂四百零七分位距比 */
      if (window.__homepage677Qseptemquadringentvdc) {
        window.__homepage677Qseptemquadringentvdc(false);
      }
    } else if (action === "septemquadringentvdc-clear") {
      /* homepage-round677：面板已關閉，清除四百零七分位距比練習成績 */
      if (window.__homepage677Qseptemquadringentvdc) {
        window.__homepage677Qseptemquadringentvdc(true);
      }
      /* homepage-round677：四百零七分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F470", "開關課堂四百零七分位距比（大圖依 x 分低半與高半，各算四百零七分位距散布（組內殘差排好後 P99.754 減 P0.246，只看中間四百零七分之四百零五），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「四百零七分位距」）"],
      ["Shift+Ctrl+Alt+F470", "清除四百零七分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "octoquadringentvdc-toggle") {
      /* homepage-round678：面板已關閉，開關課堂四百零八分位距比 */
      if (window.__homepage678Qoctoquadringentvdc) {
        window.__homepage678Qoctoquadringentvdc(false);
      }
    } else if (action === "octoquadringentvdc-clear") {
      /* homepage-round678：面板已關閉，清除四百零八分位距比練習成績 */
      if (window.__homepage678Qoctoquadringentvdc) {
        window.__homepage678Qoctoquadringentvdc(true);
      }
      /* homepage-round678：四百零八分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F471", "開關課堂四百零八分位距比（大圖依 x 分低半與高半，各算四百零八分位距散布（組內殘差排好後 P99.755 減 P0.245，只看中間四百零八分之四百零六），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「四百零八分位距」）"],
      ["Shift+Ctrl+Alt+F471", "清除四百零八分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "novemquadringentvdc-toggle") {
      /* homepage-round679：面板已關閉，開關課堂四百零九分位距比 */
      if (window.__homepage679Qnovemquadringentvdc) {
        window.__homepage679Qnovemquadringentvdc(false);
      }
    } else if (action === "novemquadringentvdc-clear") {
      /* homepage-round679：面板已關閉，清除四百零九分位距比練習成績 */
      if (window.__homepage679Qnovemquadringentvdc) {
        window.__homepage679Qnovemquadringentvdc(true);
      }
      /* homepage-round679：四百零九分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F472", "開關課堂四百零九分位距比（大圖依 x 分低半與高半，各算四百零九分位距散布（組內殘差排好後 P99.756 減 P0.244，只看中間四百零九分之四百零七），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「四百零九分位距」）"],
      ["Shift+Ctrl+Alt+F472", "清除四百零九分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "decemquadringentvdc-toggle") {
      /* homepage-round680：面板已關閉，開關課堂四百一十分位距比 */
      if (window.__homepage680Qdecemquadringentvdc) {
        window.__homepage680Qdecemquadringentvdc(false);
      }
    } else if (action === "decemquadringentvdc-clear") {
      /* homepage-round680：面板已關閉，清除四百一十分位距比練習成績 */
      if (window.__homepage680Qdecemquadringentvdc) {
        window.__homepage680Qdecemquadringentvdc(true);
      }
      /* homepage-round680：四百一十分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F473", "開關課堂四百一十分位距比（大圖依 x 分低半與高半，各算四百一十分位距散布（組內殘差排好後 P99.756 減 P0.244，只看中間四百一十分之四百零八），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「四百一十分位距」）"],
      ["Shift+Ctrl+Alt+F473", "清除四百一十分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "undecimquadringentvdc-toggle") {
      /* homepage-round681：面板已關閉，開關課堂四百一十一分位距比 */
      if (window.__homepage681Qundecimquadringentvdc) {
        window.__homepage681Qundecimquadringentvdc(false);
      }
    } else if (action === "undecimquadringentvdc-clear") {
      /* homepage-round681：面板已關閉，清除四百一十一分位距比練習成績 */
      if (window.__homepage681Qundecimquadringentvdc) {
        window.__homepage681Qundecimquadringentvdc(true);
      }
      /* homepage-round681：四百一十一分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F474", "開關課堂四百一十一分位距比（大圖依 x 分低半與高半，各算四百一十一分位距散布（組內殘差排好後 P99.757 減 P0.243，只看中間四百一十一分之四百零九），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「四百一十一分位距」）"],
      ["Shift+Ctrl+Alt+F474", "清除四百一十一分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "duodecimquadringentvdc-toggle") {
      /* homepage-round682：面板已關閉，開關課堂四百一十二分位距比 */
      if (window.__homepage682Qduodecimquadringentvdc) {
        window.__homepage682Qduodecimquadringentvdc(false);
      }
    } else if (action === "duodecimquadringentvdc-clear") {
      /* homepage-round682：面板已關閉，清除四百一十二分位距比練習成績 */
      if (window.__homepage682Qduodecimquadringentvdc) {
        window.__homepage682Qduodecimquadringentvdc(true);
      }
      /* homepage-round682：四百一十二分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F475", "開關課堂四百一十二分位距比（大圖依 x 分低半與高半，各算四百一十二分位距散布（組內殘差排好後 P99.757 減 P0.243，只看中間四百一十二分之四百一十），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「四百一十二分位距」）"],
      ["Shift+Ctrl+Alt+F475", "清除四百一十二分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "tredecimquadringentvdc-toggle") {
      /* homepage-round683：面板已關閉，開關課堂四百一十三分位距比 */
      if (window.__homepage683Qtredecimquadringentvdc) {
        window.__homepage683Qtredecimquadringentvdc(false);
      }
    } else if (action === "tredecimquadringentvdc-clear") {
      /* homepage-round683：面板已關閉，清除四百一十三分位距比練習成績 */
      if (window.__homepage683Qtredecimquadringentvdc) {
        window.__homepage683Qtredecimquadringentvdc(true);
      }
      /* homepage-round683：四百一十三分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F476", "開關課堂四百一十三分位距比（大圖依 x 分低半與高半，各算四百一十三分位距散布（組內殘差排好後 P99.758 減 P0.242，只看中間四百一十三分之四百一十一），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「四百一十三分位距」）"],
      ["Shift+Ctrl+Alt+F476", "清除四百一十三分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "quattuordecimquadringentvdc-toggle") {
      /* homepage-round684：面板已關閉，開關課堂四百一十四分位距比 */
      if (window.__homepage684Qquattuordecimquadringentvdc) {
        window.__homepage684Qquattuordecimquadringentvdc(false);
      }
    } else if (action === "quattuordecimquadringentvdc-clear") {
      /* homepage-round684：面板已關閉，清除四百一十四分位距比練習成績 */
      if (window.__homepage684Qquattuordecimquadringentvdc) {
        window.__homepage684Qquattuordecimquadringentvdc(true);
      }
      /* homepage-round684：四百一十四分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F477", "開關課堂四百一十四分位距比（大圖依 x 分低半與高半，各算四百一十四分位距散布（組內殘差排好後 P99.758 減 P0.242，只看中間四百一十四分之四百一十二），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「四百一十四分位距」）"],
      ["Shift+Ctrl+Alt+F477", "清除四百一十四分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "quindecimquadringentvdc-toggle") {
      /* homepage-round685：面板已關閉，開關課堂四百一十五分位距比 */
      if (window.__homepage685Qquindecimquadringentvdc) {
        window.__homepage685Qquindecimquadringentvdc(false);
      }
    } else if (action === "quindecimquadringentvdc-clear") {
      /* homepage-round685：面板已關閉，清除四百一十五分位距比練習成績 */
      if (window.__homepage685Qquindecimquadringentvdc) {
        window.__homepage685Qquindecimquadringentvdc(true);
      }
      /* homepage-round685：四百一十五分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F478", "開關課堂四百一十五分位距比（大圖依 x 分低半與高半，各算四百一十五分位距散布（組內殘差排好後 P99.759 減 P0.241，只看中間四百一十五分之四百一十三），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「四百一十五分位距」）"],
      ["Shift+Ctrl+Alt+F478", "清除四百一十五分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "sedecimquadringentvdc-toggle") {
      /* homepage-round686：面板已關閉，開關課堂四百一十六分位距比 */
      if (window.__homepage686Qsedecimquadringentvdc) {
        window.__homepage686Qsedecimquadringentvdc(false);
      }
    } else if (action === "sedecimquadringentvdc-clear") {
      /* homepage-round686：面板已關閉，清除四百一十六分位距比練習成績 */
      if (window.__homepage686Qsedecimquadringentvdc) {
        window.__homepage686Qsedecimquadringentvdc(true);
      }
      /* homepage-round686：四百一十六分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F479", "開關課堂四百一十六分位距比（大圖依 x 分低半與高半，各算四百一十六分位距散布（組內殘差排好後 P99.760 減 P0.240，只看中間四百一十六分之四百一十四），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「四百一十六分位距」）"],
      ["Shift+Ctrl+Alt+F479", "清除四百一十六分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "septendecimquadringentvdc-toggle") {
      /* homepage-round687：面板已關閉，開關課堂四百一十七分位距比 */
      if (window.__homepage687Qseptendecimquadringentvdc) {
        window.__homepage687Qseptendecimquadringentvdc(false);
      }
    } else if (action === "septendecimquadringentvdc-clear") {
      /* homepage-round687：面板已關閉，清除四百一十七分位距比練習成績 */
      if (window.__homepage687Qseptendecimquadringentvdc) {
        window.__homepage687Qseptendecimquadringentvdc(true);
      }
      /* homepage-round687：四百一十七分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F480", "開關課堂四百一十七分位距比（大圖依 x 分低半與高半，各算四百一十七分位距散布（組內殘差排好後 P99.760 減 P0.240，只看中間四百一十七分之四百一十五），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「四百一十七分位距」）"],
      ["Shift+Ctrl+Alt+F480", "清除四百一十七分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "duodevigintiquadringentvdc-toggle") {
      /* homepage-round688：面板已關閉，開關課堂四百一十八分位距比 */
      if (window.__homepage688Qduodevigintiquadringentvdc) {
        window.__homepage688Qduodevigintiquadringentvdc(false);
      }
    } else if (action === "duodevigintiquadringentvdc-clear") {
      /* homepage-round688：面板已關閉，清除四百一十八分位距比練習成績 */
      if (window.__homepage688Qduodevigintiquadringentvdc) {
        window.__homepage688Qduodevigintiquadringentvdc(true);
      }
      /* homepage-round688：四百一十八分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F481", "開關課堂四百一十八分位距比（大圖依 x 分低半與高半，各算四百一十八分位距散布（組內殘差排好後 P99.761 減 P0.239，只看中間四百一十八分之四百一十六），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「四百一十八分位距」）"],
      ["Shift+Ctrl+Alt+F481", "清除四百一十八分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "undevigintiquadringentvdc-toggle") {
      /* homepage-round689：面板已關閉，開關課堂四百一十九分位距比 */
      if (window.__homepage689Qundevigintiquadringentvdc) {
        window.__homepage689Qundevigintiquadringentvdc(false);
      }
    } else if (action === "undevigintiquadringentvdc-clear") {
      /* homepage-round689：面板已關閉，清除四百一十九分位距比練習成績 */
      if (window.__homepage689Qundevigintiquadringentvdc) {
        window.__homepage689Qundevigintiquadringentvdc(true);
      }
      /* homepage-round689：四百一十九分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F482", "開關課堂四百一十九分位距比（大圖依 x 分低半與高半，各算四百一十九分位距散布（組內殘差排好後 P99.761 減 P0.239，只看中間四百一十九分之四百一十六），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「四百一十九分位距」）"],
      ["Shift+Ctrl+Alt+F482", "清除四百一十九分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "vigintiquadringentvdc-toggle") {
      /* homepage-round690：面板已關閉，開關課堂四百二十分位距比 */
      if (window.__homepage690Qvigintiquadringentvdc) {
        window.__homepage690Qvigintiquadringentvdc(false);
      }
    } else if (action === "vigintiquadringentvdc-clear") {
      /* homepage-round690：面板已關閉，清除四百二十分位距比練習成績 */
      if (window.__homepage690Qvigintiquadringentvdc) {
        window.__homepage690Qvigintiquadringentvdc(true);
      }
      /* homepage-round690：四百二十分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F483", "開關課堂四百二十分位距比（大圖依 x 分低半與高半，各算四百二十分位距散布（組內殘差排好後 P99.762 減 P0.238，只看中間四百二十分之四百一十八），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「四百二十分位距」）"],
      ["Shift+Ctrl+Alt+F483", "清除四百二十分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "quadragintiquadringentvdc-toggle") {
      /* homepage-round710：面板已關閉，開關課堂四百四十分位距比 */
      if (window.__homepage710Qquadragintiquadringentvdc) {
        window.__homepage710Qquadragintiquadringentvdc(false);
      }
    } else if (action === "quadragintiquadringentvdc-clear") {
      /* homepage-round710：面板已關閉，清除四百四十分位距比練習成績 */
      if (window.__homepage710Qquadragintiquadringentvdc) {
        window.__homepage710Qquadragintiquadringentvdc(true);
      }
      /* homepage-round710：四百四十分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F503", "開關課堂四百四十分位距比（大圖依 x 分低半與高半，各算四百四十分位距散布（組內殘差排好後 P99.773 減 P0.227，只看中間四百四十分之四百三十八），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「四百四十分位距」）"],
      ["Shift+Ctrl+Alt+F503", "清除四百四十分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "novemtrigintiquadringentvdc-toggle") {
      /* homepage-round709：面板已關閉，開關課堂四百三十九分位距比 */
      if (window.__homepage709Qnovemtrigintiquadringentvdc) {
        window.__homepage709Qnovemtrigintiquadringentvdc(false);
      }
    } else if (action === "novemtrigintiquadringentvdc-clear") {
      /* homepage-round709：面板已關閉，清除四百三十九分位距比練習成績 */
      if (window.__homepage709Qnovemtrigintiquadringentvdc) {
        window.__homepage709Qnovemtrigintiquadringentvdc(true);
      }
      /* homepage-round709：四百三十九分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F502", "開關課堂四百三十九分位距比（大圖依 x 分低半與高半，各算四百三十九分位距散布（組內殘差排好後 P99.772 減 P0.228，只看中間四百三十九分之四百三十七），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「四百三十九分位距」）"],
      ["Shift+Ctrl+Alt+F502", "清除四百三十九分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "octotrigintiquadringentvdc-toggle") {
      /* homepage-round708：面板已關閉，開關課堂四百三十八分位距比 */
      if (window.__homepage708Qoctotrigintiquadringentvdc) {
        window.__homepage708Qoctotrigintiquadringentvdc(false);
      }
    } else if (action === "octotrigintiquadringentvdc-clear") {
      /* homepage-round708：面板已關閉，清除四百三十八分位距比練習成績 */
      if (window.__homepage708Qoctotrigintiquadringentvdc) {
        window.__homepage708Qoctotrigintiquadringentvdc(true);
      }
      /* homepage-round708：四百三十八分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F501", "開關課堂四百三十八分位距比（大圖依 x 分低半與高半，各算四百三十八分位距散布（組內殘差排好後 P99.772 減 P0.228，只看中間四百三十八分之四百三十六），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「四百三十八分位距」）"],
      ["Shift+Ctrl+Alt+F501", "清除四百三十八分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "septentrigintiquadringentvdc-toggle") {
      /* homepage-round707：面板已關閉，開關課堂四百三十七分位距比 */
      if (window.__homepage707Qseptentrigintiquadringentvdc) {
        window.__homepage707Qseptentrigintiquadringentvdc(false);
      }
    } else if (action === "septentrigintiquadringentvdc-clear") {
      /* homepage-round707：面板已關閉，清除四百三十七分位距比練習成績 */
      if (window.__homepage707Qseptentrigintiquadringentvdc) {
        window.__homepage707Qseptentrigintiquadringentvdc(true);
      }
      /* homepage-round707：四百三十七分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F500", "開關課堂四百三十七分位距比（大圖依 x 分低半與高半，各算四百三十七分位距散布（組內殘差排好後 P99.771 減 P0.229，只看中間四百三十七分之四百三十五），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「四百三十七分位距」）"],
      ["Shift+Ctrl+Alt+F500", "清除四百三十七分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "sextrigintiquadringentvdc-toggle") {
      /* homepage-round706：面板已關閉，開關課堂四百三十六分位距比 */
      if (window.__homepage706Qsextrigintiquadringentvdc) {
        window.__homepage706Qsextrigintiquadringentvdc(false);
      }
    } else if (action === "sextrigintiquadringentvdc-clear") {
      /* homepage-round706：面板已關閉，清除四百三十六分位距比練習成績 */
      if (window.__homepage706Qsextrigintiquadringentvdc) {
        window.__homepage706Qsextrigintiquadringentvdc(true);
      }
      /* homepage-round706：四百三十六分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F499", "開關課堂四百三十六分位距比（大圖依 x 分低半與高半，各算四百三十六分位距散布（組內殘差排好後 P99.771 減 P0.229，只看中間四百三十六分之四百三十四），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「四百三十六分位距」）"],
      ["Shift+Ctrl+Alt+F499", "清除四百三十六分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "quinquetrigintiquadringentvdc-toggle") {
      /* homepage-round705：面板已關閉，開關課堂四百三十五分位距比 */
      if (window.__homepage705Qquinquetrigintiquadringentvdc) {
        window.__homepage705Qquinquetrigintiquadringentvdc(false);
      }
    } else if (action === "quinquetrigintiquadringentvdc-clear") {
      /* homepage-round705：面板已關閉，清除四百三十五分位距比練習成績 */
      if (window.__homepage705Qquinquetrigintiquadringentvdc) {
        window.__homepage705Qquinquetrigintiquadringentvdc(true);
      }
      /* homepage-round705：四百三十五分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F498", "開關課堂四百三十五分位距比（大圖依 x 分低半與高半，各算四百三十五分位距散布（組內殘差排好後 P99.770 減 P0.230，只看中間四百三十五分之四百三十三），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「四百三十五分位距」）"],
      ["Shift+Ctrl+Alt+F498", "清除四百三十五分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "quattuortrigintiquadringentvdc-toggle") {
      /* homepage-round704：面板已關閉，開關課堂四百三十四分位距比 */
      if (window.__homepage704Qquattuortrigintiquadringentvdc) {
        window.__homepage704Qquattuortrigintiquadringentvdc(false);
      }
    } else if (action === "quattuortrigintiquadringentvdc-clear") {
      /* homepage-round704：面板已關閉，清除四百三十四分位距比練習成績 */
      if (window.__homepage704Qquattuortrigintiquadringentvdc) {
        window.__homepage704Qquattuortrigintiquadringentvdc(true);
      }
      /* homepage-round704：四百三十四分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F497", "開關課堂四百三十四分位距比（大圖依 x 分低半與高半，各算四百三十四分位距散布（組內殘差排好後 P99.770 減 P0.230，只看中間四百三十四分之四百三十二），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「四百三十四分位距」）"],
      ["Shift+Ctrl+Alt+F497", "清除四百三十四分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "tritrigintiquadringentvdc-toggle") {
      /* homepage-round703：面板已關閉，開關課堂四百三十三分位距比 */
      if (window.__homepage703Qtritrigintiquadringentvdc) {
        window.__homepage703Qtritrigintiquadringentvdc(false);
      }
    } else if (action === "tritrigintiquadringentvdc-clear") {
      /* homepage-round703：面板已關閉，清除四百三十三分位距比練習成績 */
      if (window.__homepage703Qtritrigintiquadringentvdc) {
        window.__homepage703Qtritrigintiquadringentvdc(true);
      }
      /* homepage-round703：四百三十三分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F496", "開關課堂四百三十三分位距比（大圖依 x 分低半與高半，各算四百三十三分位距散布（組內殘差排好後 P99.769 減 P0.231，只看中間四百三十三分之四百三十一），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「四百三十三分位距」）"],
      ["Shift+Ctrl+Alt+F496", "清除四百三十三分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "duotrigintiquadringentvdc-toggle") {
      /* homepage-round702：面板已關閉，開關課堂四百三十二分位距比 */
      if (window.__homepage702Qduotrigintiquadringentvdc) {
        window.__homepage702Qduotrigintiquadringentvdc(false);
      }
    } else if (action === "duotrigintiquadringentvdc-clear") {
      /* homepage-round702：面板已關閉，清除四百三十二分位距比練習成績 */
      if (window.__homepage702Qduotrigintiquadringentvdc) {
        window.__homepage702Qduotrigintiquadringentvdc(true);
      }
      /* homepage-round702：四百三十二分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F495", "開關課堂四百三十二分位距比（大圖依 x 分低半與高半，各算四百三十二分位距散布（組內殘差排好後 P99.769 減 P0.231，只看中間四百三十二分之四百三十），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「四百三十二分位距」）"],
      ["Shift+Ctrl+Alt+F495", "清除四百三十二分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "untrigintiquadringentvdc-toggle") {
      /* homepage-round701：面板已關閉，開關課堂四百三十一分位距比 */
      if (window.__homepage701Quntrigintiquadringentvdc) {
        window.__homepage701Quntrigintiquadringentvdc(false);
      }
    } else if (action === "untrigintiquadringentvdc-clear") {
      /* homepage-round701：面板已關閉，清除四百三十一分位距比練習成績 */
      if (window.__homepage701Quntrigintiquadringentvdc) {
        window.__homepage701Quntrigintiquadringentvdc(true);
      }
      /* homepage-round701：四百三十一分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F494", "開關課堂四百三十一分位距比（大圖依 x 分低半與高半，各算四百三十一分位距散布（組內殘差排好後 P99.768 減 P0.232，只看中間四百三十一分之四百二十九），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「四百三十一分位距」）"],
      ["Shift+Ctrl+Alt+F494", "清除四百三十一分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "trigintiquadringentvdc-toggle") {
      /* homepage-round700：面板已關閉，開關課堂四百三十分位距比 */
      if (window.__homepage700Qtrigintiquadringentvdc) {
        window.__homepage700Qtrigintiquadringentvdc(false);
      }
    } else if (action === "trigintiquadringentvdc-clear") {
      /* homepage-round700：面板已關閉，清除四百三十分位距比練習成績 */
      if (window.__homepage700Qtrigintiquadringentvdc) {
        window.__homepage700Qtrigintiquadringentvdc(true);
      }
      /* homepage-round700：四百三十分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F493", "開關課堂四百三十分位距比（大圖依 x 分低半與高半，各算四百三十分位距散布（組內殘差排好後 P99.767 減 P0.233，只看中間四百三十分之四百二十八），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「四百三十分位距」）"],
      ["Shift+Ctrl+Alt+F493", "清除四百三十分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "undetrigintiquadringentvdc-toggle") {
      /* homepage-round699：面板已關閉，開關課堂四百二十九分位距比 */
      if (window.__homepage699Qundetrigintiquadringentvdc) {
        window.__homepage699Qundetrigintiquadringentvdc(false);
      }
    } else if (action === "undetrigintiquadringentvdc-clear") {
      /* homepage-round699：面板已關閉，清除四百二十九分位距比練習成績 */
      if (window.__homepage699Qundetrigintiquadringentvdc) {
        window.__homepage699Qundetrigintiquadringentvdc(true);
      }
      /* homepage-round699：四百二十九分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F492", "開關課堂四百二十九分位距比（大圖依 x 分低半與高半，各算四百二十九分位距散布（組內殘差排好後 P99.767 減 P0.233，只看中間四百二十九分之四百二十七），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「四百二十九分位距」）"],
      ["Shift+Ctrl+Alt+F492", "清除四百二十九分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "duodetrigintiquadringentvdc-toggle") {
      /* homepage-round698：面板已關閉，開關課堂四百二十八分位距比 */
      if (window.__homepage698Qduodetrigintiquadringentvdc) {
        window.__homepage698Qduodetrigintiquadringentvdc(false);
      }
    } else if (action === "duodetrigintiquadringentvdc-clear") {
      /* homepage-round698：面板已關閉，清除四百二十八分位距比練習成績 */
      if (window.__homepage698Qduodetrigintiquadringentvdc) {
        window.__homepage698Qduodetrigintiquadringentvdc(true);
      }
      /* homepage-round698：四百二十八分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F491", "開關課堂四百二十八分位距比（大圖依 x 分低半與高半，各算四百二十八分位距散布（組內殘差排好後 P99.766 減 P0.234，只看中間四百二十八分之四百二十六），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「四百二十八分位距」）"],
      ["Shift+Ctrl+Alt+F491", "清除四百二十八分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "septemvigintiquadringentvdc-toggle") {
      /* homepage-round697：面板已關閉，開關課堂四百二十七分位距比 */
      if (window.__homepage697Qseptemvigintiquadringentvdc) {
        window.__homepage697Qseptemvigintiquadringentvdc(false);
      }
    } else if (action === "septemvigintiquadringentvdc-clear") {
      /* homepage-round697：面板已關閉，清除四百二十七分位距比練習成績 */
      if (window.__homepage697Qseptemvigintiquadringentvdc) {
        window.__homepage697Qseptemvigintiquadringentvdc(true);
      }
      /* homepage-round697：四百二十七分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F490", "開關課堂四百二十七分位距比（大圖依 x 分低半與高半，各算四百二十七分位距散布（組內殘差排好後 P99.766 減 P0.234，只看中間四百二十七分之四百二十五），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「四百二十七分位距」）"],
      ["Shift+Ctrl+Alt+F490", "清除四百二十七分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "sexvigintiquadringentvdc-toggle") {
      /* homepage-round696：面板已關閉，開關課堂四百二十六分位距比 */
      if (window.__homepage696Qsexvigintiquadringentvdc) {
        window.__homepage696Qsexvigintiquadringentvdc(false);
      }
    } else if (action === "sexvigintiquadringentvdc-clear") {
      /* homepage-round696：面板已關閉，清除四百二十六分位距比練習成績 */
      if (window.__homepage696Qsexvigintiquadringentvdc) {
        window.__homepage696Qsexvigintiquadringentvdc(true);
      }
      /* homepage-round696：四百二十六分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F489", "開關課堂四百二十六分位距比（大圖依 x 分低半與高半，各算四百二十六分位距散布（組內殘差排好後 P99.765 減 P0.235，只看中間四百二十六分之四百二十四），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「四百二十六分位距」）"],
      ["Shift+Ctrl+Alt+F489", "清除四百二十六分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "quinquevigintiquadringentvdc-toggle") {
      /* homepage-round695：面板已關閉，開關課堂四百二十五分位距比 */
      if (window.__homepage695Qquinquevigintiquadringentvdc) {
        window.__homepage695Qquinquevigintiquadringentvdc(false);
      }
    } else if (action === "quinquevigintiquadringentvdc-clear") {
      /* homepage-round695：面板已關閉，清除四百二十五分位距比練習成績 */
      if (window.__homepage695Qquinquevigintiquadringentvdc) {
        window.__homepage695Qquinquevigintiquadringentvdc(true);
      }
      /* homepage-round695：四百二十五分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F488", "開關課堂四百二十五分位距比（大圖依 x 分低半與高半，各算四百二十五分位距散布（組內殘差排好後 P99.765 減 P0.235，只看中間四百二十五分之四百二十三），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「四百二十五分位距」）"],
      ["Shift+Ctrl+Alt+F488", "清除四百二十五分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "quattuorvigintiquadringentvdc-toggle") {
      /* homepage-round694：面板已關閉，開關課堂四百二十四分位距比 */
      if (window.__homepage694Qquattuorvigintiquadringentvdc) {
        window.__homepage694Qquattuorvigintiquadringentvdc(false);
      }
    } else if (action === "quattuorvigintiquadringentvdc-clear") {
      /* homepage-round694：面板已關閉，清除四百二十四分位距比練習成績 */
      if (window.__homepage694Qquattuorvigintiquadringentvdc) {
        window.__homepage694Qquattuorvigintiquadringentvdc(true);
      }
      /* homepage-round694：四百二十四分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F487", "開關課堂四百二十四分位距比（大圖依 x 分低半與高半，各算四百二十四分位距散布（組內殘差排好後 P99.764 減 P0.236，只看中間四百二十四分之四百二十二），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「四百二十四分位距」）"],
      ["Shift+Ctrl+Alt+F487", "清除四百二十四分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "trevigintiquadringentvdc-toggle") {
      /* homepage-round693：面板已關閉，開關課堂四百二十三分位距比 */
      if (window.__homepage693Qtrevigintiquadringentvdc) {
        window.__homepage693Qtrevigintiquadringentvdc(false);
      }
    } else if (action === "trevigintiquadringentvdc-clear") {
      /* homepage-round693：面板已關閉，清除四百二十三分位距比練習成績 */
      if (window.__homepage693Qtrevigintiquadringentvdc) {
        window.__homepage693Qtrevigintiquadringentvdc(true);
      }
      /* homepage-round693：四百二十三分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F486", "開關課堂四百二十三分位距比（大圖依 x 分低半與高半，各算四百二十三分位距散布（組內殘差排好後 P99.764 減 P0.236，只看中間四百二十三分之四百二十一），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「四百二十三分位距」）"],
      ["Shift+Ctrl+Alt+F486", "清除四百二十三分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "duovigintiquadringentvdc-toggle") {
      /* homepage-round692：面板已關閉，開關課堂四百二十二分位距比 */
      if (window.__homepage692Qduovigintiquadringentvdc) {
        window.__homepage692Qduovigintiquadringentvdc(false);
      }
    } else if (action === "duovigintiquadringentvdc-clear") {
      /* homepage-round692：面板已關閉，清除四百二十二分位距比練習成績 */
      if (window.__homepage692Qduovigintiquadringentvdc) {
        window.__homepage692Qduovigintiquadringentvdc(true);
      }
      /* homepage-round692：四百二十二分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F485", "開關課堂四百二十二分位距比（大圖依 x 分低半與高半，各算四百二十二分位距散布（組內殘差排好後 P99.763 減 P0.237，只看中間四百二十二分之四百二十），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「四百二十二分位距」）"],
      ["Shift+Ctrl+Alt+F485", "清除四百二十二分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "unvigintiquadringentvdc-toggle") {
      /* homepage-round691：面板已關閉，開關課堂四百二十一分位距比 */
      if (window.__homepage691Qunvigintiquadringentvdc) {
        window.__homepage691Qunvigintiquadringentvdc(false);
      }
    } else if (action === "unvigintiquadringentvdc-clear") {
      /* homepage-round691：面板已關閉，清除四百二十一分位距比練習成績 */
      if (window.__homepage691Qunvigintiquadringentvdc) {
        window.__homepage691Qunvigintiquadringentvdc(true);
      }
      /* homepage-round691：四百二十一分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F484", "開關課堂四百二十一分位距比（大圖依 x 分低半與高半，各算四百二十一分位距散布（組內殘差排好後 P99.762 減 P0.238，只看中間四百二十一一分之四百一十九），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「四百二十一分位距」）"],
      ["Shift+Ctrl+Alt+F484", "清除四百二十一分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "octooctogintatrecentvdc-toggle") {
      /* homepage-round658：面板已關閉，開關課堂三百八十八分位距比 */
      if (window.__homepage658Qoctooctogintatrecentvdc) {
        window.__homepage658Qoctooctogintatrecentvdc(false);
      }
    } else if (action === "octooctogintatrecentvdc-clear") {
      /* homepage-round658：面板已關閉，清除三百八十八分位距比練習成績 */
      if (window.__homepage658Qoctooctogintatrecentvdc) {
        window.__homepage658Qoctooctogintatrecentvdc(true);
      }
      /* homepage-round658：三百八十八分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F451", "開關課堂三百八十八分位距比（大圖依 x 分低半與高半，各算三百八十八分位距散布（組內殘差排好後 P99.742 減 P0.258，只看中間三百八十八分之三百八十六），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「三百八十八分位距」）"],
      ["Shift+Ctrl+Alt+F451", "清除三百八十八分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "septemoctogintatrecentvdc-toggle") {
      /* homepage-round657：面板已關閉，開關課堂三百八十七分位距比 */
      if (window.__homepage657Qseptemoctogintatrecentvdc) {
        window.__homepage657Qseptemoctogintatrecentvdc(false);
      }
    } else if (action === "septemoctogintatrecentvdc-clear") {
      /* homepage-round657：面板已關閉，清除三百八十七分位距比練習成績 */
      if (window.__homepage657Qseptemoctogintatrecentvdc) {
        window.__homepage657Qseptemoctogintatrecentvdc(true);
      }
      /* homepage-round657：三百八十七分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F450", "開關課堂三百八十七分位距比（大圖依 x 分低半與高半，各算三百八十七分位距散布（組內殘差排好後 P99.742 減 P0.258，只看中間三百八十七分之三百八十五），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「三百八十七分位距」）"],
      ["Shift+Ctrl+Alt+F450", "清除三百八十七分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "sexoctogintatrecentvdc-toggle") {
      /* homepage-round656：面板已關閉，開關課堂三百八十六分位距比 */
      if (window.__homepage656Qsexoctogintatrecentvdc) {
        window.__homepage656Qsexoctogintatrecentvdc(false);
      }
    } else if (action === "sexoctogintatrecentvdc-clear") {
      /* homepage-round656：面板已關閉，清除三百八十六分位距比練習成績 */
      if (window.__homepage656Qsexoctogintatrecentvdc) {
        window.__homepage656Qsexoctogintatrecentvdc(true);
      }
      /* homepage-round656：三百八十六分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F449", "開關課堂三百八十六分位距比（大圖依 x 分低半與高半，各算三百八十六分位距散布（組內殘差排好後 P99.741 減 P0.259，只看中間三百八十六分之三百八十四），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「三百八十六分位距」）"],
      ["Shift+Ctrl+Alt+F449", "清除三百八十六分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "quinqueoctogintatrecentvdc-toggle") {
      /* homepage-round655：面板已關閉，開關課堂三百八十五分位距比 */
      if (window.__homepage655Qquinqueoctogintatrecentvdc) {
        window.__homepage655Qquinqueoctogintatrecentvdc(false);
      }
    } else if (action === "quinqueoctogintatrecentvdc-clear") {
      /* homepage-round655：面板已關閉，清除三百八十五分位距比練習成績 */
      if (window.__homepage655Qquinqueoctogintatrecentvdc) {
        window.__homepage655Qquinqueoctogintatrecentvdc(true);
      }
      /* homepage-round655：三百八十五分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F448", "開關課堂三百八十五分位距比（大圖依 x 分低半與高半，各算三百八十五分位距散布（組內殘差排好後 P99.740 減 P0.260，只看中間三百八十五分之三百八十三），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「三百八十五分位距」）"],
      ["Shift+Ctrl+Alt+F448", "清除三百八十五分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "quattuoroctogintatrecentvdc-toggle") {
      /* homepage-round654：面板已關閉，開關課堂三百八十四分位距比 */
      if (window.__homepage654Qquattuoroctogintatrecentvdc) {
        window.__homepage654Qquattuoroctogintatrecentvdc(false);
      }
    } else if (action === "quattuoroctogintatrecentvdc-clear") {
      /* homepage-round654：面板已關閉，清除三百八十四分位距比練習成績 */
      if (window.__homepage654Qquattuoroctogintatrecentvdc) {
        window.__homepage654Qquattuoroctogintatrecentvdc(true);
      }
      /* homepage-round654：三百八十四分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F447", "開關課堂三百八十四分位距比（大圖依 x 分低半與高半，各算三百八十四分位距散布（組內殘差排好後 P99.740 減 P0.260，只看中間三百八十四分之三百八十二），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「三百八十四分位距」）"],
      ["Shift+Ctrl+Alt+F447", "清除三百八十四分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "trioctogintatrecentvdc-toggle") {
      /* homepage-round653：面板已關閉，開關課堂三百八十三分位距比 */
      if (window.__homepage653Qtrioctogintatrecentvdc) {
        window.__homepage653Qtrioctogintatrecentvdc(false);
      }
    } else if (action === "trioctogintatrecentvdc-clear") {
      /* homepage-round653：面板已關閉，清除三百八十三分位距比練習成績 */
      if (window.__homepage653Qtrioctogintatrecentvdc) {
        window.__homepage653Qtrioctogintatrecentvdc(true);
      }
      /* homepage-round653：三百八十三分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F446", "開關課堂三百八十三分位距比（大圖依 x 分低半與高半，各算三百八十三分位距散布（組內殘差排好後 P99.739 減 P0.261，只看中間三百八十三分之三百八十一），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「三百八十三分位距」）"],
      ["Shift+Ctrl+Alt+F446", "清除三百八十三分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "duooctogintatrecentvdc-toggle") {
      /* homepage-round652：面板已關閉，開關課堂三百八十二分位距比 */
      if (window.__homepage652Qduooctogintatrecentvdc) {
        window.__homepage652Qduooctogintatrecentvdc(false);
      }
    } else if (action === "duooctogintatrecentvdc-clear") {
      /* homepage-round652：面板已關閉，清除三百八十二分位距比練習成績 */
      if (window.__homepage652Qduooctogintatrecentvdc) {
        window.__homepage652Qduooctogintatrecentvdc(true);
      }
      /* homepage-round652：三百八十二分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F445", "開關課堂三百八十二分位距比（大圖依 x 分低半與高半，各算三百八十二分位距散布（組內殘差排好後 P99.738 減 P0.262，只看中間三百八十二分之三百八十），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「三百八十二分位距」）"],
      ["Shift+Ctrl+Alt+F445", "清除三百八十二分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "unoctogintatrecentvdc-toggle") {
      /* homepage-round651：面板已關閉，開關課堂三百八十一分位距比 */
      if (window.__homepage651Qunoctogintatrecentvdc) {
        window.__homepage651Qunoctogintatrecentvdc(false);
      }
    } else if (action === "unoctogintatrecentvdc-clear") {
      /* homepage-round651：面板已關閉，清除三百八十一分位距比練習成績 */
      if (window.__homepage651Qunoctogintatrecentvdc) {
        window.__homepage651Qunoctogintatrecentvdc(true);
      }
      /* homepage-round651：三百八十一分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F444", "開關課堂三百八十一分位距比（大圖依 x 分低半與高半，各算三百八十一分位距散布（組內殘差排好後 P99.738 減 P0.262，只看中間三百八十一分之三百七十九），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「三百八十一分位距」）"],
      ["Shift+Ctrl+Alt+F444", "清除三百八十一分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "octogintatrecentvdc-toggle") {
      /* homepage-round650：面板已關閉，開關課堂三百八十分位距比 */
      if (window.__homepage650Qoctogintatrecentvdc) {
        window.__homepage650Qoctogintatrecentvdc(false);
      }
    } else if (action === "octogintatrecentvdc-clear") {
      /* homepage-round650：面板已關閉，清除三百八十分位距比練習成績 */
      if (window.__homepage650Qoctogintatrecentvdc) {
        window.__homepage650Qoctogintatrecentvdc(true);
      }
      /* homepage-round650：三百八十分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F443", "開關課堂三百八十分位距比（大圖依 x 分低半與高半，各算三百八十分位距散布（組內殘差排好後 P99.737 減 P0.263，只看中間三百八十分之三百七十八），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「三百八十分位距」）"],
      ["Shift+Ctrl+Alt+F443", "清除三百八十分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "novemseptuagintatrecentvdc-toggle") {
      /* homepage-round649：面板已關閉，開關課堂三百七十九分位距比 */
      if (window.__homepage649Qnovemseptuagintatrecentvdc) {
        window.__homepage649Qnovemseptuagintatrecentvdc(false);
      }
    } else if (action === "novemseptuagintatrecentvdc-clear") {
      /* homepage-round649：面板已關閉，清除三百七十九分位距比練習成績 */
      if (window.__homepage649Qnovemseptuagintatrecentvdc) {
        window.__homepage649Qnovemseptuagintatrecentvdc(true);
      }
      /* homepage-round649：三百七十九分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F442", "開關課堂三百七十九分位距比（大圖依 x 分低半與高半，各算三百七十九分位距散布（組內殘差排好後 P99.736 減 P0.264，只看中間三百七十九分之三百七十七），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「三百七十九分位距」）"],
      ["Shift+Ctrl+Alt+F442", "清除三百七十九分位距比練習成績（按兩次確認，Esc 關閉）"],
      /* homepage-round630：面板已關閉，開關課堂三百六十分位距比 */
      if (window.__homepage630Qsexagintatrecentvdc) {
        window.__homepage630Qsexagintatrecentvdc(false);
      }
    } else if (action === "sexagintatrecentvdc-clear") {
      /* homepage-round630：面板已關閉，清除三百六十分位距比練習成績 */
      if (window.__homepage630Qsexagintatrecentvdc) {
        window.__homepage630Qsexagintatrecentvdc(true);
      }
      /* homepage-round630：三百六十分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F423", "開關課堂三百六十分位距比（大圖依 x 分低半與高半，各算三百六十分位距散布（組內殘差排好後 P99.722 減 P0.278，只看中間三百六十分之三百五十八），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「三百六十分位距」）"],
      ["Shift+Ctrl+Alt+F423", "清除三百六十分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "novemquinquagintatrecentvdc-toggle") {
      /* homepage-round629：面板已關閉，開關課堂三百五十九分位距比 */
      if (window.__homepage629Qnovemquinquagintatrecentvdc) {
        window.__homepage629Qnovemquinquagintatrecentvdc(false);
      }
    } else if (action === "novemquinquagintatrecentvdc-clear") {
      /* homepage-round629：面板已關閉，清除三百五十九分位距比練習成績 */
      if (window.__homepage629Qnovemquinquagintatrecentvdc) {
        window.__homepage629Qnovemquinquagintatrecentvdc(true);
      }
      /* homepage-round629：三百五十九分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F422", "開關課堂三百五十九分位距比（大圖依 x 分低半與高半，各算三百五十九分位距散布（組內殘差排好後 P99.721 減 P0.279，只看中間三百五十九分之三百五十七），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「三百五十九分位距」）"],
      ["Shift+Ctrl+Alt+F422", "清除三百五十九分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "octoquinquagintatrecentvdc-toggle") {
      /* homepage-round628：面板已關閉，開關課堂三百五十八分位距比 */
      if (window.__homepage628Qoctoquinquagintatrecentvdc) {
        window.__homepage628Qoctoquinquagintatrecentvdc(false);
      }
    } else if (action === "octoquinquagintatrecentvdc-clear") {
      /* homepage-round628：面板已關閉，清除三百五十八分位距比練習成績 */
      if (window.__homepage628Qoctoquinquagintatrecentvdc) {
        window.__homepage628Qoctoquinquagintatrecentvdc(true);
      }
      /* homepage-round628：三百五十八分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F421", "開關課堂三百五十八分位距比（大圖依 x 分低半與高半，各算三百五十八分位距散布（組內殘差排好後 P99.721 減 P0.279，只看中間三百五十八分之三百五十六），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「三百五十八分位距」）"],
      ["Shift+Ctrl+Alt+F421", "清除三百五十八分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "septemquinquagintatrecentvdc-toggle") {
      /* homepage-round627：面板已關閉，開關課堂三百五十七分位距比 */
      if (window.__homepage627Qseptemquinquagintatrecentvdc) {
        window.__homepage627Qseptemquinquagintatrecentvdc(false);
      }
    } else if (action === "septemquinquagintatrecentvdc-clear") {
      /* homepage-round627：面板已關閉，清除三百五十七分位距比練習成績 */
      if (window.__homepage627Qseptemquinquagintatrecentvdc) {
        window.__homepage627Qseptemquinquagintatrecentvdc(true);
      }
      /* homepage-round627：三百五十七分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F420", "開關課堂三百五十七分位距比（大圖依 x 分低半與高半，各算三百五十七分位距散布（組內殘差排好後 P99.720 減 P0.280，只看中間三百五十七分之三百五十五），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「三百五十七分位距」）"],
      ["Shift+Ctrl+Alt+F420", "清除三百五十七分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "sexquinquagintatrecentvdc-toggle") {
      /* homepage-round626：面板已關閉，開關課堂三百五十六分位距比 */
      if (window.__homepage626Qsexquinquagintatrecentvdc) {
        window.__homepage626Qsexquinquagintatrecentvdc(false);
      }
    } else if (action === "sexquinquagintatrecentvdc-clear") {
      /* homepage-round626：面板已關閉，清除三百五十六分位距比練習成績 */
      if (window.__homepage626Qsexquinquagintatrecentvdc) {
        window.__homepage626Qsexquinquagintatrecentvdc(true);
      }
      /* homepage-round626：三百五十六分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F419", "開關課堂三百五十六分位距比（大圖依 x 分低半與高半，各算三百五十六分位距散布（組內殘差排好後 P99.719 減 P0.281，只看中間三百五十六分之三百五十四），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「三百五十六分位距」）"],
      ["Shift+Ctrl+Alt+F419", "清除三百五十六分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "quinquequinquagintatrecentvdc-toggle") {
      /* homepage-round625：面板已關閉，開關課堂三百五十五分位距比 */
      if (window.__homepage625Qquinquequinquagintatrecentvdc) {
        window.__homepage625Qquinquequinquagintatrecentvdc(false);
      }
    } else if (action === "quinquequinquagintatrecentvdc-clear") {
      /* homepage-round625：面板已關閉，清除三百五十五分位距比練習成績 */
      if (window.__homepage625Qquinquequinquagintatrecentvdc) {
        window.__homepage625Qquinquequinquagintatrecentvdc(true);
      }
      /* homepage-round625：三百五十五分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F418", "開關課堂三百五十五分位距比（大圖依 x 分低半與高半，各算三百五十五分位距散布（組內殘差排好後 P99.718 減 P0.282，只看中間三百五十五分之三百五十三），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「三百五十五分位距」）"],
      ["Shift+Ctrl+Alt+F418", "清除三百五十五分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "quattuorquinquagintatrecentvdc-toggle") {
      /* homepage-round624：面板已關閉，開關課堂三百五十四分位距比 */
      if (window.__homepage624Qquattuorquinquagintatrecentvdc) {
        window.__homepage624Qquattuorquinquagintatrecentvdc(false);
      }
    } else if (action === "quattuorquinquagintatrecentvdc-clear") {
      /* homepage-round624：面板已關閉，清除三百五十四分位距比練習成績 */
      if (window.__homepage624Qquattuorquinquagintatrecentvdc) {
        window.__homepage624Qquattuorquinquagintatrecentvdc(true);
      }
      /* homepage-round624：三百五十四分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F417", "開關課堂三百五十四分位距比（大圖依 x 分低半與高半，各算三百五十四分位距散布（組內殘差排好後 P99.718 減 P0.282，只看中間三百五十四分之三百五十二），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「三百五十四分位距」）"],
      ["Shift+Ctrl+Alt+F417", "清除三百五十四分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "triquinquagintatrecentvdc-toggle") {
      /* homepage-round623：面板已關閉，開關課堂三百五十三分位距比 */
      if (window.__homepage623Qtriquinquagintatrecentvdc) {
        window.__homepage623Qtriquinquagintatrecentvdc(false);
      }
    } else if (action === "triquinquagintatrecentvdc-clear") {
      /* homepage-round623：面板已關閉，清除三百五十三分位距比練習成績 */
      if (window.__homepage623Qtriquinquagintatrecentvdc) {
        window.__homepage623Qtriquinquagintatrecentvdc(true);
      }
      /* homepage-round623：三百五十三分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F416", "開關課堂三百五十三分位距比（大圖依 x 分低半與高半，各算三百五十三分位距散布（組內殘差排好後 P99.717 減 P0.283，只看中間三百五十三分之三百五十一），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「三百五十三分位距」）"],
      ["Shift+Ctrl+Alt+F416", "清除三百五十三分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "duoquinquagintatrecentvdc-toggle") {
      /* homepage-round622：面板已關閉，開關課堂三百五十二分位距比 */
      if (window.__homepage622Qduoquinquagintatrecentvdc) {
        window.__homepage622Qduoquinquagintatrecentvdc(false);
      }
    } else if (action === "duoquinquagintatrecentvdc-clear") {
      /* homepage-round622：面板已關閉，清除三百五十二分位距比練習成績 */
      if (window.__homepage622Qduoquinquagintatrecentvdc) {
        window.__homepage622Qduoquinquagintatrecentvdc(true);
      }
      /* homepage-round622：三百五十二分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F415", "開關課堂三百五十二分位距比（大圖依 x 分低半與高半，各算三百五十二分位距散布（組內殘差排好後 P99.716 減 P0.284，只看中間三百五十二分之三百五十），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「三百五十二分位距」）"],
      ["Shift+Ctrl+Alt+F415", "清除三百五十二分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "unquinquagintatrecentvdc-toggle") {
      /* homepage-round621：面板已關閉，開關課堂三百五十一分位距比 */
      if (window.__homepage621Qunquinquagintatrecentvdc) {
        window.__homepage621Qunquinquagintatrecentvdc(false);
      }
    } else if (action === "unquinquagintatrecentvdc-clear") {
      /* homepage-round621：面板已關閉，清除三百五十一分位距比練習成績 */
      if (window.__homepage621Qunquinquagintatrecentvdc) {
        window.__homepage621Qunquinquagintatrecentvdc(true);
      }
      /* homepage-round621：三百五十一分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F414", "開關課堂三百五十一分位距比（大圖依 x 分低半與高半，各算三百五十一分位距散布（組內殘差排好後 P99.715 減 P0.285，只看中間三百五十一分之三百四十九），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「三百五十一分位距」）"],
      ["Shift+Ctrl+Alt+F414", "清除三百五十一分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "quinquagintatrecentvdc-toggle") {
      /* homepage-round620：面板已關閉，開關課堂三百五十分位距比 */
      if (window.__homepage620Qquinquagintatrecentvdc) {
        window.__homepage620Qquinquagintatrecentvdc(false);
      }
    } else if (action === "quinquagintatrecentvdc-clear") {
      /* homepage-round620：面板已關閉，清除三百五十分位距比練習成績 */
      if (window.__homepage620Qquinquagintatrecentvdc) {
        window.__homepage620Qquinquagintatrecentvdc(true);
      }
      /* homepage-round620：三百五十分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F413", "開關課堂三百五十分位距比（大圖依 x 分低半與高半，各算三百五十分位距散布（組內殘差排好後 P99.714 減 P0.286，只看中間三百五十分之三百四十八），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「三百五十分位距」）"],
      ["Shift+Ctrl+Alt+F413", "清除三百五十分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "novemquadragintatrecentvdc-toggle") {
      /* homepage-round619：面板已關閉，開關課堂三百四十九分位距比 */
      if (window.__homepage619Qnovemquadragintatrecentvdc) {
        window.__homepage619Qnovemquadragintatrecentvdc(false);
      }
    } else if (action === "novemquadragintatrecentvdc-clear") {
      /* homepage-round619：面板已關閉，清除三百四十九分位距比練習成績 */
      if (window.__homepage619Qnovemquadragintatrecentvdc) {
        window.__homepage619Qnovemquadragintatrecentvdc(true);
      }
      /* homepage-round619：三百四十九分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F412", "開關課堂三百四十九分位距比（大圖依 x 分低半與高半，各算三百四十九分位距散布（組內殘差排好後 P99.713 減 P0.287，只看中間三百四十九分之三百四十七），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「三百四十九分位距」）"],
      ["Shift+Ctrl+Alt+F412", "清除三百四十九分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "octoquadragintatrecentvdc-toggle") {
      /* homepage-round618：面板已關閉，開關課堂三百四十八分位距比 */
      if (window.__homepage618Qoctoquadragintatrecentvdc) {
        window.__homepage618Qoctoquadragintatrecentvdc(false);
      }
    } else if (action === "octoquadragintatrecentvdc-clear") {
      /* homepage-round618：面板已關閉，清除三百四十八分位距比練習成績 */
      if (window.__homepage618Qoctoquadragintatrecentvdc) {
        window.__homepage618Qoctoquadragintatrecentvdc(true);
      }
      /* homepage-round618：三百四十八分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F411", "開關課堂三百四十八分位距比（大圖依 x 分低半與高半，各算三百四十八分位距散布（組內殘差排好後 P99.713 減 P0.287，只看中間三百四十八分之三百四十六），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「三百四十八分位距」）"],
      ["Shift+Ctrl+Alt+F411", "清除三百四十八分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "septemquadragintatrecentvdc-toggle") {
      /* homepage-round617：面板已關閉，開關課堂三百四十七分位距比 */
      if (window.__homepage617Qseptemquadragintatrecentvdc) {
        window.__homepage617Qseptemquadragintatrecentvdc(false);
      }
    } else if (action === "septemquadragintatrecentvdc-clear") {
      /* homepage-round617：面板已關閉，清除三百四十七分位距比練習成績 */
      if (window.__homepage617Qseptemquadragintatrecentvdc) {
        window.__homepage617Qseptemquadragintatrecentvdc(true);
      }
      /* homepage-round617：三百四十七分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F410", "開關課堂三百四十七分位距比（大圖依 x 分低半與高半，各算三百四十七分位距散布（組內殘差排好後 P99.712 減 P0.288，只看中間三百四十七分之三百四十五），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「三百四十七分位距」）"],
      ["Shift+Ctrl+Alt+F410", "清除三百四十七分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "sexquadragintatrecentvdc-toggle") {
      /* homepage-round616：面板已關閉，開關課堂三百四十六分位距比 */
      if (window.__homepage616Qsexquadragintatrecentvdc) {
        window.__homepage616Qsexquadragintatrecentvdc(false);
      }
    } else if (action === "sexquadragintatrecentvdc-clear") {
      /* homepage-round616：面板已關閉，清除三百四十六分位距比練習成績 */
      if (window.__homepage616Qsexquadragintatrecentvdc) {
        window.__homepage616Qsexquadragintatrecentvdc(true);
      }
      /* homepage-round616：三百四十六分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F409", "開關課堂三百四十六分位距比（大圖依 x 分低半與高半，各算三百四十六分位距散布（組內殘差排好後 P99.711 減 P0.289，只看中間三百四十六分之三百四十四），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「三百四十六分位距」）"],
      ["Shift+Ctrl+Alt+F409", "清除三百四十六分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "quinquequadragintatrecentvdc-toggle") {
      /* homepage-round615：面板已關閉，開關課堂三百四十五分位距比 */
      if (window.__homepage615Qquinquequadragintatrecentvdc) {
        window.__homepage615Qquinquequadragintatrecentvdc(false);
      }
    } else if (action === "quinquequadragintatrecentvdc-clear") {
      /* homepage-round615：面板已關閉，清除三百四十五分位距比練習成績 */
      if (window.__homepage615Qquinquequadragintatrecentvdc) {
        window.__homepage615Qquinquequadragintatrecentvdc(true);
      }
      /* homepage-round615：三百四十五分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F408", "開關課堂三百四十五分位距比（大圖依 x 分低半與高半，各算三百四十五分位距散布（組內殘差排好後 P99.710 減 P0.290，只看中間三百四十五分之三百四十三），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「三百四十五分位距」）"],
      ["Shift+Ctrl+Alt+F408", "清除三百四十五分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "quattuorquadragintatrecentvdc-toggle") {
      /* homepage-round614：面板已關閉，開關課堂三百四十四分位距比 */
      if (window.__homepage614Qquattuorquadragintatrecentvdc) {
        window.__homepage614Qquattuorquadragintatrecentvdc(false);
      }
    } else if (action === "quattuorquadragintatrecentvdc-clear") {
      /* homepage-round614：面板已關閉，清除三百四十四分位距比練習成績 */
      if (window.__homepage614Qquattuorquadragintatrecentvdc) {
        window.__homepage614Qquattuorquadragintatrecentvdc(true);
      }
      /* homepage-round614：三百四十四分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F407", "開關課堂三百四十四分位距比（大圖依 x 分低半與高半，各算三百四十四分位距散布（組內殘差排好後 P99.709 減 P0.291，只看中間三百四十四分之三百四十二），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「三百四十四分位距」）"],
      ["Shift+Ctrl+Alt+F407", "清除三百四十四分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "triquadragintatrecentvdc-toggle") {
      /* homepage-round613：面板已關閉，開關課堂三百四十三分位距比 */
      if (window.__homepage613Qtriquadragintatrecentvdc) {
        window.__homepage613Qtriquadragintatrecentvdc(false);
      }
    } else if (action === "triquadragintatrecentvdc-clear") {
      /* homepage-round613：面板已關閉，清除三百四十三分位距比練習成績 */
      if (window.__homepage613Qtriquadragintatrecentvdc) {
        window.__homepage613Qtriquadragintatrecentvdc(true);
      }
      /* homepage-round613：三百四十三分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F406", "開關課堂三百四十三分位距比（大圖依 x 分低半與高半，各算三百四十三分位距散布（組內殘差排好後 P99.708 減 P0.292，只看中間三百四十三分之三百四十一），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「三百四十三分位距」）"],
      ["Shift+Ctrl+Alt+F406", "清除三百四十三分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "duoquadragintatrecentvdc-toggle") {
      /* homepage-round612：面板已關閉，開關課堂三百四十二分位距比 */
      if (window.__homepage612Qduoquadragintatrecentvdc) {
        window.__homepage612Qduoquadragintatrecentvdc(false);
      }
    } else if (action === "duoquadragintatrecentvdc-clear") {
      /* homepage-round612：面板已關閉，清除三百四十二分位距比練習成績 */
      if (window.__homepage612Qduoquadragintatrecentvdc) {
        window.__homepage612Qduoquadragintatrecentvdc(true);
      }
      /* homepage-round612：三百四十二分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F405", "開關課堂三百四十二分位距比（大圖依 x 分低半與高半，各算三百四十二分位距散布（組內殘差排好後 P99.708 減 P0.292，只看中間三百四十二分之三百四十），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「三百四十二分位距」）"],
      ["Shift+Ctrl+Alt+F405", "清除三百四十二分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "unquadragintatrecentvdc-toggle") {
      /* homepage-round611：面板已關閉，開關課堂三百四十一分位距比 */
      if (window.__homepage611Qunquadragintatrecentvdc) {
        window.__homepage611Qunquadragintatrecentvdc(false);
      }
    } else if (action === "unquadragintatrecentvdc-clear") {
      /* homepage-round611：面板已關閉，清除三百四十一分位距比練習成績 */
      if (window.__homepage611Qunquadragintatrecentvdc) {
        window.__homepage611Qunquadragintatrecentvdc(true);
      }
      /* homepage-round611：三百四十一分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F404", "開關課堂三百四十一分位距比（大圖依 x 分低半與高半，各算三百四十一分位距散布（組內殘差排好後 P99.707 減 P0.293，只看中間三百四十一分之三百三十九），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「三百四十一分位距」）"],
      ["Shift+Ctrl+Alt+F404", "清除三百四十一分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "quadragintatrecentvdc-toggle") {
      /* homepage-round610：面板已關閉，開關課堂三百四十分位距比 */
      if (window.__homepage610Qquadragintatrecentvdc) {
        window.__homepage610Qquadragintatrecentvdc(false);
      }
    } else if (action === "quadragintatrecentvdc-clear") {
      /* homepage-round610：面板已關閉，清除三百四十分位距比練習成績 */
      if (window.__homepage610Qquadragintatrecentvdc) {
        window.__homepage610Qquadragintatrecentvdc(true);
      }
      /* homepage-round610：三百四十分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F403", "開關課堂三百四十分位距比（大圖依 x 分低半與高半，各算三百四十分位距散布（組內殘差排好後 P99.706 減 P0.294，只看中間三百四十分之三百三十八），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「三百四十分位距」）"],
      ["Shift+Ctrl+Alt+F403", "清除三百四十分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "novemtrigintatrecentvdc-toggle") {
      /* homepage-round609：面板已關閉，開關課堂三百三十九分位距比 */
      if (window.__homepage609Qnovemtrigintatrecentvdc) {
        window.__homepage609Qnovemtrigintatrecentvdc(false);
      }
    } else if (action === "novemtrigintatrecentvdc-clear") {
      /* homepage-round609：面板已關閉，清除三百三十九分位距比練習成績 */
      if (window.__homepage609Qnovemtrigintatrecentvdc) {
        window.__homepage609Qnovemtrigintatrecentvdc(true);
      }
      /* homepage-round609：三百三十九分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F402", "開關課堂三百三十九分位距比（大圖依 x 分低半與高半，各算三百三十九分位距散布（組內殘差排好後 P99.705 減 P0.295，只看中間三百三十九分之三百三十七），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「三百三十九分位距」）"],
      ["Shift+Ctrl+Alt+F402", "清除三百三十九分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "octotrigintatrecentvdc-toggle") {
      /* homepage-round608：面板已關閉，開關課堂三百三十八分位距比 */
      if (window.__homepage608Qoctotrigintatrecentvdc) {
        window.__homepage608Qoctotrigintatrecentvdc(false);
      }
    } else if (action === "octotrigintatrecentvdc-clear") {
      /* homepage-round608：面板已關閉，清除三百三十八分位距比練習成績 */
      if (window.__homepage608Qoctotrigintatrecentvdc) {
        window.__homepage608Qoctotrigintatrecentvdc(true);
      }
      /* homepage-round608：三百三十八分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F401", "開關課堂三百三十八分位距比（大圖依 x 分低半與高半，各算三百三十八分位距散布（組內殘差排好後 P99.704 減 P0.296，只看中間三百三十八分之三百三十六），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「三百三十八分位距」）"],
      ["Shift+Ctrl+Alt+F401", "清除三百三十八分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "septemtrigintatrecentvdc-toggle") {
      /* homepage-round607：面板已關閉，開關課堂三百三十七分位距比 */
      if (window.__homepage607Qseptemtrigintatrecentvdc) {
        window.__homepage607Qseptemtrigintatrecentvdc(false);
      }
    } else if (action === "septemtrigintatrecentvdc-clear") {
      /* homepage-round607：面板已關閉，清除三百三十七分位距比練習成績 */
      if (window.__homepage607Qseptemtrigintatrecentvdc) {
        window.__homepage607Qseptemtrigintatrecentvdc(true);
      }
      /* homepage-round607：三百三十七分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F400", "開關課堂三百三十七分位距比（大圖依 x 分低半與高半，各算三百三十七分位距散布（組內殘差排好後 P99.703 減 P0.297，只看中間三百三十七分之三百三十五），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「三百三十七分位距」）"],
      ["Shift+Ctrl+Alt+F400", "清除三百三十七分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "sextrigintatrecentvdc-toggle") {
      /* homepage-round606：面板已關閉，開關課堂三百三十六分位距比 */
      if (window.__homepage606Qsextrigintatrecentvdc) {
        window.__homepage606Qsextrigintatrecentvdc(false);
      }
    } else if (action === "sextrigintatrecentvdc-clear") {
      /* homepage-round606：面板已關閉，清除三百三十六分位距比練習成績 */
      if (window.__homepage606Qsextrigintatrecentvdc) {
        window.__homepage606Qsextrigintatrecentvdc(true);
      }
      /* homepage-round606：三百三十六分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F399", "開關課堂三百三十六分位距比（大圖依 x 分低半與高半，各算三百三十六分位距散布（組內殘差排好後 P99.702 減 P0.298，只看中間三百三十六分之三百三十四），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「三百三十六分位距」）"],
      ["Shift+Ctrl+Alt+F399", "清除三百三十六分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "quinquetrigintatrecentvdc-toggle") {
      /* homepage-round605：面板已關閉，開關課堂三百三十五分位距比 */
      if (window.__homepage605Qquinquetrigintatrecentvdc) {
        window.__homepage605Qquinquetrigintatrecentvdc(false);
      }
    } else if (action === "quinquetrigintatrecentvdc-clear") {
      /* homepage-round605：面板已關閉，清除三百三十五分位距比練習成績 */
      if (window.__homepage605Qquinquetrigintatrecentvdc) {
        window.__homepage605Qquinquetrigintatrecentvdc(true);
      }
      /* homepage-round605：三百三十五分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F398", "開關課堂三百三十五分位距比（大圖依 x 分低半與高半，各算三百三十五分位距散布（組內殘差排好後 P99.701 減 P0.299，只看中間三百三十五分之三百三十三），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「三百三十五分位距」）"],
      ["Shift+Ctrl+Alt+F398", "清除三百三十五分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "quattuortrigintatrecentvdc-toggle") {
      /* homepage-round604：面板已關閉，開關課堂三百三十四分位距比 */
      if (window.__homepage604Qquattuortrigintatrecentvdc) {
        window.__homepage604Qquattuortrigintatrecentvdc(false);
      }
    } else if (action === "quattuortrigintatrecentvdc-clear") {
      /* homepage-round604：面板已關閉，清除三百三十四分位距比練習成績 */
      if (window.__homepage604Qquattuortrigintatrecentvdc) {
        window.__homepage604Qquattuortrigintatrecentvdc(true);
      }
      /* homepage-round604：三百三十四分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F397", "開關課堂三百三十四分位距比（大圖依 x 分低半與高半，各算三百三十四分位距散布（組內殘差排好後 P99.701 減 P0.299，只看中間三百三十四分之三百三十二），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「三百三十四分位距」）"],
      ["Shift+Ctrl+Alt+F397", "清除三百三十四分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "tretrigintatrecentvdc-toggle") {
      /* homepage-round603：面板已關閉，開關課堂三百三十三分位距比 */
      if (window.__homepage603Qtretrigintatrecentvdc) {
        window.__homepage603Qtretrigintatrecentvdc(false);
      }
    } else if (action === "tretrigintatrecentvdc-clear") {
      /* homepage-round603：面板已關閉，清除三百三十三分位距比練習成績 */
      if (window.__homepage603Qtretrigintatrecentvdc) {
        window.__homepage603Qtretrigintatrecentvdc(true);
      }
      /* homepage-round603：三百三十三分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F396", "開關課堂三百三十三分位距比（大圖依 x 分低半與高半，各算三百三十三分位距散布（組內殘差排好後 P99.700 減 P0.300，只看中間三百三十三分之三百三十一），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「三百三十三分位距」）"],
      ["Shift+Ctrl+Alt+F396", "清除三百三十三分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "duotrigintatrecentvdc-toggle") {
      /* homepage-round602：面板已關閉，開關課堂三百三十二分位距比 */
      if (window.__homepage602Qduotrigintatrecentvdc) {
        window.__homepage602Qduotrigintatrecentvdc(false);
      }
    } else if (action === "duotrigintatrecentvdc-clear") {
      /* homepage-round602：面板已關閉，清除三百三十二分位距比練習成績 */
      if (window.__homepage602Qduotrigintatrecentvdc) {
        window.__homepage602Qduotrigintatrecentvdc(true);
      }
      /* homepage-round602：三百三十二分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F395", "開關課堂三百三十二分位距比（大圖依 x 分低半與高半，各算三百三十二分位距散布（組內殘差排好後 P99.699 減 P0.301，只看中間三百三十二分之三百三十），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「三百三十二分位距」）"],
      ["Shift+Ctrl+Alt+F395", "清除三百三十二分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "untrigintatrecentvdc-toggle") {
      /* homepage-round601：面板已關閉，開關課堂三百三十一分位距比 */
      if (window.__homepage601Quntrigintatrecentvdc) {
        window.__homepage601Quntrigintatrecentvdc(false);
      }
    } else if (action === "untrigintatrecentvdc-clear") {
      /* homepage-round601：面板已關閉，清除三百三十一分位距比練習成績 */
      if (window.__homepage601Quntrigintatrecentvdc) {
        window.__homepage601Quntrigintatrecentvdc(true);
      }
      /* homepage-round601：三百三十一分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F394", "開關課堂三百三十一分位距比（大圖依 x 分低半與高半，各算三百三十一分位距散布（組內殘差排好後 P99.698 減 P0.302，只看中間三百三十一分之三百二十九），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「三百三十一分位距」）"],
      ["Shift+Ctrl+Alt+F394", "清除三百三十一分位距比練習成績（按兩次確認，Esc 關閉）"],
    } else if (action === "trigintatrecentvdc-toggle") {
      /* homepage-round600：面板已關閉，開關課堂三百三十分位距比 */
      if (window.__homepage600Qtrigintatrecentvdc) {
        window.__homepage600Qtrigintatrecentvdc(false);
      }
    } else if (action === "trigintatrecentvdc-clear") {
      /* homepage-round600：面板已關閉，清除三百三十分位距比練習成績 */
      if (window.__homepage600Qtrigintatrecentvdc) {
        window.__homepage600Qtrigintatrecentvdc(true);
      }
      /* homepage-round600：三百三十分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F393", "開關課堂三百三十分位距比（大圖依 x 分低半與高半，各算三百三十分位距散布（組內殘差排好後 P99.697 減 P0.303，只看中間三百三十分之三百二十八），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「三百三十分位距」）"],
      ["Shift+Ctrl+Alt+F393", "清除三百三十分位距比練習成績（按兩次確認，Esc 關閉）"],
      /* homepage-round408：面板已關閉，開關課堂一百三十八分位距比 */
      if (window.__homepage408Qoctotriginticentvdc) {
        window.__homepage408Qoctotriginticentvdc(false);
      }
    } else if (action === "octotriginticentvdc-clear") {
      /* homepage-round408：面板已關閉，清除一百三十八分位距比練習成績 */
      if (window.__homepage408Qoctotriginticentvdc) {
        window.__homepage408Qoctotriginticentvdc(true);
      }
    } else if (action === "septentriginticentvdc-toggle") {
      /* homepage-round408：一百三十八分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F201", "開關課堂一百三十八分位距比（大圖依 x 分低半與高半，各算一百三十八分位距散布（組內殘差排好後 P99.28 減 P0.72，只看中間一百三十八分之一百三十六），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「一百三十八分位距」）"],
      ["Shift+Ctrl+Alt+F201", "清除一百三十八分位距比練習成績（按兩次確認，Esc 關閉）"],
      /* homepage-round407：面板已關閉，開關課堂一百三十七分位距比 */
      if (window.__homepage407Qseptentriginticentvdc) {
        window.__homepage407Qseptentriginticentvdc(false);
      }
    } else if (action === "septentriginticentvdc-clear") {
      /* homepage-round407：面板已關閉，清除一百三十七分位距比練習成績 */
      if (window.__homepage407Qseptentriginticentvdc) {
        window.__homepage407Qseptentriginticentvdc(true);
      }
    } else if (action === "sextriginticentvdc-toggle") {
      /* homepage-round407：一百三十七分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F200", "開關課堂一百三十七分位距比（大圖依 x 分低半與高半，各算一百三十七分位距散布（組內殘差排好後 P99.27 減 P0.73，只看中間一百三十七分之一百三十五），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「一百三十七分位距」）"],
      ["Shift+Ctrl+Alt+F200", "清除一百三十七分位距比練習成績（按兩次確認，Esc 關閉）"],
      /* homepage-round406：面板已關閉，開關課堂一百三十六分位距比 */
      if (window.__homepage406Qsextriginticentvdc) {
        window.__homepage406Qsextriginticentvdc(false);
      }
    } else if (action === "sextriginticentvdc-clear") {
      /* homepage-round406：面板已關閉，清除一百三十六分位距比練習成績 */
      if (window.__homepage406Qsextriginticentvdc) {
        window.__homepage406Qsextriginticentvdc(true);
      }
    } else if (action === "quinquetriginticentvdc-toggle") {
      /* homepage-round406：一百三十六分位距比快捷鍵列入總覽 */
      ["Ctrl+Alt+F199", "開關課堂一百三十六分位距比（大圖依 x 分低半與高半，各算一百三十六分位距散布（組內殘差排好後 P99.26 減 P0.74，只看中間一百三十六分之一百三十四），比值 R＝高半／低半，p 小於 0.05 才說散布明顯不同，可改數字、出題練習；也可從指令面板搜「一百三十六分位距」）"],
      ["Shift+Ctrl+Alt+F199", "清除一百三十六分位距比練習成績（按兩次確認，Esc 關閉）"],
      /* homepage-round405：面板已關閉，開關課堂一百三十五分位距比 */
      if (window.__homepage405Qquinquetriginticentvdc) {
        window.__homepage405Qquinquetriginticentvdc(false);
      }
    } else if (action === "quinquetriginticentvdc-clear") {
      /* homepage-round405：面板已關閉，清除一百三十五分位距比練習成績 */
      if (window.__homepage405Qquinquetriginticentvdc) {
        window.__homepage405Qquinquetriginticentvdc(true);
      }
    } else if (action === "quattuortriginticentvdc-toggle") {
      /* homepage-round404：面板已關閉，開關課堂一百三十四分位距比 */
      if (window.__homepage404Qquattuortriginticentvdc) {
        window.__homepage404Qquattuortriginticentvdc(false);
      }
    } else if (action === "quattuortriginticentvdc-clear") {
      /* homepage-round404：面板已關閉，清除一百三十四分位距比練習成績 */
      if (window.__homepage404Qquattuortriginticentvdc) {
        window.__homepage404Qquattuortriginticentvdc(true);
      }
    } else if (action === "triginticentvdc-toggle") {
    } else if (action === "tretriginticentvdc-toggle") {
      /* homepage-round403：面板已關閉，開關課堂一百三十三分位距比 */
      if (window.__homepage403Qtretriginticentvdc) {
        window.__homepage403Qtretriginticentvdc(false);
      }
    } else if (action === "tretriginticentvdc-clear") {
      /* homepage-round403：面板已關閉，清除一百三十三分位距比練習成績 */
      if (window.__homepage403Qtretriginticentvdc) {
        window.__homepage403Qtretriginticentvdc(true);
      }
    } else if (action === "triginticentvdc-toggle") {
    } else if (action === "duotriginticentvdc-toggle") {
      /* homepage-round402：面板已關閉，開關課堂一百三十二分位距比 */
      if (window.__homepage402Qduotriginticentvdc) {
        window.__homepage402Qduotriginticentvdc(false);
      }
    } else if (action === "duotriginticentvdc-clear") {
      /* homepage-round402：面板已關閉，清除一百三十二分位距比練習成績 */
      if (window.__homepage402Qduotriginticentvdc) {
        window.__homepage402Qduotriginticentvdc(true);
      }
    } else if (action === "triginticentvdc-toggle") {
    } else if (action === "untriginticentvdc-toggle") {
      /* homepage-round401：面板已關閉，開關課堂一百三十一分位距比 */
      if (window.__homepage401Quntriginticentvdc) {
        window.__homepage401Quntriginticentvdc(false);
      }
    } else if (action === "untriginticentvdc-clear") {
      /* homepage-round401：面板已關閉，清除一百三十一分位距比練習成績 */
      if (window.__homepage401Quntriginticentvdc) {
        window.__homepage401Quntriginticentvdc(true);
      }
    } else if (action === "triginticentvdc-toggle") {
      /* homepage-round400：面板已關閉，開關課堂一百三十分位距比 */
      if (window.__homepage400Qtriginticentvdc) {
        window.__homepage400Qtriginticentvdc(false);
      }
    } else if (action === "triginticentvdc-clear") {
      /* homepage-round400：面板已關閉，清除一百三十分位距比練習成績 */
      if (window.__homepage400Qtriginticentvdc) {
        window.__homepage400Qtriginticentvdc(true);
      }
    } else if (action === "octoviginticentvdc-toggle") {
      /* homepage-round398：面板已關閉，開關課堂一百二十八分位距比 */
      if (window.__homepage398Qoctoviginticentvdc) {
        window.__homepage398Qoctoviginticentvdc(false);
      }
    } else if (action === "octoviginticentvdc-clear") {
      /* homepage-round398：面板已關閉，清除一百二十八分位距比練習成績 */
      if (window.__homepage398Qoctoviginticentvdc) {
        window.__homepage398Qoctoviginticentvdc(true);
      }
    } else if (action === "novemdecentvdc-toggle") {
      /* homepage-round389：面板已關閉，開關課堂一百一十九分位距比 */
      if (window.__homepage389Qnovemdecentvdc) {
        window.__homepage389Qnovemdecentvdc(false);
      }
    } else if (action === "novemdecentvdc-clear") {
      /* homepage-round389：面板已關閉，清除一百一十九分位距比練習成績 */
      if (window.__homepage389Qnovemdecentvdc) {
        window.__homepage389Qnovemdecentvdc(true);
      }
    } else if (action === "svdc-toggle") {
      /* homepage-round297：面板已關閉，開關課堂二十六分位距比 */
      if (window.__homepage297Svdc) {
        window.__homepage297Svdc(false);
      }
    } else if (action === "svdc-clear") {
      /* homepage-round297：面板已關閉，清除二十六分位距比練習成績 */
      if (window.__homepage297Svdc) {
        window.__homepage297Svdc(true);
      }
    } else if (action === "qivdc-toggle") {
      /* homepage-round296：面板已關閉，開關課堂二十五分位距比 */
      if (window.__homepage296Qivdc) {
        window.__homepage296Qivdc(false);
      }
    } else if (action === "qivdc-clear") {
      /* homepage-round296：面板已關閉，清除二十五分位距比練習成績 */
      if (window.__homepage296Qivdc) {
        window.__homepage296Qivdc(true);
      }
    } else if (action === "dvdc-toggle") {
      /* homepage-round293：面板已關閉，開關課堂二十二分位距比 */
      if (window.__homepage293Udvdc) {
        window.__homepage293Udvdc(false);
      }
    } else if (action === "dvdc-clear") {
      /* homepage-round293：面板已關閉，清除二十二分位距比練習成績 */
      if (window.__homepage293Udvdc) {
        window.__homepage293Udvdc(true);
      }
    } else if (action === "uvdc-toggle") {
      /* homepage-round292：面板已關閉，開關課堂二十一分位距比 */
      if (window.__homepage292Uuvdc) {
        window.__homepage292Uuvdc(false);
      }
    } else if (action === "uvdc-clear") {
      /* homepage-round292：面板已關閉，清除二十一分位距比練習成績 */
      if (window.__homepage292Uuvdc) {
        window.__homepage292Uuvdc(true);
      }
    } else if (action === "ndc-toggle") {
      /* homepage-round290：面板已關閉，開關課堂十九分位距比 */
      if (window.__homepage290Ndc) {
        window.__homepage290Ndc(false);
      }
    } else if (action === "ndc-clear") {
      /* homepage-round290：面板已關閉，清除十九分位距比練習成績 */
      if (window.__homepage290Ndc) {
        window.__homepage290Ndc(true);
      }
    } else if (action === "odc-toggle") {
      /* homepage-round289：面板已關閉，開關課堂十八分位距比 */
      if (window.__homepage289Odc) {
        window.__homepage289Odc(false);
      }
    } else if (action === "odc-clear") {
      /* homepage-round289：面板已關閉，清除十八分位距比練習成績 */
      if (window.__homepage289Odc) {
        window.__homepage289Odc(true);
      }
    } else if (action === "spdc-toggle") {
      /* homepage-round288：面板已關閉，開關課堂十七分位距比 */
      if (window.__homepage288Spdc) {
        window.__homepage288Spdc(false);
      }
    } else if (action === "spdc-clear") {
      /* homepage-round288：面板已關閉，清除十七分位距比練習成績 */
      if (window.__homepage288Spdc) {
        window.__homepage288Spdc(true);
      }
    } else if (action === "sdc-toggle") {
      /* homepage-round287：面板已關閉，開關課堂十六分位距比 */
      if (window.__homepage287Sdc) {
        window.__homepage287Sdc(false);
      }
    } else if (action === "sdc-clear") {
      /* homepage-round287：面板已關閉，清除十六分位距比練習成績 */
      if (window.__homepage287Sdc) {
        window.__homepage287Sdc(true);
      }
    } else if (action === "qdc-toggle") {
      /* homepage-round286：面板已關閉，開關課堂十五分位距比 */
      if (window.__homepage286Qdc) {
        window.__homepage286Qdc(false);
      }
    } else if (action === "qdc-clear") {
      /* homepage-round286：面板已關閉，清除十五分位距比練習成績 */
      if (window.__homepage286Qdc) {
        window.__homepage286Qdc(true);
      }
    } else if (action === "tet-toggle") {
      /* homepage-round285：面板已關閉，開關課堂十四分位距比 */
      if (window.__homepage285Tet) {
        window.__homepage285Tet(false);
      }
    } else if (action === "tet-clear") {
      /* homepage-round285：面板已關閉，清除十四分位距比練習成績 */
      if (window.__homepage285Tet) {
        window.__homepage285Tet(true);
      }
    } else if (action === "trd-toggle") {
      /* homepage-round284：面板已關閉，開關課堂十三分位距比 */
      if (window.__homepage284Trd) {
        window.__homepage284Trd(false);
      }
    } else if (action === "trd-clear") {
      /* homepage-round284：面板已關閉，清除十三分位距比練習成績 */
      if (window.__homepage284Trd) {
        window.__homepage284Trd(true);
      }
    } else if (action === "duo-toggle") {
      /* homepage-round283：面板已關閉，開關課堂十二分位距比 */
      if (window.__homepage283Duo) {
        window.__homepage283Duo(false);
      }
    } else if (action === "duo-clear") {
      /* homepage-round283：面板已關閉，清除十二分位距比練習成績 */
      if (window.__homepage283Duo) {
        window.__homepage283Duo(true);
      }
    } else if (action === "und-toggle") {
      /* homepage-round282：面板已關閉，開關課堂十一分位距比 */
      if (window.__homepage282Und) {
        window.__homepage282Und(false);
      }
    } else if (action === "und-clear") {
      /* homepage-round282：面板已關閉，清除十一分位距比練習成績 */
      if (window.__homepage282Und) {
        window.__homepage282Und(true);
      }
    } else if (action === "non-toggle") {
      /* homepage-round281：面板已關閉，開關課堂九分位距比 */
      if (window.__homepage281Non) {
        window.__homepage281Non(false);
      }
    } else if (action === "non-clear") {
      /* homepage-round281：面板已關閉，清除九分位距比練習成績 */
      if (window.__homepage281Non) {
        window.__homepage281Non(true);
      }
    } else if (action === "sep-toggle") {
      /* homepage-round280：面板已關閉，開關課堂七分位距比 */
      if (window.__homepage280Sep) {
        window.__homepage280Sep(false);
      }
    } else if (action === "sep-clear") {
      /* homepage-round280：面板已關閉，清除七分位距比練習成績 */
      if (window.__homepage280Sep) {
        window.__homepage280Sep(true);
      }
    } else if (action === "sex-toggle") {
      /* homepage-round279：面板已關閉，開關課堂六分位距比 */
      if (window.__homepage279Sex) {
        window.__homepage279Sex(false);
      }
    } else if (action === "sex-clear") {
      /* homepage-round279：面板已關閉，清除六分位距比練習成績 */
      if (window.__homepage279Sex) {
        window.__homepage279Sex(true);
      }
    } else if (action === "qui-toggle") {
      /* homepage-round278：面板已關閉，開關課堂五分位距比 */
      if (window.__homepage278Qui) {
        window.__homepage278Qui(false);
      }
    } else if (action === "qui-clear") {
      /* homepage-round278：面板已關閉，清除五分位距比練習成績 */
      if (window.__homepage278Qui) {
        window.__homepage278Qui(true);
      }
    } else if (action === "ter-toggle") {
      /* homepage-round277：面板已關閉，開關課堂三分位距比 */
      if (window.__homepage277Ter) {
        window.__homepage277Ter(false);
      }
    } else if (action === "ter-clear") {
      /* homepage-round277：面板已關閉，清除三分位距比練習成績 */
      if (window.__homepage277Ter) {
        window.__homepage277Ter(true);
      }
    } else if (action === "otr-toggle") {
      /* homepage-round276：面板已關閉，開關課堂八分位距比 */
      if (window.__homepage276Otr) {
        window.__homepage276Otr(false);
      }
    } else if (action === "otr-clear") {
      /* homepage-round276：面板已關閉，清除八分位距比練習成績 */
      if (window.__homepage276Otr) {
        window.__homepage276Otr(true);
      }
    } else if (action === "npr-toggle") {
      /* homepage-round275：面板已關閉，開關課堂九成八百分位距比 */
      if (window.__homepage275Npr) {
        window.__homepage275Npr(false);
      }
    } else if (action === "npr-clear") {
      /* homepage-round275：面板已關閉，清除九成八百分位距比練習成績 */
      if (window.__homepage275Npr) {
        window.__homepage275Npr(true);
      }
    } else if (action === "fpr-toggle") {
      /* homepage-round274：面板已關閉，開關課堂九成五百分位距比 */
      if (window.__homepage274Fpr) {
        window.__homepage274Fpr(false);
      }
    } else if (action === "fpr-clear") {
      /* homepage-round274：面板已關閉，清除九成五百分位距比練習成績 */
      if (window.__homepage274Fpr) {
        window.__homepage274Fpr(true);
      }
    } else if (action === "ipr-toggle") {
      /* homepage-round273：面板已關閉，開關課堂百分位距比 */
      if (window.__homepage273Ipr) {
        window.__homepage273Ipr(false);
      }
    } else if (action === "ipr-clear") {
      /* homepage-round273：面板已關閉，清除百分位距比練習成績 */
      if (window.__homepage273Ipr) {
        window.__homepage273Ipr(true);
      }
    } else if (action === "idr-toggle") {
      /* homepage-round272：面板已關閉，開關課堂十分位距比 */
      if (window.__homepage272Idr) {
        window.__homepage272Idr(false);
      }
    } else if (action === "idr-clear") {
      /* homepage-round272：面板已關閉，清除十分位距比練習成績 */
      if (window.__homepage272Idr) {
        window.__homepage272Idr(true);
      }
    } else if (action === "iqr-toggle") {
      /* homepage-round271：面板已關閉，開關課堂四分位距比 */
      if (window.__homepage271Iqr) {
        window.__homepage271Iqr(false);
      }
    } else if (action === "iqr-clear") {
      /* homepage-round271：面板已關閉，清除四分位距比練習成績 */
      if (window.__homepage271Iqr) {
        window.__homepage271Iqr(true);
      }
    } else if (action === "sdr-toggle") {
      /* homepage-round270：面板已關閉，開關課堂標準差比 */
      if (window.__homepage270Sdr) {
        window.__homepage270Sdr(false);
      }
    } else if (action === "sdr-clear") {
      /* homepage-round270：面板已關閉，清除標準差比練習成績 */
      if (window.__homepage270Sdr) {
        window.__homepage270Sdr(true);
      }
    } else if (action === "rng-toggle") {
      /* homepage-round269：面板已關閉，開關課堂極差比 */
      if (window.__homepage269Rng) {
        window.__homepage269Rng(false);
      }
    } else if (action === "rng-clear") {
      /* homepage-round269：面板已關閉，清除極差比練習成績 */
      if (window.__homepage269Rng) {
        window.__homepage269Rng(true);
      }
    } else if (action === "aad-toggle") {
      /* homepage-round268：面板已關閉，開關課堂平均絕對偏差比（AAD 估計） */
      if (window.__homepage268Aad) {
        window.__homepage268Aad(false);
      }
    } else if (action === "aad-clear") {
      /* homepage-round268：面板已關閉，清除平均絕對偏差比（AAD 估計）練習成績 */
      if (window.__homepage268Aad) {
        window.__homepage268Aad(true);
      }
    } else if (action === "shamos-toggle") {
      /* homepage-round267：面板已關閉，開關課堂配對距離中位數比（Shamos 估計） */
      if (window.__homepage267Shamos) {
        window.__homepage267Shamos(false);
      }
    } else if (action === "shamos-clear") {
      /* homepage-round267：面板已關閉，清除配對距離中位數比（Shamos 估計）練習成績 */
      if (window.__homepage267Shamos) {
        window.__homepage267Shamos(true);
      }
    } else if (action === "mad-toggle") {
      /* homepage-round266：面板已關閉，開關課堂中位數絕對偏差比（MAD 估計） */
      if (window.__homepage266Mad) {
        window.__homepage266Mad(false);
      }
    } else if (action === "mad-clear") {
      /* homepage-round266：面板已關閉，清除中位數絕對偏差比（MAD 估計）練習成績 */
      if (window.__homepage266Mad) {
        window.__homepage266Mad(true);
      }
    } else if (action === "sn-toggle") {
      /* homepage-round265：面板已關閉，開關課堂雙中位數散布比（Sn 估計） */
      if (window.__homepage265Sn) {
        window.__homepage265Sn(false);
      }
    } else if (action === "sn-clear") {
      /* homepage-round265：面板已關閉，清除雙中位數散布比（Sn 估計）練習成績 */
      if (window.__homepage265Sn) {
        window.__homepage265Sn(true);
      }
    } else if (action === "qn-toggle") {
      /* homepage-round264：面板已關閉，開關課堂穩健散布比（Qn 估計） */
      if (window.__homepage264Qn) {
        window.__homepage264Qn(false);
      }
    } else if (action === "qn-clear") {
      /* homepage-round264：面板已關閉，清除穩健散布比（Qn 估計）練習成績 */
      if (window.__homepage264Qn) {
        window.__homepage264Qn(true);
      }
    } else if (action === "gm-toggle") {
      /* homepage-round263：面板已關閉，開關課堂組內配對距離比（Gini 平均差） */
      if (window.__homepage263Gm) {
        window.__homepage263Gm(false);
      }
    } else if (action === "gm-clear") {
      /* homepage-round263：面板已關閉，清除組內配對距離比（Gini 平均差）練習成績 */
      if (window.__homepage263Gm) {
        window.__homepage263Gm(true);
      }
    } else if (action === "hl-toggle") {
      /* homepage-round262：面板已關閉，開關課堂位移估計（Hodges-Lehmann） */
      if (window.__homepage262Hl) {
        window.__homepage262Hl(false);
      }
    } else if (action === "hl-clear") {
      /* homepage-round262：面板已關閉，清除位移估計（Hodges-Lehmann）練習成績 */
      if (window.__homepage262Hl) {
        window.__homepage262Hl(true);
      }
    } else if (action === "bm-toggle") {
      /* homepage-round261：面板已關閉，開關課堂相對效應檢定（Brunner-Munzel） */
      if (window.__homepage261Bm) {
        window.__homepage261Bm(false);
      }
    } else if (action === "bm-clear") {
      /* homepage-round261：面板已關閉，清除相對效應檢定（Brunner-Munzel）練習成績 */
      if (window.__homepage261Bm) {
        window.__homepage261Bm(true);
      }    } else if (action === "ros-toggle") {
      /* homepage-round260：面板已關閉，開關課堂 Rosenbaum 極端個數檢定 */
      if (window.__homepage260Ros) {
        window.__homepage260Ros(false);
      }
    } else if (action === "ros-clear") {
      /* homepage-round260：面板已關閉，清除 Rosenbaum 極端個數檢定練習成績 */
      if (window.__homepage260Ros) {
        window.__homepage260Ros(true);
      }
    } else if (action === "mst-toggle") {
      /* homepage-round259：面板已關閉，開關課堂最小生成樹跨組邊檢定 */
      if (window.__homepage259Mst) {
        window.__homepage259Mst(false);
      }
    } else if (action === "mst-clear") {
      /* homepage-round259：面板已關閉，清除最小生成樹跨組邊檢定練習成績 */
      if (window.__homepage259Mst) {
        window.__homepage259Mst(true);
      }
    } else if (action === "nn-toggle") {
      /* homepage-round258：面板已關閉，開關課堂最近鄰同組檢定 */
      if (window.__homepage258Nn) {
        window.__homepage258Nn(false);
      }
    } else if (action === "nn-clear") {
      /* homepage-round258：面板已關閉，清除最近鄰同組檢定練習成績 */
      if (window.__homepage258Nn) {
        window.__homepage258Nn(true);
      }
    } else if (action === "mmd-toggle") {
      /* homepage-round257：面板已關閉，開關課堂 MMD 檢定 */
      if (window.__homepage257Mmd) {
        window.__homepage257Mmd(false);
      }
    } else if (action === "mmd-clear") {
      /* homepage-round257：面板已關閉，清除 MMD 檢定練習成績 */
      if (window.__homepage257Mmd) {
        window.__homepage257Mmd(true);
    } else if (action === "eng-toggle") {
      /* homepage-round256：面板已關閉，開關課堂能量距離檢定 */
      if (window.__homepage256Eng) {
        window.__homepage256Eng(false);
      }
    } else if (action === "eng-clear") {
      /* homepage-round256：面板已關閉，清除能量距離檢定練習成績 */
      if (window.__homepage256Eng) {
        window.__homepage256Eng(true);
      }
    } else if (action === "bws-toggle") {
      /* homepage-round255：面板已關閉，開關課堂 BWS 檢定 */
      if (window.__homepage255Bws) {
        window.__homepage255Bws(false);
      }
    } else if (action === "bws-clear") {
      /* homepage-round255：面板已關閉，清除 BWS 檢定練習成績 */
      if (window.__homepage255Bws) {
        window.__homepage255Bws(true);
      }
    } else if (action === "mo-toggle") {
      /* homepage-round254：面板已關閉，開關課堂 Moses 極端反應檢定 */
      if (window.__homepage254Mo) {
        window.__homepage254Mo(false);
      }
    } else if (action === "mo-clear") {
      /* homepage-round254：面板已關閉，清除 Moses 極端反應檢定練習成績 */
      if (window.__homepage254Mo) {
        window.__homepage254Mo(true);
      }
    } else if (action === "ww-toggle") {
      /* homepage-round253：面板已關閉，開關課堂 Wald-Wolfowitz 連串檢定 */
      if (window.__homepage253Ww) {
        window.__homepage253Ww(false);
      }
    } else if (action === "ww-clear") {
      /* homepage-round253：面板已關閉，清除 Wald-Wolfowitz 連串檢定練習成績 */
      if (window.__homepage253Ww) {
        window.__homepage253Ww(true);
      }
    } else if (action === "wat-toggle") {
      /* homepage-round252：面板已關閉，開關課堂 Watson U² 檢定 */
      if (window.__homepage252Wat) {
        window.__homepage252Wat(false);
      }
    } else if (action === "wat-clear") {
      /* homepage-round252：面板已關閉，清除 Watson U² 檢定練習成績 */
      if (window.__homepage252Wat) {
        window.__homepage252Wat(true);
      }
    } else if (action === "ad-toggle") {
      /* homepage-round251：面板已關閉，開關課堂 Anderson-Darling 檢定 */
      if (window.__homepage251Ad) {
        window.__homepage251Ad(false);
      }
    } else if (action === "ad-clear") {
      /* homepage-round251：面板已關閉，清除 Anderson-Darling 檢定練習成績 */
      if (window.__homepage251Ad) {
        window.__homepage251Ad(true);
      }
    } else if (action === "cvm-toggle") {
      /* homepage-round250：面板已關閉，開關課堂 Cramér-von Mises 檢定 */
      if (window.__homepage250Cvm) {
        window.__homepage250Cvm(false);
      }
    } else if (action === "cvm-clear") {
      /* homepage-round250：面板已關閉，清除 Cramér-von Mises 檢定練習成績 */
      if (window.__homepage250Cvm) {
        window.__homepage250Cvm(true);
      }
    } else if (action === "kp-toggle") {
      /* homepage-round249：面板已關閉，開關課堂 Kuiper 檢定 */
      if (window.__homepage249Kp) {
        window.__homepage249Kp(false);
      }
    } else if (action === "kp-clear") {
      /* homepage-round249：面板已關閉，清除 Kuiper 檢定練習成績 */
      if (window.__homepage249Kp) {
        window.__homepage249Kp(true);
      }
    } else if (action === "ks-toggle") {
      /* homepage-round248：面板已關閉，開關課堂 Kolmogorov-Smirnov 檢定 */
      if (window.__homepage248Ks) {
        window.__homepage248Ks(false);
      }
    } else if (action === "ks-clear") {
      /* homepage-round248：面板已關閉，清除 Kolmogorov-Smirnov 檢定練習成績 */
      if (window.__homepage248Ks) {
        window.__homepage248Ks(true);
      }
    } else if (action === "th-toggle") {
      /* homepage-round247：面板已關閉，開關課堂 Terry-Hoeffding 檢定 */
      if (window.__homepage247Th) {
        window.__homepage247Th(false);
      }
    } else if (action === "th-clear") {
      /* homepage-round247：面板已關閉，清除 Terry-Hoeffding 檢定練習成績 */
      if (window.__homepage247Th) {
        window.__homepage247Th(true);
      }
    } else if (action === "md-toggle") {
      /* homepage-round246：面板已關閉，開關課堂中位數檢定 */
      if (window.__homepage246Md) {
        window.__homepage246Md(false);
      }
    } else if (action === "md-clear") {
      /* homepage-round246：面板已關閉，清除中位數檢定練習成績 */
      if (window.__homepage246Md) {
        window.__homepage246Md(true);
      }
    } else if (action === "mw-toggle") {
      /* homepage-round245：面板已關閉，開關課堂 Wilcoxon 名次和檢定 */
      if (window.__homepage245Mw) {
        window.__homepage245Mw(false);
      }
    } else if (action === "mw-clear") {
      /* homepage-round245：面板已關閉，清除 Wilcoxon 名次和檢定練習成績 */
      if (window.__homepage245Mw) {
        window.__homepage245Mw(true);
      }
    } else if (action === "sv-toggle") {
      /* homepage-round244：面板已關閉，開關課堂 Savage 指數分數檢定 */
      if (window.__homepage244Sv) {
        window.__homepage244Sv(false);
      }
    } else if (action === "sv-clear") {
      /* homepage-round244：面板已關閉，清除 Savage 指數分數檢定練習成績 */
      if (window.__homepage244Sv) {
        window.__homepage244Sv(true);
      }
    } else if (action === "vw-toggle") {
      /* homepage-round243：面板已關閉，開關課堂 van der Waerden 常態分數檢定 */
      if (window.__homepage243Vw) {
        window.__homepage243Vw(false);
      }
    } else if (action === "vw-clear") {
      /* homepage-round243：面板已關閉，清除 van der Waerden 常態分數檢定練習成績 */
      if (window.__homepage243Vw) {
        window.__homepage243Vw(true);
      }
    } else if (action === "nh-toggle") {
      /* homepage-round242：面板已關閉，開關課堂 Neuhäuser 最大值檢定 */
      if (window.__homepage242Nh) {
        window.__homepage242Nh(false);
      }
    } else if (action === "nh-clear") {
      /* homepage-round242：面板已關閉，清除 Neuhäuser 最大值檢定練習成績 */
      if (window.__homepage242Nh) {
        window.__homepage242Nh(true);
      }
    } else if (action === "cc-toggle") {
      /* homepage-round242：Neuhäuser 最大值檢定快捷鍵列入總覽 */
      ["Ctrl+Alt+F35", "開關課堂 Neuhäuser 最大值檢定（大圖依 x 分低半與高半，殘差對齊組中位數後混排排名次，位置 z 和散布 z 只取絕對值比較大的那個當 M，M 超過最大值臨界值 2.24 才說兩邊位置或散布明顯不同，可改數字、出題練習；也可從指令面板搜「Neuhäuser」）"],
      ["Shift+Ctrl+Alt+F35", "清除 Neuhäuser 最大值檢定練習成績（按兩次確認，Esc 關閉）"],
      /* homepage-round241：面板已關閉，開關課堂 Cucconi 檢定 */
      if (window.__homepage241Cc) {
        window.__homepage241Cc(false);
      }
    } else if (action === "cc-clear") {
      /* homepage-round241：面板已關閉，清除 Cucconi 檢定練習成績 */
      if (window.__homepage241Cc) {
        window.__homepage241Cc(true);
      }
    } else if (action === "lg-toggle") {
      /* homepage-round240：面板已關閉，開關課堂 Lepage 檢定 */
      if (window.__homepage240Lg) {
        window.__homepage240Lg(false);
      }
    } else if (action === "lg-clear") {
      /* homepage-round240：面板已關閉，清除 Lepage 檢定練習成績 */
      if (window.__homepage240Lg) {
        window.__homepage240Lg(true);
      }
    } else if (action === "kl-toggle") {
      /* homepage-round239：面板已關閉，開關課堂 Klotz 檢定 */
      if (window.__homepage239Kl) {
        window.__homepage239Kl(false);
      }
    } else if (action === "kl-clear") {
      /* homepage-round239：面板已關閉，清除 Klotz 檢定練習成績 */
      if (window.__homepage239Kl) {
        window.__homepage239Kl(true);
      }
    } else if (action === "md-toggle") {
      /* homepage-round238：面板已關閉，開關課堂 Mood 檢定 */
      if (window.__homepage238Md) {
        window.__homepage238Md(false);
      }
    } else if (action === "md-clear") {
      /* homepage-round238：面板已關閉，清除 Mood 檢定練習成績 */
      if (window.__homepage238Md) {
        window.__homepage238Md(true);
      }
    } else if (action === "ab-toggle") {
      /* homepage-round237：面板已關閉，開關課堂 Ansari-Bradley 檢定 */
      if (window.__homepage237Ab) {
        window.__homepage237Ab(false);
      }
    } else if (action === "ab-clear") {
      /* homepage-round237：面板已關閉，清除 Ansari-Bradley 檢定練習成績 */
      if (window.__homepage237Ab) {
        window.__homepage237Ab(true);
      }
    } else if (action === "st-toggle") {
      /* homepage-round236：面板已關閉，開關課堂 Siegel-Tukey 檢定 */
      if (window.__homepage236St) {
        window.__homepage236St(false);
      }
    } else if (action === "st-clear") {
      /* homepage-round236：面板已關閉，清除 Siegel-Tukey 檢定練習成績 */
      if (window.__homepage236St) {
        window.__homepage236St(true);
      }
    } else if (action === "cn-toggle") {
      /* homepage-round235：面板已關閉，開關課堂 Conover 平方名次檢定 */
      if (window.__homepage235Cn) {
        window.__homepage235Cn(false);
      }
    } else if (action === "cn-clear") {
      /* homepage-round235：面板已關閉，清除 Conover 平方名次檢定練習成績 */
      if (window.__homepage235Cn) {
        window.__homepage235Cn(true);
      }
    } else if (action === "fk-toggle") {
      /* homepage-round234：面板已關閉，開關課堂 Fligner-Killeen 檢定 */
      if (window.__homepage234Fk) {
        window.__homepage234Fk(false);
      }
    } else if (action === "fk-clear") {
      /* homepage-round234：面板已關閉，清除 Fligner-Killeen 檢定練習成績 */
      if (window.__homepage234Fk) {
        window.__homepage234Fk(true);
      }
    } else if (action === "btl-toggle") {
      /* homepage-round233：面板已關閉，開關課堂 Bartlett 檢定 */
      if (window.__homepage233Btl) {
        window.__homepage233Btl(false);
      }
    } else if (action === "btl-clear") {
      /* homepage-round233：面板已關閉，清除 Bartlett 檢定練習成績 */
      if (window.__homepage233Btl) {
        window.__homepage233Btl(true);
      }
    } else if (action === "lvn-toggle") {
      /* homepage-round232：面板已關閉，開關課堂 Levene 檢定 */
      if (window.__homepage232Lvn) {
        window.__homepage232Lvn(false);
      }
    } else if (action === "lvn-clear") {
      /* homepage-round232：面板已關閉，清除 Levene 檢定練習成績 */
      if (window.__homepage232Lvn) {
        window.__homepage232Lvn(true);
      }
    } else if (action === "ken-toggle") {
      /* homepage-round231：面板已關閉，開關課堂 Kendall tau 等級相關檢定 */
      if (window.__homepage231Ken) {
        window.__homepage231Ken(false);
      }
    } else if (action === "ken-clear") {
      /* homepage-round231：面板已關閉，清除 Kendall tau 等級相關檢定練習成績 */
      if (window.__homepage231Ken) {
        window.__homepage231Ken(true);
      }
    } else if (action === "spr-toggle") {
      /* homepage-round230：面板已關閉，開關課堂 Spearman 等級相關檢定 */
      if (window.__homepage230Spr) {
        window.__homepage230Spr(false);
      }
    } else if (action === "spr-clear") {
      /* homepage-round230：面板已關閉，清除 Spearman 等級相關檢定練習成績 */
      if (window.__homepage230Spr) {
        window.__homepage230Spr(true);
      }
    } else if (action === "gq-toggle") {
      /* homepage-round229：面板已關閉，開關課堂 Goldfeld-Quandt 檢定 */
      if (window.__homepage229Gq) {
        window.__homepage229Gq(false);
      }
    } else if (action === "gq-clear") {
      /* homepage-round229：面板已關閉，清除 Goldfeld-Quandt 檢定練習成績 */
      if (window.__homepage229Gq) {
        window.__homepage229Gq(true);
      }
    } else if (action === "park-toggle") {
      /* homepage-round228：面板已關閉，開關課堂 Park 檢定 */
      if (window.__homepage228Park) {
        window.__homepage228Park(false);
      }
    } else if (action === "park-clear") {
      /* homepage-round228：面板已關閉，清除 Park 檢定練習成績 */
      if (window.__homepage228Park) {
        window.__homepage228Park(true);
      }
    } else if (action === "glej-toggle") {
      /* homepage-round227：面板已關閉，開關課堂 Glejser 檢定 */
      if (window.__homepage227Glej) {
        window.__homepage227Glej(false);
      }
    } else if (action === "glej-clear") {
      /* homepage-round227：面板已關閉，清除 Glejser 檢定練習成績 */
      if (window.__homepage227Glej) {
        window.__homepage227Glej(true);
      }
    } else if (action === "adj-toggle") {
      /* homepage-round207：面板已關閉，開關課堂調整後 R² 模型選擇 */
      if (window.__homepage207Adj) {
        window.__homepage207Adj(false);
      }
    } else if (action === "adj-clear") {
      /* homepage-round207：面板已關閉，清除調整後 R² 模型選擇練習成績 */
      if (window.__homepage207Adj) {
        window.__homepage207Adj(true);
      }
    } else if (action === "cp-toggle") {
      /* homepage-round206：面板已關閉，開關課堂 Mallows Cp 模型選擇 */
      if (window.__homepage206Cp) {
        window.__homepage206Cp(false);
      }
    } else if (action === "cp-clear") {
      /* homepage-round206：面板已關閉，清除 Mallows Cp 模型選擇練習成績 */
      if (window.__homepage206Cp) {
        window.__homepage206Cp(true);
      }
    } else if (action === "ic-toggle") {
      /* homepage-round205：面板已關閉，開關課堂 AIC／BIC 模型選擇 */
      if (window.__homepage205Ic) {
        window.__homepage205Ic(false);
      }
    } else if (action === "ic-clear") {
      /* homepage-round205：面板已關閉，清除 AIC／BIC 模型選擇練習成績 */
      if (window.__homepage205Ic) {
        window.__homepage205Ic(true);
      }
    } else if (action === "reset-toggle") {
      /* homepage-round204：面板已關閉，開關課堂 Ramsey RESET 模型設定檢定 */
      if (window.__homepage204Reset) {
        window.__homepage204Reset(false);
      }
    } else if (action === "reset-clear") {
      /* homepage-round204：面板已關閉，清除 Ramsey RESET 模型設定檢定練習成績 */
      if (window.__homepage204Reset) {
        window.__homepage204Reset(true);
      }
    } else if (action === "jb-toggle") {
      /* homepage-round203：面板已關閉，開關課堂 Jarque-Bera 殘差常態檢定 */
      if (window.__homepage203Jb) {
        window.__homepage203Jb(false);
      }
    } else if (action === "jb-clear") {
      /* homepage-round203：面板已關閉，清除 Jarque-Bera 殘差常態檢定練習成績 */
      if (window.__homepage203Jb) {
        window.__homepage203Jb(true);
      }
    } else if (action === "bp-toggle") {
      /* homepage-round202：面板已關閉，開關課堂 Breusch-Pagan 異質變異檢定 */
      if (window.__homepage202Bp) {
        window.__homepage202Bp(false);
      }
    } else if (action === "bp-clear") {
      /* homepage-round202：面板已關閉，清除 Breusch-Pagan 異質變異檢定練習成績 */
      if (window.__homepage202Bp) {
        window.__homepage202Bp(true);
      }
    } else if (action === "dw-toggle") {
      /* homepage-round201：面板已關閉，開關課堂 Durbin-Watson 自我相關 */
      if (window.__homepage201Dw) {
        window.__homepage201Dw(false);
      }
    } else if (action === "dw-clear") {
      /* homepage-round201：面板已關閉，清除 Durbin-Watson 自我相關練習成績 */
      if (window.__homepage201Dw) {
        window.__homepage201Dw(true);
      }
    } else if (action === "covr-toggle") {
      /* homepage-round200：面板已關閉，開關課堂共變異比 COVRATIO */
      if (window.__homepage200Covr) {
        window.__homepage200Covr(false);
      }
    } else if (action === "covr-clear") {
      /* homepage-round200：面板已關閉，清除共變異比 COVRATIO 練習成績 */
      if (window.__homepage200Covr) {
        window.__homepage200Covr(true);
      }
    } else if (action === "shortcuts") {
      /* homepage-round58：面板已關閉，打開快捷鍵總覽 */
      if (window.__homepage58OpenShortcuts) {
        window.__homepage58OpenShortcuts();
      }
    } else if (action === "fullscreen") {
      /* homepage-round55：面板已關閉，在使用者操作當下切換全螢幕 */
      if (window.__homepage55ToggleFullscreen) {
        window.__homepage55ToggleFullscreen();
      }
    }
    return true;
  }

  /* 補進的選項不在 fx.js 的選取索引內：面板裡有補項時，
     方向鍵等巡覽改在這裡移動選取（含既有結果），避免 fx.js
     重建清單把補項洗掉、選取跳回舊位置。用 window 捕捉
     先於第 33/40/41 輪的 document 處理，行為一致不打架。 */
  window.addEventListener("keydown", function (e) {
    if (e.isComposing) return;
    var t = e.target;
    if (!t || !t.closest) return;
    var dlg = t.closest(".cmdk");
    if (!dlg || !dlg.querySelector("[data-homepage54]")) return;
    var opts = optsIn(dlg);
    if (!opts.length) return;
    var cur = 0;
    opts.forEach(function (a, i) {
      if (a.getAttribute("aria-selected") === "true") cur = i;
    });
    if (e.key === "Enter") {
      var sel = opts[cur];
      if (!sel || !sel.hasAttribute("data-homepage54")) return;
      var action = sel.getAttribute("data-homepage54");
      if (action === "section" && (e.ctrlKey || e.metaKey || e.shiftKey)) {
        return; /* 新分頁開啟區塊交給第 36 輪，面板保持開啟 */
      }
      if (action === "favorite" && (e.ctrlKey || e.metaKey || e.shiftKey)) {
        e.preventDefault();
        e.stopPropagation();
        window.open(sel.getAttribute("href") || "", "_blank", "noopener");
        return; /* 新分頁開啟收藏，面板保持開啟 */
      }
      e.preventDefault();
      e.stopPropagation();
      if (activate(sel, dlg)) return;
      /* section：面板已關閉，自己完成錨點跳轉 */
      var id = (sel.getAttribute("href") || "").slice(1);
      var target = id && document.getElementById(id);
      if (target) {
        if (!target.hasAttribute("tabindex")) {
          target.setAttribute("tabindex", "-1");
        }
        if (target.scrollIntoView) {
          target.scrollIntoView({ behavior: reduced() ? "auto" : "smooth" });
        }
        try { history.pushState(null, "", "#" + id); } catch (err) { /* file:// 等略過 */ }
        setTimeout(function () {
          try { target.focus({ preventScroll: true }); }
          catch (err) { target.focus(); }
        }, reduced() ? 0 : 450);
      }
      return;
    }
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    var next = null;
    if (e.key === "ArrowDown") next = (cur + 1) % opts.length;
    else if (e.key === "ArrowUp") next = (cur - 1 + opts.length) % opts.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = opts.length - 1;
    else if (e.key === "PageDown") next = cur + 10;
    else if (e.key === "PageUp") next = cur - 10;
    if (next === null) return;
    e.preventDefault();
    e.stopPropagation();
    select(dlg, next);
  }, true);

  window.addEventListener("pointermove", function (e) {
    var t = e.target;
    if (!t || !t.closest) return;
    var dlg = t.closest(".cmdk");
    if (!dlg || !dlg.querySelector("[data-homepage54]")) return;
    var a = t.closest('a[role="option"]');
    if (!a) return;
    e.stopPropagation();
    if (a.getAttribute("aria-selected") === "true") return;
    select(dlg, optsIn(dlg).indexOf(a));
  }, true);

  document.addEventListener("click", function (e) {
    var t = e.target;
    if (!t || !t.closest) return;
    var a = t.closest("[data-homepage54]");
    if (!a) return;
    var dlg = a.closest(".cmdk");
    var action = a.getAttribute("data-homepage54");
    if (action === "section") {
      if (e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) {
        return; /* 新分頁開啟時面板保持開啟，與既有結果一致 */
      }
      activate(a, dlg); /* 只關面板，錨點跳轉照常 */
      return;
    }
    if (action === "favorite" &&
        (e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey)) {
      return; /* 新分頁開啟收藏交給瀏覽器，面板保持開啟 */
    }
    e.preventDefault();
    e.stopPropagation();
    activate(a, dlg);
  }, true);
})();
