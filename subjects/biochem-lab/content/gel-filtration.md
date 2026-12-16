=== summary ===
# 膠體過濾（Gel filtration） 內容整理（依百十四共筆整理、對照百十三共筆）

> 2026/11/12 W10 實驗課（陳顧中）：用 Sephadex G-50 分離 BSA 與 methyl orange。講義：gel filtration principle、protocol、圖解；錄影：I'm@TMU「gel filtration principle」（24 分，課前預錄，重點見「上課重點」）；共筆：百十四共筆（生化實驗六）。

## 1. 原理 ⭐⭐⭐
- 又稱 **size exclusion chromatography（分子篩，molecular sieve）**：依**分子大小**分離。
- 膠珠有孔洞：**大分子進不去孔洞、走外面 → 先流出**；**小分子鑽進孔洞、路徑長 → 後流出**。
- 層析圖（X 軸時間、Y 軸吸光值）：**最早的峰 = 最大分子，最晚的峰 = 最小分子**。

<div data-fig="gel-filtration"></div>

## 2. 優點與應用 ⭐
- 不受溫度、pH、離子強度、緩衝液組成影響 → 任何條件都能做；吸附很少；**沖提體積和分子量相關**（elution volume relates to molecular weight）。
- 應用：**去鹽（desalting）**、蛋白質純化、**估算未知蛋白的分子量**。

## 3. 三種樹脂 ⭐⭐
| 樹脂 | 材質 | 特性 |
|---|---|---|
| **Sephadex** | **dextran** 以 epichlorohydrin 交聯 | 高解析、快、回收率高；不會熔化，可高壓滅菌；**本實驗用 Sephadex G-50（分離 1,500–30,000 Da）** |
| **Sepharose** | **agarose**（去掉帶電多醣的 agar） | 分離範圍很廣、適合很大的分子與病毒；**40 °C 以上會熔、冷凍會壞**；pH 4–9 |
| **Sephacryl HR** | allyl dextran ＋ N,N′-methylene bisacrylamide | 機械強度高、pH 2–11、可用 SDS、尿素；實驗室與工業規模都可 |

- **Sepharose 2B／4B／6B**：數字 = agarose 百分比；**數字越大、孔越小、適合越小的分子**。
  | | 2B | 4B | 6B |
  |---|---|---|---|
  | 分離範圍 | 70–40,000 kDa | 70–20,000 kDa | **10–4,000 kDa** |
  | % agarose | 2 | 4 | 6 |
- **選樹脂第一個要考慮：optimal MW separation range（最適分離範圍）**。老師：要分離的蛋白質**兩個都落在可用範圍內最好**；至少一個在範圍內勉強可以；兩個都在範圍外最糟，會一起很快沖出來。
- 10³ Da ＝ **kDa**（例：2B 的 70×10³–40×10⁶ ＝ 70 kDa–40,000 kDa）。
- 管道的關係，**分離球形蛋白質效果最好**；形狀不規則的蛋白分離效果較差。

## 4. 影響分離的因素 ⭐⭐
- **Bed height（管柱高度）**：越高解析度越好，但太長流速太慢。
- **填充品質**（packing quality）：要均勻、無紋路、無氣泡。
- **流速**（flow rate）：要恆定、適當。
- 管柱體積與尺寸。
- 百十四共筆的三類因素：**介質**（matrix (medium)）（顆粒大小、均勻度、孔洞與樣品大小是否相近）、**管柱**（bed height、填充品質）、**實驗操作**（**流速越慢越好**、**樣品體積越大越差**、**黏稠度越高越差**）。
- **蛋白質來源不影響**分子量測定（114 考古）。

## 5. 本實驗（W10，11/12）
- 樣品：**BSA（約 67,000 Da）＋ methyl orange（約 400–600 Da，橘黃色染料）**，共 20 µL。
- 管柱：Sephadex G-50；沖提液：**1× PBS**。
- 步驟：
  1. 裝管柱：先加 PBS 到八分滿 → 加均勻的 G-50 懸浮液讓它自然沉降，到離上方管套約 0.5 cm（1–2 mL）→ 流乾後塞住。
  2. 上樣：20 µL 樣品**加在膠面正中央**，不能沿管壁加 → 打開讓樣品完全流入膠體 → 塞住。
  3. 收集：沿管壁慢慢加 PBS，維持 3–4 cm 液面；**每 10 滴收一管，共 10 管**。
  4. 分析：
     - **Methyl orange**：各取 100 µL 讀 **OD 450 nm**。
     - **BSA**：各取 50 µL ＋ 200 µL Bradford reagent，室溫 5 分鐘，讀 **OD 595 nm**（Bradford 的吸收峰；考題問 Bradford 波長答 **595**）。⚠️ 今年 protocol 兩種都有：總覽頁寫 OD 630，步驟頁與百十四共筆寫 OD 595；錄影說 ELISA reader 讀 630。
- 收集管數：錄影說收 8、9、10 根都可以；收 n 根就再拿 n 根新管稀釋加 Bradford，共 2n 管，每管取 100 µL 進 **96 孔盤**用 ELISA reader 讀值（methyl orange 組看 450、Bradford 組看 630）。
- 預期：**BSA 的峰在前、methyl orange 的峰在後**，兩個峰分得越開越好（作業依此給分）。

=== slides ===
# 上課重點（gel filtration principle、protocol 講義＋錄影）

## 📑 slides 重點

| 講義頁 | 重點 |
|---|---|
| 原理 | 分子篩，依大小分開球狀蛋白質；最常用 Sephadex（細菌 dextran 交聯） |
| Gel materials | Sepharose（agarose）、Sephadex（dextran）、Sephacryl（allyl dextran ＋ bis） |
| Advantages | 不受溫度、pH、離子強度影響；吸附少；沖提體積對應分子量 |
| Applications | Desalting、純化、估分子量 |
| 影響因素 | 流速、管柱體積與尺寸 |
| Protocol | Sephadex G-50、1× PBS、BSA ＋ methyl orange；OD 450 ／ Bradford OD 595（步驟頁；總覽頁寫 630） |
| 作業評分 | 兩峰分開一格 90 分；沒分開 88 分；與預期相反 85 分 |

## 🎙️ 上課錄影重點（陳顧中，gel filtration principle 預錄影片）
- **[00:27] 開場比喻**：販賣機裡的**硬幣分流器**，管道有大有小、把不同大小的硬幣分開，和 gel filtration 原理「一模一樣」。
- **[01:21] 分子篩**：就是分子大小的篩子。蛋白質純化方式一覽：大小 → gel filtration（**size-exclusion chromatography**，「可以記一下」）；疏水性 → HPLC；電荷 → **離子交換樹脂**（ion-exchange resin）；抗原抗體 → **親和性樹脂**（見「蛋白質純化與層析概論」）。
- **[04:27] 動畫**：大分子進不了珠珠、從外側**最先流出**；中型其次；小分子在管道裡流來流去、**停留最久、最晚出來**。
- **[06:27] Sepharose**：字尾 -ose 來自 **agarose（洋菜膠、菜燕）**。看型號表要看中間「**可用範圍**」那欄；以 2B 為例 70 kDa–40,000 kDa。兩個蛋白都落在範圍內最好、一個在範圍內勉強可以、兩個都在外面最糟。
- **[10:05] Sephadex**：字尾 dex 來自 **dextran（糊精，葡萄糖聚合物）**＋ epichlorohydrin（環氧氯丙烷）交聯；**最常用、最穩定**；**本實驗用 Sephadex G-50**。Gel filtration 分離**球形蛋白最好**，形狀不規則的效果較差。
- **[11:30] Sephacryl**：Sephadex 的工業改良版，名字取自 **bis-acrylamide（丙烯醯胺，有毒）**的鍵結方式；分離效果最好 → 又叫**高解析度（HR）**；用在大型工廠、大型實驗室，一般實驗室還是用 Sephadex。
- **[12:49] 優點**：**不受溫度、pH 等影響**（最簡單）；珠珠**幾乎不吸附蛋白質**；流出體積和分子大小相關。**應用**：純化、**desalting**（重組蛋白製程加了鹽 → 蛋白先出、鹽後出）、**估未知蛋白分子量**（打 5 個已知分子量的標準蛋白，未知蛋白落在 C、D 之間 → 用時間內插，不精準但可用）。
- **[15:03] 影響因素「很重要」——實驗失敗時討論要從這張表寫**：
  - 顆粒大小、穩定性、孔洞大小：**跟你的失敗無關**（大家用同一種珠珠）。
  - **Bed 高度**：越高分離越好，但等越久。
  - **填充品質**（packing quality）：這次自己填，影響很大。
  - **流速**（flow rate）：越慢分離越好（但越久）；這次實驗無法控制流速。
  - **樣品體積太大**、**太黏稠** → 效果變差。
- **[17:35] 三張層析圖**：管柱 85 cm、慢流速 → A、B、C 分開；**流速變快** → 分子量接近的 A、B 混在一起；**管柱縮到 19.5 cm 又流速快** → 連大分子 C 都快和 A、B 混在一起。
- **[19:03] 本實驗**：管柱只有約 10 cm；**珠珠很貴，用完全部回收**。專業實驗室用電腦控制流速與自動收集（近百萬元），管柱 30–40 cm、甚至半人高，要跑一兩天。
- **[21:12] 流程**：架管柱 → 填充 → 導入樣品 → 收集 → 計算；樣品是**已混好的 BSA（牛血清白蛋白）＋ 橘色小分子染劑**，buffer 是 **PBS**；上課有攝影機同步示範。
- **[22:31] 讀值**：收 8／9／10 根都可以；再拿同數量新管稀釋、加 **Bradford** → 共 2n 管，各取 100 µL 進 96 孔盤；讀 **450 nm（橘色染劑）**與 **630 nm（藍色＝蛋白）**，450 看黃色那組、630 看藍色那組，合成一張圖。預期 **BSA 先出、染劑後出**，分得越開越好。

=== exam ===
# 考點分析

## 🔥 高頻考點
- Gel filtration 又稱 **size exclusion chromatography**。
- 要收**最小**分子 → 選**最晚**的峰；最大分子 → 最早的峰。
- 第一個要考慮 **optimal MW separation range**；Sepharose **6B 孔最小**。
- 本學期樹脂 **Sephadex G-50**；**OD 450 nm 測 methyl orange**、BSA 用 Bradford。
- **不影響**分子量測定的是「蛋白質來源」（bed height、填充品質、流速都會影響）。

## 🎙️ 老師課堂提示
- **Size-exclusion chromatography**「可以記一下」；三種珠珠用字尾記材料：Seph**arose** ← agarose、Sepha**dex** ← dextran、Seph**acryl** ← (bis-)acrylamide（HR，高解析）。
- 影響因素那張表「很重要」，報告討論要用：**bed 高度、填充品質、流速、樣品體積、黏稠度**會影響；顆粒大小、穩定性、孔洞大小（大家都一樣）不是失敗原因。
- **流速越慢、管柱越長 → 分離越好**，代價是時間；分子量接近的蛋白最先被流速變快影響。
- 本實驗讀 **450（methyl orange）／630（Bradford 藍色蛋白）**；BSA 先出、染劑後出。

## 📝 出題模式
- 單選英文題幹，常附層析圖或 Sepharose 表格。
- 情境題：果汁中的 ascorbic acid（小分子）→ 選 6B。

## ⚠️ 陷阱整理
| 容易選錯 | 正確 |
|---|---|
| ✗ 小分子先流出 | ✓ **大分子先流出**（large molecules elute first） |
| ✗ Gel filtration = affinity chromatography | ✓ **Size exclusion** |
| ✗ 2B 孔最小 | ✓ **6B** 孔最小（agarose 6%） |
| ✗ 本實驗用 Sepharose G50 | ✓ **Sephadex G-50**（Sepharose 沒有 G 系列） |
| ✗ 450 nm 測 BSA | ✓ 450 nm 測 **methyl orange** |
| ✗ 樣品沿管壁加 | ✓ 加在**膠面正中央**；沖提液才沿管壁加 |

## 百十三共筆對照
- 百十三（生化實驗六）與百十四內容幾乎相同（原理、三種樹脂、影響因素、BSA＋methyl orange 步驟）。Sepharose 2B／4B／6B 的分離範圍、樹脂的耐熱與 pH 範圍是依 slides 補充，兩屆共筆都沒寫。
