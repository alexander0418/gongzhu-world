# 宮主世界

## ▶ 開始遊戲

### [點這裡開始玩宮主世界](https://alexander0418.github.io/gongzhu-world/)

3D 開放世界動作遊戲，手機、電腦打開網址就能玩，不用下載。

## 遊戲內容

- 3D 開放世界：主城、山區、雪地、叢林，中央舞台溫泉安全區，旁邊有酒屋和小魅魔 NPC；房子可進、NPC 可交易、地圖顯示酒屋位置
- 15 隻角色（SSR / SR）：星澪、梓晴、學院凜、璃月、炎華、霜音、雷音、森羅、嵐緋、海璃、風鈴、櫻乃、夢璃、陽葵、鈴音；每隻技能都有實體特效（水浪、真樹、冰凍、火焰、閃電劈怪麻痺、龍捲風吸怪、泡泡困怪、黑色小音符），風鈴自帶弓箭，嵐緋女機甲能飛
- 抽卡：角色池、武器池、車輛池分開，SSR 10% / SR 30% / R 60%，角色池 60 抽保底、武器池 50 抽保底；重複角色轉化為「命」（最高 5 命），重複武器最高 3 命；裝備只有衣服和褲子
- 等級雙軌：帳號等級最高 99，管主線與星門解鎖（帳號 Lv.20 開星穹星球）；每隻角色獨立等級最高 80，戰鬥數值看角色等級；70→80 需要突破素材（星塵碎片打小怪、精英核心打精英怪、巨獸結晶打巨型怪，也能在商店用金幣／星幣兌換）
- 野怪 24 種（小怪／精英／巨型，頭上顯示名字與種類），在各自地盤散步巡邏、發現玩家才追擊；10 國 Boss 在地圖最邊緣依序解鎖，星穹星球 5 大 Boss 血量一隻比一隻高；打 Boss 可以升等，但升等不回血
- 跑車與機車、開車切歌、岩漿跑酷、翻滾無敵幀、快速吃食物、手機橫屏
- 音樂：一般畫面與選單同一首交響樂延續播放、淡入淡出；Boss 進場特寫後放戰鬥曲；酒屋專屬音樂；開車歌單可切歌

## 操作

- 手機：虛擬搖桿移動，按鈕攻擊、技能、大招、跳躍滑翔、翻滾
- 電腦：WASD 移動，E 開選單，F 互動，M 地圖，Esc 關選單

## 製作方式

- 前端：Three.js 網頁 3D，HTML / CSS / JavaScript，單一遊戲主程式 `assets/game.js`（含世界生成、戰鬥、技能特效、抽卡、存檔、音樂場景切換）
- 世界與玩法：地形、建築、舞台、傳送陣、跑酷關卡以程式生成；怪物 AI 為巡邏／發現追擊／風箏走位／衝撞與彈幕預警；Boss 有三階段、召喚、彈幕與進場特寫
- 角色與怪物模型：GLB 模型懶載入（用到才載），載入後綁骨並以程序動畫驅動走路、攻擊、技能姿勢；炎華保留原骨架動畫。GitHub Pages 版的模型與音樂以 `.b64.txt` 文字檔存放，遊戲載入時自動解碼回原始檔案，所以網址版與雲端版內容一致
- 存檔：本地帳號系統（帳號名稱＋密碼雜湊），進度存在瀏覽器，可匯出／匯入存檔碼搬移裝置
- 音樂：場景式 BGM 切換（交響樂／Boss／酒屋／開車），切換時 crossfade 淡入淡出，同一首不中斷
- 開發方式：玩法、系統、角色、數值與美術方向由作者設計，AI 輔助撰寫程式與整合素材

## 素材來源與授權

### 角色模型（15 隻，CC0 1.0）

模型已減面、壓縮貼圖並綁骨後放入遊戲。逐隻來源見 `assets/characters/LICENSES.md`，摘要：

- 星澪、梓晴、學院凜、璃月、霜音、雷音、森羅、嵐緋、海璃、風鈴、櫻乃、夢璃、陽葵、鈴音：Mint 免費模型庫 CC0 模型（https://mint.gg/free-3d-models）
- 炎華：Dawn to Dusk Games《3D Anime Female Mage Character》（CC0，https://dawn-to-dusk-games.itch.io/3d-anime-female-mage-character）

### 怪物與 Boss 模型（CC0 1.0）

野怪 24 種、10 國 Boss、星球 5 Boss、小魅魔 NPC 皆來自 Mint 免費模型庫 CC0 模型，已減面、壓縮貼圖並正規化尺寸。明細見 `assets/monsters/LICENSES.md`。

### 音樂

- 一般畫面／選單交響樂：德沃夏克《新世界交響曲》第二樂章 Largo，Musopen 錄音（Public Domain），來源 Wikimedia Commons；遊戲版取前段並做淡入淡出 loop
- Boss 戰鬥曲 Pantheon、酒屋 ONLY HUMAN：HoliznaCC0《PHONK - AURA FARMING》（CC0，Free Music Archive）
- 開車歌單 8 首：Superrichmimi、Lao Ban、SUPERARE、HoliznaCC0、Lopkerjo（CC0，Free Music Archive 逐首查證）
- 明細見 `assets/bgm/LICENSES.md`

CC0 法律文字：https://creativecommons.org/publicdomain/zero/1.0/

## 專案結構

- `index.html`：遊戲入口
- `assets/game.js` / `assets/game.css`：遊戲主程式與樣式
- `assets/characters/`：角色模型與立繪（GitHub 版為 `.b64.txt` 編碼檔）
- `assets/monsters/`：怪物與 Boss 模型
- `assets/bgm/`：背景音樂
- `assets/models/`：原創角色模型資料
