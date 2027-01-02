/* 《字字有故事》v217（畫面放大與邊緣滑動診斷二輪：zoomdiag216.js 換 zoomdiag217.js——冷啟動及每次轉頁後自動採樣三秒，不依賴點擊；記錄縮放／視口寬度／裝置像素比，另記錄每次邊緣滑動嘗試的起訖座標與逐項條件判定及有否代按返回，並新增滑動模組旗標、載入來源、Service Worker／版本與頁面網址四欄；只在 iOS 原生殼內啟動，讀數面板顯示於左上角供真機截圖回傳；診斷完畢即於下一版移除。雪澪生產、小衡兩階段覆核有條件通過，配合診斷版建置 28。） */
/* 《字字有故事》v216（畫面放大診斷：新增 zoomdiag216.js——只在 iOS 原生殼內啟動，點擊後採樣 visualViewport.scale／innerWidth／clientWidth／scrollWidth 及最闊元素，讀數面板顯示於左上角供真機截圖回傳；診斷完畢即於下一版移除。Wing 2026-12-31 批准出診斷版建置 27，雪澪生產。） */
/* 《字字有故事》v215（邊緣滑動返回：新增 swipeback215.js——起手距左／右緣 ≤24px 向內撥、水平位移 ≥64px、垂直 ≤40px、600ms 內、單指，即等同按下浮動「← 返回」掣；中央起手、捲頁、描紅畫布起手不觸發。Wing 2026-12-30 建置 24 實測後定案規格、雪澪生產、探針 20/20 加陽性對照由小滿獨立重跑通過。） */
/* 《字字有故事》v214（解鎖入口改明顯：家長頁頂部清晰完整版欄、標題與價格與購買／恢復掣一目了然；家長收起後頂部保留一行常駐「解鎖完整版」入口，不可關閉至消失；兒童畫面維持零購買提示。Wing 2026-12-29 定案，取代原「細小安靜可關閉」呈現規格。） */
/* 《字字有故事》v213（付費牆 iOS 接駁修復：paywall393 讀取 iOS 設定 ZIZI_IOS_CONFIG——paywallEnabled 為 true 時開啟付費牆、解鎖狀態同時認原生橋接鍵、購買／恢復掣改呼叫原生 StoreKit 橋接、原生解鎖事件觸發一次性重載；網頁版與 Google 封閉測試行為不變。修復前建置 22 付費牆實際未接通，經 Wing 真機發現。） */
/* 《字字有故事》v212（私隱頁購買句修訂：配合 iOS 版送審，「帳戶與購買」段改為 iOS 版提供一次解鎖、付款由 Apple 處理、不收集付款資料，生效日期更新為 2026 年 12 月 26 日；應用程式內容沿用 v211 不變。） */
/* 《字字有故事》v211（送審前整合批：C-07 答錯處理全 App 統一 B 模式——雪澪普查 42 條答錯路徑，即時顯示答案 25 條全改「第一次答錯只提示並停用該選項、第二次才顯示答案推進」，已有重答 17 條不改，探針改版 25/25 通過、v210 基線 25/25 失敗，主帳戶區塊比對確認改動只限答錯路徑；主圖修復批 153 項整合——初晴逐項驗收合格 142 張換入 33 個主圖包、「不成立不改」11 項覆核屬正確不換圖；C-09「件」新圖（只畫外套、紅圈只圈外套）換入 main332；點解小百科〈火車路軌〉第 4 格重畫圖（只畫火車與道岔、無人物，小雪覆檢合格）換入 why373k；C-13「丫叉」真人詞語錄音補錄——Wing 2026-12-25 語音經本人確認內容為「丫叉」，乾淨單次朗讀段剪入 voice387-p1 新鍵 p1_001c、voice376 索引加「丫叉」詞條，「丫」字卡整段改播真人聲。圖包與錄音包不入 CORE；CORE 雜湊只更新 index.html 與 voice376.js。純文字門檻通過。） */
/* 《字字有故事》v209（列印改行方案 D3：獨立文件→PDF→列印。建置 19／20 真機證實主 WebView 經 viewPrintFormatter 列印 26 頁圖卡時預覽圖片載入不出、退出後點擊全死，工作紙等其他列印入口同樣出事（Wing 2026-12-25 影片更正：全部列印都有問題）——全部入口同經 window.print 與主 WebView 格式化器，此路定案放棄。改法：分流時若外殼提供 ZiziNative.printDoc（建置 21 起），把 #v2print 連同全頁樣式組成獨立 HTML，經橋接分段交外殼；外殼在隱藏 WKWebView 載入、以 createPDF（print 媒體、A4）產生 PDF，再以 PDF 資料開列印對話框；主 WebView 不進入列印模式、不需重載。完成／失敗以事件回報清理，150 秒看門狗防懸空；舊外殼自動退回 v208 路徑。網頁探針 13/13、純文字門檻通過。外殼同批：WebView.swift 加 printDoc 分段接收＋隱藏 WebView PDF 工作，ios-bridge.js 加 printDoc 分段發送與 printDocDone／Error 回呼。）
/* 《字字有故事》v208（列印退出後按鈕全失效二度修復——建置 19 真機證實 v206 仍失敗，經 Claude 二次審查定案：H1 viewPrintFormatter 令 WebContent 命中測試樹停在列印版面模式，DOM 還原修不好、只有重新載入能重建；H2 .shared 列印控制器的 completionHandler 在取消時可能不觸發。外殼同批改版：每次新建控制器實例＋delegate 關閉回呼與 completionHandler 雙路徑送 printDone（原生側去重、延遲 0.3 秒、控制器延遲釋放）。網頁層只改 index.html 列印還原段：收到 printDone／afterprint 即輕量還原並無條件一次性重新載入（sessionStorage 旗標防循環、新列印武裝時清除；探針首跑抓到瀏覽器路徑 afterprint 會誤觸重載、已加「無原生流程不重載」守衛），visibilitychange 後備只行輕量還原。探針 14/14、純文字門檻通過。若本版仍失敗，後備定案為方案 D3（隱藏 WKWebView＋createPDF＋PDF 資料列印），不再在 viewPrintFormatter 路徑迭代。）
/* 《字字有故事》v207（點解小百科擴充 30 篇整合：why373 由 46 篇增至 76 篇，連同「生活點解」18 篇合共 94 篇。30 篇經雙人獨立覆核與裁決修訂：文字修訂 15 項（小葵修訂、雪澪抽查 15/15）、圖片重做 16 組 35 張（雪澪重做、小雪覆檢 35/35）及其後 3 項小修（emergency-3、nosebleed-3、trainrails-4）。整合前總檢：150 張圖齊全對照、quiz 正確答案分佈由 13／14／3 重排為 10／10／10（7 篇選項循環移位、正確選項內容不變）、分類對應現行架構（traffic 歸入 town；新增 nature「自然與天氣」分類收 6 篇，分類名稱與說明由主帳戶按現行文風撰寫）。新圖 5 個按需圖包 why373g–k、封面併入 why373t；圖包不入 CORE，核心雜湊只更新 why373.js。純文字門檻通過。）
/* 《字字有故事》v206（列印對話框退出後頁面失效修復：建置 18 真機回報，iOS 外殼開啟原生列印對話框後退出，頁面按鈕全失效、捲動白畫面。兩位助手獨立檢查＋Claude 審查定案：原生列印橋接 fire-and-forget——外殼 presentPrint 無 completionHandler、橋接無完成訊息、afterprint 在原生路徑不觸發且 V2.printCards 路徑無此監聽，網頁層收不到列印結束訊號，WebContent 可能停在列印版面狀態。網頁層修法（只改 index.html）：分流呼叫 printPage 時武裝旗標；收到外殼回呼的 zizi-print-done 事件／afterprint／返回前景後備任一訊號即還原（移除暫時列印樣式、清 #v2print 內容、預覽模式不清、葉節點重繪提示），還原後自檢 matchMedia('print') 仍為 true 才一次性重新載入自癒（防循環）。外殼同批：presentPrint 加 completionHandler（主執行緒先 setNeedsLayout／layoutIfNeeded 再橋接 printDone）、ios-bridge 加 printDone 轉發。探針 11/11：武裝與原生呼叫、printDone 還原、卡住列印媒體重載一次防循環、預覽模式保留內容、前景後備還原、不雙重還原、瀏覽器路徑原 print 與 afterprint 清理。純文字門檻通過。）
/* 《字字有故事》v205（合併推送：v204 淡灰圖調色——安全與常識衛生 126 鍵範圍，實際調色 122 鍵、4 鍵不處理，經主帳戶驗收與雙人獨立覆核裁決通過；另按 Wing 決定同步另一位置同名圖 parents／sayNo 共 4 鍵例（entry368、fix372-act、fix372-story），陽性對照逐字節全等；v205 修復六組——錄音轉背景即停並復位、錄音中阻止切換字卡、五項靜默失敗修復（付費牆寫入提示、鎖定計數、成語每日旗標、儲存警告節流、備份匯入提示）、家長區版本字串、英文筆順 13 處中文殘留與「按個字」根因、故事字典「Me」殘留移除；Mona 返回空白四情境未能重現、未猜修留案。Claude 精簡覆核：無阻擋項。圖包不入 CORE；核心雜湊只更新本批改動的程式檔）
《字字有故事》v203（iOS 外殼列印修復：全應用程式六條列印路徑最終都只呼叫 window.print()，但 WKWebView 的 window.print() 是未實作的無聲 no-op；外殼原生列印橋接（UIPrintInteractionController）與 ios-bridge 的 ZiziNative.printPage 早已備妥，只是網頁層從無呼叫點。index.html 新增列印分流（SPK272 段，呼叫時偵測）：身處 iOS 外殼時 window.print 改行 ZiziNative.printPage() 交原生列印介面，一般瀏覽器維持原行為；print373 gatePrint 與 paywall 包裝相容。只改 index.html，列印內容／版面／CSS 不動；外殼無改動（橋接原已存在）。探針：基線（v202 同碼抽走分流段）在 iOS 組裝模式下六路徑橋接列印訊息 0 次、全數落入 no-op 重現故障；修復後六路徑各恰好發出 1 次 {type:'print'}、原 window.print 0 次；網站模式六路徑維持各呼叫原 window.print 1 次、無例外）原 v202 說明：（朗讀診斷顯示實際聲音名稱：外殼 v202 起 checkVoices 的 chosenFor 改回 {lang, name, id} 物件——家長頁「朗讀聲音檢查」結果在粵語／國語判定旁顯示實際選用的聲音名稱（如 Meijia、Sinji），不再只有語言碼、分不出選中哪一把聲音；舊建置外殼只回語言字串的格式亦兼容。朗讀測試結果在原生回報附 voiceName 時一併顯示聲音名稱；裝置聲音清單的品質標籤新增「特級（premium）」一級（配合外殼品質三級排名）。網頁路徑國語測試句改繁體「你好，這是朗讀測試。」（舊版簡體；外殼測試句同批改繁體）。外殼選聲排名改進（同碼池先品質三級、再一般聲音系列優先於 eloquence 系列、同族最後後備）在外殼倉庫 Zizi-iOS 同批完成，建置 16 一併驗收。探針：v201 探針 78 項全數通過（國語測試句斷言按本版定案改繁體期望）；v202 新探針以新格式原生替身驗證檢查結果顯示 Sinji／Meijia 名稱與測試回報含聲音名，全數通過）原 v201 說明：（檢查／測試工具雙語化：家長頁「朗讀聲音檢查」改為粵語與國語分開判定同時顯示（舊版只判粵語一邊）；「朗讀測試」按 Wing 定案一次過測兩樣——先後以粵語請求讀粵語範例句、國語請求讀國語書面範例句，逐項回報每邊實際選到的聲音，不依賴目前語言模式；iOS 橋接 voiceTest 新增 lang 參數、外殼按請求語言分族選聲（根因修復在外殼倉庫：舊 pickVoice 依賴有已知缺陷的 AVSpeechSynthesisVoice(language:) 且兜底混池取首位，國語請求可落粵語 Sinji；新版以 speechVoices 列舉逐把正規化配對、粵／國嚴格分族不互借、族內無聲走缺聲掛鉤）；探針 78 項於 v200 基線 40 項失敗、修復後全數通過）原 v200 說明：（雙語發聲掣語言由掣決定：Wing 建置 13 真機回報成語故事國語掣發聲問題後全鏈追蹤——網頁層逐段攔截證實：成語故事／意思經 story371 逐句引擎按掣設 zh-HK／zh-TW、成語本身經 CYsayMand→speakMandarin 設 zh-TW、SPK272 與 iOS 橋接 payload 均原樣傳遞，粵語模式下全部正確；但普通話模式（VM=cmn）下，凡經全域 say() 的明確粵語入口會被 1171 行的模式轉介改去 twSpeak，令粵語掣出國語——包括 V26.sayYue（成語本身、表外字小卡及所有 V26／V220／V221 粵語掣）與名字描寫頁家長自選粵語。修法：V26.sayYue 只喺今次同步呼叫期間暫設 VM='yue' 行原有 say() 全鏈（家長錄音／內置真人錄音等按模式分流的包裝同步讀到粵語分支，行為同真粵語模式撳掣一致），呼叫完即還原、不派發模式事件；名字頁粵語選擇改行 V26.sayYue。新探針（攔截原生橋接 payload）於 v199 基線在普通話模式重現三處失敗（成語本身粵語掣、表外字粵語掣、名字頁粵語選擇均送出 zh-TW），修復後三種 EB 模式×兩種 VM 模式共 88 項斷言全數通過；寓言三語掣與分級故事逐句路徑本已按掣設語言、寓言關鍵詞掣屬跟模式設計，一併核實無誤。另注意：Wing 粵語模式下國語掣的真機症狀在網頁層未能重現（payload 證實 zh-TW＋書面語），殘餘嫌疑在外殼原生選聲後備鏈於該裝置的實際落點，須以家長頁「朗讀聲音檢查」的 chosenFor 回報再定案）原 v199 說明：（Wing 建置 12 真機三項回報修復：(1) 打印工作紙頁中英對照漏英文——decP 按設計唔入 #v2zone，級別掣英文靠逐級修補函數只包 wsHome／togEB，wsSrcSet／wsLevelSet 行內部 home() 重畫即繞過，進階二至十七重畫後冇英文（EB=2 直情留中文）、「常用補充」掣重畫後消失、「級別」來源掣真機冇英文；print308.js 加統一修補：包齊 wsHome／wsSrcSet／wsLevelSet／wsGenerate／togEB 加 #v2zone 觀察器，按 EB 重寫全部來源／級別掣標籤並補回 SUP 掣，譯名跟 ZONE_UI215／PEN 既有用法；同批補 P308 迷宮難度掣（改用自身 T() 三模式齊全）及 parentExtras 區 PEN 缺漏條目（匯出／匯入備份、預覽列印版、列印／分享 PDF、全選、清除）。(2) 家長錄音頁「成語同寓言」掣無效——rec371 parentUnlocked 只認 #parent 可見，但家長分頁殼將內容渲染入 #v2zone 並隱藏 #parent、切分頁又令 AUD364._ok() 歸零，經打印分頁再入錄音頁（Wing 實際路徑）守衛永遠 false、openIdiom 靜默 return false；改認覆蓋層已開啟／家長分頁殼顯示中／#parent 可見三訊號任一。(3) 錄音頁左上「← 返回」掣真機無效——#v271page 固定定位加 viewport-fit=cover，自身頂部 padding 只有 14px，掣落在 iPhone 安全區（狀態列／Dynamic Island）帶內被系統攔截（本機安全區為 0 未能重現，截圖可見掣與狀態列同高）；index.html 樣式改為 14px 加 env(safe-area-inset-top)。新探針於 v198 基線重現問題一（切換來源後進階二至十七冇英文）與問題三（Wing 路徑直呼叫 openIdiom 回 false、真點無效），修復後打印 EB=1／EB=2 全流程、錄音雙 fixture 全流程、家長區 78 次點按普查全數通過）原 v198 說明：（家長頁自動修復監看器停用介入：Claude 在 v197 真包重現並定案，routes376 幾何自癒監看器嘅量法唔認 u371-hid、切到非預設分頁後誤判 content-zero-width 異常，其升級處理 L3 捲回頂部與 L4 以 ptab 重建分頁殼正是建置 11 新症狀（只有進度分頁可用、其餘分頁掣失效、語言掣閃動、捲動彈回頂部）嘅元兇；修法只兩處：check() 偵測到異常改為只寫入 __ziziParentGeomLog、不再介入頁面，recover() 移除 L3／L4（L1／L2 保留但不再被自動呼叫）；其餘監看／量度邏輯保留。新增回歸探針（切換至每個非預設分頁後捲動 600／1200／1800 並等待）：基線重現失敗（每次切換 ptab 呼叫 16–18 次、殼重建 16–18 次、捲動全部彈回 0），修復後全數通過（ptab 恰好 1 次、殼重建恰好 1 次、捲動保持、內容可見）；原定其餘六項改動（decP、applyP／v222hid、選中分頁配色、fixShell 限流、ptab 同頁不重建、診斷覆蓋區）按 Claude 定案全部取消，保持變數最少；只改 routes376.js）原 v197 說明：（資料包快取全量修復：v196 只覆蓋 -img.json 圖片包，其餘 97 個包仍屬 cache-first 永不核對——main 字卡主圖 38、voice 真人錄音 31、comic 成語漫畫 17、chars-img 字卡圖 6、pic314／evo326／idiom-anim304／idiom-gt310／hair392-masks 5；下次換圖／補錄會重演「新版到不了已載入的裝置」。修法：圖片類（main／comic／chars-img 及上述 5 包）比照 v196 改網絡優先，在線取新版回寫快取、離線用快取；錄音類（voice）改背景核對——先出快取不阻塞出聲，背景以 no-cache 條件請求核對，未變只回 304 不重下載全包，有新版回寫快取、下次開啟生效；離線行為不變；CORE 沿用 v196 不變））原 v196 說明：（圖片包快取修復：v195 換了出汗篇第 2 圖後，用家重開多次仍見舊圖——本機已重現 v194→v195 升級路徑：新版服務程式啟用成功，但圖片包在常設快取 zzyg-img 內屬 cache-first 永不驗證，舊包長期留存。修法：所有 *-img.json 圖片包改網絡優先，在線取新版並回寫快取，離線／取不到才用快取舊包，離線可用性不變；核心雜湊清單與其他資源策略沿用 v195 不變）原 v195 說明：（點解小百科「出汗」篇第 2 圖重繪：原圖是無脈絡的皮膚弧面特寫，被小朋友誤讀為身體部位；改為兒童前臂連手背特寫——藍色短袖袖口、手指與指甲、公園草地背景，皮膚毛孔與汗珠清楚，左下角另加汗腺剖面小圓圖（捲曲汗腺＋導管＋毛孔出汗）；只替換 why373a-img.json 的 sweat-2 資產，同篇其餘三圖及「身體」類其他九篇共 36 圖已逐幅掃描，無同類誤讀。圖片包不入 CORE 雜湊清單，CORE 不變；其餘沿用 v194）原 v194 說明：（家長頁主執行緒循環修復：本週報告 v222rep 與「應用程式資料」v222about 兩個 inject 的 data-eb 寫入鍵與比對鍵不一致、永遠判定要重建，經 #pg 觀察器互相觸發而自我持續，佔滿主執行緒——真機表現為入家長區點按無反應、深捲動變白；兩處統一寫入與比對同用「EB|VM」，重建前 disconnect 自身觀察器、完成後再 observe；浮動掣 update() 的掣文字與底部留白改為無變化不寫入；其餘沿用 v193）原 v193 說明：（Claude 判讀後修復批次：家長頁深捲動空白對策——分頁列改普通流動、浮動掣捲動透明度切換與 transition 移除、未獲得徽章 filter 移除（只以透明度變暗）、applyP 捲動位置保險、強制重繪掛鉤、家長頁診斷面板（標題連點 5 下開啟）；家長朗讀聲音檢查擴充朗讀測試與裝置中文聲音清單，iOS 外殼另同步音訊工作階段設定、靜默失敗偵測、聲音 quality 優先與 WebContent 進程終止重載；其餘沿用 v192）原 v192 說明：（朗讀缺聲收尾：建置 8 真機顯示裝置未下載中文系統聲音時 iOS 原生朗讀會靜默；routes376 新增網頁層缺聲掛鉤 window.ZiziVoiceMissing——要求中文朗讀而裝置完全無中文聲音時顯示可關閉小提示（每 session 最多一次，與既有無聲橫額共用節流鍵，不雙重彈出），並於家長頁「設定」分頁加「朗讀聲音檢查」（iOS 包內用原生 checkVoices 介面，其餘用 getVoices 並處理 voiceschanged 非同步；結果分有粵語／有其他中文後備／完全沒有三種，完全沒有時附 iOS 與 Android 下載步驟，三種語言模式文字齊全）；iOS 外殼後備鏈選聲在外殼倉庫同步實作；其餘沿用 v191）原 v191 說明：（三項修復：(1) 家長區旋轉自癒——iPhone 喺家長區旋轉至橫向後內容層空白、浮動返回無反應；routes376 加方向翻轉監察，翻轉後做合成層重繪提示、捲動重新同步，並以目前分頁冪等重畫一次，健康時版面不變；真機成因為 WKWebView 合成層停頓，Chromium 未能重現，真機效果待下一個 TestFlight 建置驗證。(2) 字卡頁底部殘行「之前）做一個」：成因係 index.html 內 EN2 合併說明註解含字面 </body>，iOS 組裝流程將橋接 script 注入至第一個 </body> 前，誤入註解所屬 script 元素中段，令註解殘文成為可見文字，同時橋接從未載入、EN2 模組語法錯誤；已改註解文字移除字面標記，組裝後殘行消失、橋接與 EN2 恢復。(3) 成語／寓言國語朗讀不跟模式：共用輔助 speakMandarin 兩副本寫死 zh-CN 且只准 zh-CN 本地聲音，網頁版被 lang375 末端改寫掩蓋、iOS 橋接路徑繞過改寫而出錯；兩副本改為 zh-TW 及國語後備鏈（zh-TW→名稱→cmn／zh-CN／Hans，不取粵語），成語、寓言、分級故事國語讀與 V26.sayMand 一併修正；其餘沿用 v190）原 v190 說明：（字卡頁兩項修復：純英文模式補回口訣段——英文標籤 Rhyme／Sing along、保留中文口訣原文並加英文口訣行、一齊唱改讀英文口訣，其餘段落維持純英文設計；模式切換後字卡頁上下頁與聽一聽按鈕的雙語／英文標籤殘留清除，改按當前模式統一校正，decL 亦改為逐一處理全部符合元素；其餘沿用 v189）原 v189 說明：（iPhone 測試回報三項修復：朗讀無聲提示橫幅加頂部安全距離、顯示時內容留白、指示按平台分流（iOS 改用輔助使用→朗讀內容步驟）、語音清單到齊後自動撤走；iOS 外殼內系統朗讀改用原生朗讀橋接、停止呼叫一併轉發；底部留白加底部安全距離；iOS 橋接停止訊息需外殼同步支援，網頁版與 Android 行為不變；其餘沿用 v188）原 v188 說明：（付費牆模組 paywall393：總開關預設關閉，開啟前行為與 v187 完全一致；包含家長密碼後解鎖介面、本機解鎖狀態機與原生橋接介面，正式購買日後經 App Store 進行，網頁版不收集付款資料；lesson382 今日課堂可用範圍掛鉤接駁同一模組；其餘沿用 v187）原 v187 說明：（「我的故事書」讀曬成本逐頁同步修復：舊版將全書文字併成一句朗讀、畫面唔翻頁；新版由封面起逐頁翻頁兼逐頁朗讀，語音結束接下一頁並設睇門狗兜底，離開頁面、手動翻頁或改讀單頁即停，讀完停喺最後一頁；其餘沿用 v186）原 v186 說明：（更換應用程式圖示：三檔圖示於安裝時改為先繞過快取向網絡取新版，舊用戶升級即換到新圖示，取不到才沿用舊副本；圖示檔本身以網站原有方式更新，其餘沿用 v185）原 v185 說明：（「我的故事書」改名無法輸入修復：主檔 decP 的 v2.6／v2.10 保護包裝層原本處理全頁時會把 #v2zone 及搜尋等容器整段以註解節點換出再換回，焦點在容器內輸入欄時會即時失去焦點、鍵盤收起而無法輸入；v185 改為焦點正在待換出容器內時跳過該輪處理（decP 冪等且頻密重行），改名及搜尋輸入回復正常；其餘沿用 v184）原 v184 說明：（雪地文字冒險裝備同步入個人造型：冒險取得的 12 件裝備在造型「冒險裝備」分頁顯示為已擁有並可穿戴，舊存檔自動回填、不扣星；其餘沿用 v183）基於 v182（加拿大區自動朗讀跟隨語言模式：主題卡中文模式讀中文詞＋講解句、對照模式中英並讀、純英文模式讀英文；歌卡補回自動朗讀；小測驗中文題在純英文模式改播英文）。更新機制沿用 v176 救援版，全部保留。
   為甚麼改：舊版 install 用 cache.addAll 一次預載 45 項（「./」與 index.html 同一份
   約 5 MB 主檔下載及儲存兩次，核心合共約 11.9 MB），任何一檔失敗、網絡中斷或
   儲存配額不足，整個新版安裝靜默失敗、舊版繼續，使用者重開多次仍是舊版。
   本版原則（只動更新機制，不動內容）：
   1. 原子核心：新主檔與全部核心程式逐檔核對 SHA-256、全部齊全才啟用；
      未齊全就令安裝失敗，舊版原封不動繼續可用，絕不出現新主檔配舊／缺程式。
   2. 輕量：主檔只存一份；舊快取中雜湊完全相同的核心檔直接重用，不重下載；
      大圖包／錄音包仍按需載入，不預載百多 MB。
   3. 容錯：逐檔最多試 3 次、繞過 HTTP 快取；配額不足時逐步清理可重下載的
      圖包快取（廢棄包→圖片快取→舊版本圖包），永不刪現行舊核心（新版未齊前）、
      永不碰 localStorage／IndexedDB（進度、檔案、家長錄音、備份不在快取內）。
   4. 救已卡舊版的裝置：瀏覽器更新檢查本身取得本檔（舊服務程式攔截不到自己的
      更新檢查）；安裝完成即 skipWaiting、接管，並把已開啟的頁面導航一次到新版，
      不需使用者清資料或懂得手動重新整理。啟用只發生一次，不會重載循環。
   5. 離線：導航出已核實齊全的核心主檔；未載過的圖包回 504，應用程式本身有後備。
   維護注意：CORE 雜湊是本版核心的精確清單；日後改任何核心檔，必須同批更新
   本檔版本與雜湊，否則安裝會因雜湊不符而安全地停留在舊版。 */
var V='zzyg-v217',IMG='zzyg-img';
var CORE={
"./index.html": "033e882ae373642edceff8595a5cf2854c39a557bc7f2577912ee677fafffe51",
 "./adv225.js": "e48f9a641d0f85ad00e6601adec9868f0890c29448f1648618bd65005b5b99e3",
"./manifest.webmanifest": "5801df51d195ec465cf9fa2c5c9771f1cc135ffbfeff9abad20ed6ee4eaaad12",
"./hair392.js": "e264217024f30389e9a41ec38a04c5812b73d728163f2812ffd95dae32463d3d",
"./avatar297.js": "7eca402918c0b5f383b70d264a2b5791743df256449715eb04e579f870b05018",
"./idiom304.js": "32a6d228bf58996e6d2c2498a0c889f381a7016c8c618303887018e5ee6664c2",
"./mission308.js": "b04f1d6f25552605cad3fe95bd228b34714982d0fb078f667b4572accee2d18f",
"./print308.js": "cff14b746bacb2b8fe8cbf3d27baa02e8db781a2baa30353b15dccbba5e93a24",
"./idiom310.js": "336f34602bfe70c246373dfa7ed20c4adbd2f4dc1d9d329f5967417d9112a05e",
"./story380-a.js": "ff7a37a1c06f6fdb7713cccec88e88f537c7adc3b477c1fc2449227ca98d6d5f",
"./story380-b.js": "be5bb8b36942c2fbe8c8fa210cce4dbee7368bafb0a31964e3fb4b51791eb1a9",
"./feat363.js": "84fa3209b3eaa35ff6737fccfcb2c4df25f63f0acbb5c3f4e7cdf5eddde380fc",
"./entry368.js": "92b6d226ee64da5e0ac6533e8e6f89a5d8b54c1930973f7661f9ee00b9ee2d02",
"./science369.js": "e51ec3026afa8819c84550cd4ed70636e59bfa596be7d6a217115fe75fd8cd2f",
"./img371.js": "9d49c9c11b41316e45d2f9daf38237ce8d1408727a597ed3a3e76eb7e8fade14",
"./sports371.js": "5425c867168de42e7ef7db9105e992d80e4eb46ef828fefcad52becd8fdd5921",
"./diversity386.js": "a84e67b011d1c59fffc776163240b3f4fec351998909b0916663b4362d837f9f",
"./story371.js": "0bad6da7fbe0e0ef377c456c5f0586204f4a87271ca4844a56d1df2a6b714b37",
"./why373.js": "53a9184d8c5c6e88ca22af162b86ecf5cbb86f5e157b739b0a03715fcaec070f",
"./rec371.js": "c98abd1221c8ad323ea8c54f8395769aa7690a1f54bb34b77de32c1533d17d4c",
"./fables391-data.js": "f48f491a9d50de82064acea983b58593f07f1d037a40dfa1980db1c71d2f68fa",
"./fables391.js": "80f1dd6b106009b2c2b0f61fdfe6f99a3952239345c286a60bb568e3c3389b27",
"./dict374.js": "3c96ee8e6cf048274dd00bee93a43007b18f6c661e030b92a18827511c714e80",
"./rpg374.js": "14d508b9e4c72a35b02ea2ed67d332adfb80ad7125a0235185db1ca2e6ebf898",
"./unify371.js": "deab5750b37d4eb146273d0a6379e0d151995502c3c6b60263f779c25ae67d4b",
"./back370.js": "d6858c341b48a6fa0b82b9ed5dd3bcece769270b197af60b3268f5a5297adec7",
"./idioms385-data.js": "21fcb4281c7152b17701d72c238771d53cffb8cb638b5fb605c0317c0aac44f5",
"./idioms385.js": "bc2888ea079b36b9649092260ff159b7ea03d342ff4fafddbc6f4096f7619538",
"./fix372.js": "e76fabcddacadc6ca323c7bdf78983c92f86567e49f91e9a3b3fb29f4878d07b",
"./print373.js": "3190c55329c045d694b97d909b155c4f9f5e0d2dbbe84f0b5ed03e8f154250a2",
"./lang375.js": "758b82d9590b8eeec406132e10d0266ad952752af742b9881e05fbc32f68866c",
"./ens686.js": "966c1ecb5d275b2ec1e5ae2d907b4107a31e273d6c2eb4c350d1a0f83ef15d32",
"./font376.js": "aeceb7c6a0429da7432dd15079fb90fc25bec45c8a2eecdfac847220256fde6f",
"./voice376.js": "8ae0c59eb98543534a04c1371c8420b6527cec850cbaf1c727c45e9d1c44ed84",
"./routes376.js": "095d398a5ba0493e61a97a763db5d0d7683d815f105f94156093993ddfad1ac0",
"./art376.js": "1752e24e7110b23b0766b619a3414ecdf6131d9618168450362f871155b410c8",
"./art377.js": "540a75c358e06908a16fb0e794c185593b49e007f2701d24efcaa48f5ca20528",
"./art378.js": "3007afa8379ed0b014326670927d2a9ce495b5d62ea9e60a695688e9ab0d5459",
"./art379.js": "be03dce61489c4f39df252b6f3ef1a46d41de3180d3cdbb5c3d7ddb1f6e3b913",
"./art380c.js": "38dc4ce6ec06731602ec581f35ee171bc1666ca123793d203d9bc3ea6fc5b605",
"./art381s.js": "f761f3ecdc7dff1151bb84302ad2ace32dec6d179bc069181f291769a9025ec4",
"./lang377.js": "b814051a11d959455bdc9c9a114e126931ba86e50a84c4f3be01d50c172fb8a5",
"./safety377.js": "6391324a00ce8eb4bad6526b34d4b9e9c23c005207a7a479729c2f327253be3e",
"./art381t.js": "0003fa8992cb88c26b9dd8591a600021b0efc76dea51f484f22136f6a35b51c8",
"./lesson382.js": "9d1cbf995be9123c51f49c2cd386c7de0b4c237d602245426ec0c19d041ce2f2",
"./songs384.js": "21cf4248bf5d5dcc7e6f9ad05b11b6d96d833841a8f0d345bd23825948b4c978",
"./paywall393.js": "ca692af17e46e033ba89bcc4ae5c4127c88b1925f7e22bfd29b29a3efe3c2f53",
"./swipeback215.js": "96f592cafe2b11f09c951e21d51ad6e2831a6e6af33a794d7f0455a8e2b8e8f8", "./zoomdiag217.js": "844c7dfab583ce6359280f8dcf589bc9d8a037ab15bd4768d85cd6d8fcc1ad50"
};
var F2=["./icon-192.png", "./icon-512.png", "./icon-maskable-512.png", "./privacy.html", "./ARPHICPL.TXT", "./entry368-img.json"];
var OBSOLETE=/(?:voice376-k1|voice383-k3|voice387-p2|voice390-(?:p12|p13|p14|p15|p16|sup))\.json$/;
var UNVERSIONED=/(?:avatar-boy|avatar-img|body-img|idioms-img|inside-img|jobs-img|olx|sx|tiles-img|topics-img)\.json$/;
/* v197 資料包分類：IMGFIRST＝圖片類（網絡優先）：-img.json 全部（v196）＋
   main 字卡主圖＋comic 成語漫畫＋chars-img 字卡圖＋pic314／evo326／
   idiom-anim304／idiom-gt310／hair392-masks；VOICE＝錄音類（背景核對）。 */
var IMGFIRST=/(?:-img|main\d{3}|comic\d{3}|chars-img-\d|pic314|evo326|idiom-anim304|idiom-gt310|hair392-masks)\.json$/;
var VOICE=/voice\d{3}-[\w-]+\.json$/;
var KEEP=/(?:main3\d\d|comic3\d\d|feat363\w?-img|pic314|evo326|idiom-anim304|idiom-gt310|idioms365-img|idioms394[ab]-img|fables391[abt]-img|feat366-img|feat367-img|entry368-img|sci369\w-img|why37[23]\w-img|rpg374\w-img|unify371-[\w-]+-img|fix372-[\w-]+-img|voice376-(?:n|k1|k2)|voice383-k3|voice387-(?:k1|k3|a|p1|p2|p3|p4|p5|p6|p7|p8|p9)|voice388-p2|voice389-(?:p10|p11)|voice391-(?:p12|p13|p14|p15|p16|sup)|art376-img|art377-img|art378-img|art379-img|art380c-img|art381t-img|diversity393[abt]-img|hair392-masks)\.json$/;
function mime(u){return /\.html$/.test(u)?'text/html; charset=utf-8':/\.js$/.test(u)?'text/javascript; charset=utf-8':
 /\.webmanifest$/.test(u)?'application/manifest+json':/\.json$/.test(u)?'application/json':
 /\.png$/.test(u)?'image/png':'text/plain; charset=utf-8'}
function hex(b){return Array.prototype.map.call(new Uint8Array(b),function(x){return ('0'+x.toString(16)).slice(-2)}).join('')}
function sha(buf){return crypto.subtle.digest('SHA-256',buf).then(hex)}
function sleep(ms){return new Promise(function(r){setTimeout(r,ms)})}
function trimImg(n){return caches.open(IMG).then(function(c){return c.keys().then(function(k){
 if(k.length<=n)return;return Promise.all(k.slice(0,k.length-n).map(function(r){return c.delete(r)}))})}).catch(function(){})}
function coreNum(name){var m=/^zzyg-v(\d+)$/.exec(name);return m?+m[1]:-1}
/* 逐步釋放可重下載空間；level 1 廢棄包+圖片修剪，2 清圖片快取，3 舊版本圖包
   （保留最高舊核心的主檔與程式，令安裝再失敗時舊版仍可離線開啟）。 */
function freeSpace(level){
 if(level===1)return caches.keys().then(function(keys){return Promise.all(keys.map(function(n){
   return caches.open(n).then(function(c){return c.keys().then(function(rs){
    return Promise.all(rs.filter(function(r){return OBSOLETE.test(new URL(r.url).pathname)})
     .map(function(r){return c.delete(r)}))})}).catch(function(){})}))}).then(function(){return trimImg(220)});
 if(level===2)return caches.delete(IMG).catch(function(){});
 return caches.keys().then(function(keys){
  var olds=keys.filter(function(n){return n!==V&&coreNum(n)>=0})
   .sort(function(a,b){return coreNum(b)-coreNum(a)});
  var keepCore=olds[0];
  return Promise.all(keys.filter(function(n){return n!==V&&n!==IMG&&n!==keepCore})
    .map(function(n){return caches.delete(n)}))
   .then(function(){if(!keepCore)return;return caches.open(keepCore).then(function(c){
     return c.keys().then(function(rs){return Promise.all(rs.filter(function(r){
       return /\.json$/i.test(new URL(r.url).pathname)}).map(function(r){return c.delete(r)}))})})});
 }).catch(function(){});
}
function fetchCore(u,want){
 /* 舊快取雜湊相同就重用；否則繞過 HTTP 快取下載，逐檔最多 3 次，雜湊不符當失敗重試。 */
 return caches.match(u,{ignoreSearch:true}).then(function(r){
  if(!r)return null;return r.clone().arrayBuffer().then(function(b){
   return sha(b).then(function(h){return h===want?b:null})}).catch(function(){return null});
 }).then(function(b){
  if(b)return b;
  var attempt=0;
  function go(){attempt++;
   return fetch(u,{cache:'no-store',credentials:'same-origin'}).then(function(r){
    if(!r||r.status!==200)throw new Error(u+' HTTP '+(r&&r.status));
    return r.arrayBuffer();
   }).then(function(buf){return sha(buf).then(function(h){
     if(h!==want)throw new Error(u+' hash mismatch');return buf})})
   .catch(function(err){if(attempt>=3)throw err;return sleep(attempt*900).then(go)});
  }
  return go();
 });
}
function installCore(){
 var urls=Object.keys(CORE),got={},i=0;
 function worker(){if(i>=urls.length)return Promise.resolve();var u=urls[i++];
  return fetchCore(u,CORE[u]).then(function(b){got[u]=b;return worker()})}
 return freeSpace(1).then(function(){
  return Promise.all([worker(),worker(),worker(),worker()]);
 }).then(function(){
  /* 全部核實齊全才寫入；配額不足逐級清理後重寫，仍不足就拋錯令安裝失敗、舊版保留。 */
  var level=1,fails=0;
  function putAll(){return caches.open(V).then(function(c){
    var chain=Promise.resolve();
    urls.forEach(function(u){chain=chain.then(function(){
      return c.put(u,new Response(got[u],{status:200,headers:{'Content-Type':mime(u)}}))})});
    return chain;
   }).catch(function(err){fails++;
     /* 瀏覽器刪除快取後配額回收可以遲幾十秒（本機實測）：逐級清理後
        再等候重試，唔好一次配額錯誤就放棄成版。 */
     if(fails>9)throw err;
     if(level<3){level++;return freeSpace(level).then(function(){return sleep(1500)}).then(putAll)}
     return sleep(Math.min(3000*fails,12000)).then(putAll)})}
  return putAll();
 }).then(function(){
  /* 非關鍵檔（圖示／私隱／授權／入口圖）逐檔容錯，缺一檔不阻升級。
     v186 起：三檔圖示改為先繞過快取向網絡取新版（換圖示時舊用戶才會真正
     換到新圖），取不到才沿用舊快取副本；其餘 F2 檔沿用舊行為。 */
  var ICONS=['./icon-192.png','./icon-512.png','./icon-maskable-512.png'];
  return caches.open(V).then(function(c){return Promise.all(F2.map(function(u){
   function fromCache(){return caches.match(u,{ignoreSearch:true}).then(function(r){
     if(r)return c.put(u,r.clone());}).catch(function(){})}
   if(ICONS.indexOf(u)>=0){
    return fetch(u,{cache:'no-store'}).then(function(resp){
     if(resp&&resp.status===200)return c.put(u,resp);
     return fromCache()}).catch(function(){return fromCache()});
   }
   return caches.match(u,{ignoreSearch:true}).then(function(r){
     if(r)return c.put(u,r.clone());
     return fetch(u,{cache:'no-store'}).then(function(resp){
       if(resp&&resp.status===200)return c.put(u,resp)})}).catch(function(){});
  }))});
 });
}
self.addEventListener('install',function(e){
 var wasUpdate=!!self.registration.active;
 e.waitUntil(installCore().then(function(){
  if(wasUpdate)return caches.open(V).then(function(c){
   return c.put('./__zzyg-update',new Response('1'))}).catch(function(){});
 }).then(function(){return self.skipWaiting()}));
});
self.addEventListener('activate',function(e){
 e.waitUntil(caches.keys().then(function(keys){
  var hadOld=keys.some(function(n){return n!==V&&coreNum(n)>=0});
  var marker=caches.open(V).then(function(c){return c.match('./__zzyg-update')}).catch(function(){return null});
  return Promise.all(keys.filter(function(x){return x!==V&&x!==IMG}).map(function(name){
   return caches.open(name).then(function(c){
    return c.keys().then(function(reqs){
     return Promise.all(reqs.filter(function(r){return !KEEP.test(new URL(r.url).pathname)})
      .map(function(r){return c.delete(r)}));
    }).then(function(){return c.keys()}).then(function(left){
     if(!left.length)return caches.delete(name);
    });
   }).catch(function(){});
  })).then(function(){return trimImg(220)})
   .then(function(){return self.clients.claim()})
   .then(function(){return marker}).then(function(m){
    hadOld=hadOld||!!m;
    /* 已卡舊版的頁面沒有新版監聽器：由本檔把已開啟頁面導航一次。
       啟用每版只一次，故不會循環；首次安裝（無舊核心）不打擾。 */
    if(!hadOld)return;
    return self.clients.matchAll({type:'window'}).then(function(cs){
     /* 不可等導航完成：導航請求要等本版啟用完成才處理，互相等待會卡住數分鐘
        （本機實測）。只發出導航，啟用隨即完成。 */
     cs.forEach(function(cl){
      try{if(new URL(cl.url).origin!==self.location.origin)return}catch(err){return}
      cl.navigate(cl.url).catch(function(){});
     });
    }).catch(function(){});
   });
 }));
});
self.addEventListener('fetch',function(e){
 if(e.request.method!=='GET')return;
 var url;try{url=new URL(e.request.url)}catch(err){return}
 if(url.origin!==self.location.origin)return;
 var base='./'+url.pathname.split('/').pop();
 if(e.request.mode==='navigate'){
  var target=(base==='./privacy.html')?'./privacy.html':'./index.html';
  e.respondWith(caches.open(V).then(function(c){return c.match(target)}).then(function(r){
   if(r)return r;
   return fetch(e.request).catch(function(){return caches.match('./index.html')});
  }));
  return;
 }
 if(CORE[base]||F2.indexOf(base)>=0){
  /* 核心只出本版已核實快取，永不混舊版程式；快取被系統回收時才上網補回。 */
  e.respondWith(caches.open(V).then(function(c){return c.match(base)}).then(function(r){
   if(r)return r;
   return fetch(e.request).then(function(resp){
    if(resp&&resp.status===200){var cl=resp.clone();
     caches.open(V).then(function(c){return c.put(base,cl)}).catch(function(){})}
    return resp;
   }).catch(function(){return new Response('',{status:504})});
  }));
  return;
 }
 if(IMGFIRST.test(url.pathname)){
  /* 圖片包網絡優先（v196 起，v197 擴至全部圖片類資料包 IMGFIRST）：cache-first
     永不驗證令換圖到不了用家（見檔頭）。在線：繞過 HTTP 快取取新版、回寫
     zzyg-img 後出新版；非 200 或離線／失敗：出快取舊包，無快取才 504。
     離線行為與舊制一致。 */
  var netFirst=fetch(e.request.url,{cache:'no-store',credentials:'same-origin'}).then(function(resp){
   if(resp&&resp.status===200){var cl=resp.clone();
    return caches.open(IMG).then(function(c){return c.put(e.request,cl)})
     .then(function(){return trimImg(220)}).then(function(){return resp})
     .catch(function(){return resp})}
   return caches.open(IMG).then(function(c){return c.match(e.request)}).then(function(r){
    return r||caches.match(e.request)}).then(function(r){return r||resp});
  }).catch(function(){
   return caches.open(IMG).then(function(c){return c.match(e.request)}).then(function(r){
    return r||caches.match(e.request)}).then(function(r){
     return r||new Response('',{status:504})});
  });
  e.waitUntil(netFirst.catch(function(){}));
  e.respondWith(netFirst);
  return;
 }
 e.respondWith(
  caches.open(IMG).then(function(c){return c.match(e.request)}).then(function(r){
   return r||caches.match(e.request);
  }).then(function(r){
   if(r&&(UNVERSIONED.test(url.pathname)||VOICE.test(url.pathname))){
    /* 背景核對：UNVERSIONED 舊包沿用原有背景更新；voice 錄音包（v197）先出
       快取不阻塞出聲，背景以 no-cache 條件請求核對——未變只回 304 不重下載
       全包（每包 0.2–3.2 MB），有新版才回寫快取、下次開啟生效。 */
    var bgf=VOICE.test(url.pathname)
     ? fetch(e.request.url,{cache:'no-cache',credentials:'same-origin'})
     : fetch(e.request);
    e.waitUntil(bgf.then(function(resp){
     if(resp&&resp.status===200)return caches.open(IMG).then(function(c){return c.put(e.request,resp)})}).catch(function(){}));
    return r}
   if(r)return r;
   return fetch(e.request).then(function(resp){
    if(resp&&resp.status===200){var cl=resp.clone();
     caches.open(IMG).then(function(c){return c.put(e.request,cl)})
      .then(function(){return trimImg(220)}).catch(function(){})}
    return resp;
   }).catch(function(){return new Response('',{status:504})});
  })
 );
});
