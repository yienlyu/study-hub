=== summary ===

# SDS-PAGE 鑄膠、電泳與染色 內容整理（依百十四共筆整理、對照百十三共筆）

> 2026/11/26 W12 鑄膠、2026/12/10 W14 電泳與染色（鄭嘉雄）。講義：SDS-PAGE Gel preparation、SDS-PAGE electrophoresis；今年沒有錄影。共筆：百十四共筆 生化實 W11「SDS-PAGE 膠體製備」、W6「SDS-PAGE 蛋白質電泳」、百十三共筆 W7、W8。
> 📌 第 6–7 節依 W14 講義整理，已和百十四共筆電泳篇逐項核對；補充與不一致處見「百十四共筆補充（W6 蛋白質電泳）」。

## 1. 原理 ⭐⭐⭐

- **SDS**（sodium dodecyl sulfate，陰離子界面活性劑）讓蛋白質**變性**（denaturation）並包上**均勻的負電** → 電荷／質量比相同，只剩**分子量**（molecular weight）決定移動速度。
- 蛋白質往**正極**（anode (+)）跑；**分子量大跑得慢、小的跑得遠**。
- **膠濃度（T%）越高、孔越小、跑得越慢**，適合分離小蛋白。

## 2. 膠的成分 ⭐⭐⭐

| 成分                                               | 作用                                                               |
| -------------------------------------------------- | ------------------------------------------------------------------ |
| **Acrylamide**                                     | 單體，聚合成直鏈的**主要結構**；**有神經毒性**                     |
| **Bis-acrylamide**（N,N′-methylene-bisacrylamide） | **交聯劑**（cross-linker），連接直鏈形成網狀孔洞（沒有它膠不會凝） |
| **APS**（ammonium persulfate）                     | **提供自由基**，啟動聚合                                           |
| **TEMED**                                          | **催化劑**，傳遞電子、穩定自由基                                   |
| SDS                                                | 讓蛋白質變性、帶負電                                               |
| Tris-HCl                                           | 緩衝（上膠 pH 6.8、下膠 pH 8.8）                                   |

- APS 和 TEMED **最後鑄膠時才加**；加越多聚合越快、鏈越短、膠的彈性越差。
- 實作只加 APS、TEMED，但**老師強調上、下膠裡其他化學物質也要知道，可能會考**（百十四共筆）。
- **T%** ＝（acrylamide ＋ bis 的重量 g）÷ 膠體總體積 mL × 100%。用 30% acrylamide 配：下膠 30% × 1333/4000 ≈ **10%**；上膠 30% × 266/2000 ≈ **4%**。
- **β-mercaptoethanol 不是膠的成分**（它在 sample buffer）；**PAGE 是縮寫不是成分**。

## 3. 上膠與下膠 ⭐⭐⭐

|      | **上膠 stacking gel**                           | **下膠 running／resolving gel** |
| ---- | ----------------------------------------------- | ------------------------------- |
| pH   | **6.8**                                         | **8.8**                         |
| 濃度 | 低（孔大）                                      | 高（依蛋白大小調整）            |
| 功能 | **濃縮（stack）**蛋白質，讓所有樣品在同一起跑線 | **分離**不同分子量的蛋白質      |

- Running buffer（Tris-glycine）**pH 8.3**；sample buffer pH 6.8。**pH 最低的是上膠（6.8）**。
- **Stacking 機制**：在 pH 6.8 的上膠中 **glycine 幾乎不帶電、跑最慢**，**Cl⁻ 跑最快**，蛋白質被夾在中間濃縮成一條線 → 順序（負極 → 正極）：**Glycine – Protein – Chloride**。進入 pH 8.8 下膠後 glycine 帶負電加速超過蛋白質，蛋白質開始依分子量分離。

<div data-fig="sds-stacking"></div>

## 4. Sample buffer ⭐⭐⭐（老師說會考）

今年 W14 講義 p.2 的配方（五個成分和作用都要會，藥劑名寫英文）：

| 成分                            | 講義濃度        | 作用                                                    |
| ------------------------------- | --------------- | ------------------------------------------------------- |
| **Tris-HCl pH 6.8**             | 250 mM          | 緩衝（buffer）                                          |
| **SDS**                         | 10%             | 讓蛋白質變性（denature）、給負電                        |
| **Glycerol**                    | 30%             | **增加密度**（increase sample weight），讓樣品沉入 well |
| **β-mercaptoethanol**（或 DTT） | 5%（DTT 0.5 M） | **還原劑，打斷雙硫鍵**（disulfide bonds）               |
| **Bromophenol blue**            | 0.02%           | 藍色追蹤染料（dye front）                               |

- **為什麼要加甘油？**（考古考過，講義只列成分、沒有解釋）
  - 甘油比水重，讓**樣品的密度大於上方的 running buffer** → 加樣時樣品會**靠重力自己沉到 well 底部**，不會飄起來擴散到緩衝液裡、也不會溢到隔壁孔造成汙染。
  - 實務上的好處：tip **不必硬插到 well 底部**，在孔口慢慢打就會自己沉下去（113 共筆「問題與討論」第 1 題的答法：「增加樣本的重量，方便 load sample 不用把 tip 插到很下面，可藉由重力自然往下掉進 well 裡」）。
  - ⚠️ 不要和 **bromophenol blue** 搞混：讓你「看得到」樣品、追蹤電泳跑到哪裡的是溴酚藍；甘油只負責**沉下去**。
- 加熱變性：**今年 W14 講義是 100 °C 水浴 5 分鐘**，再 13,000 rpm 離心 1 分鐘；百十四 W11 共筆寫 95 °C 10 分鐘。考「本學期」時依講義。
- **nX buffer 的配法**：1 份 buffer ＋ (n − 1) 份樣品。
  - 3X、總量 150 µL → **SB 50 µL ＋ P 100 µL**。
  - **今年實作：5X，樣品 20 µL ＋ buffer 5 µL ＝ 25 µL**（1 份 buffer ＋ 4 份樣品）。
  - 5X、well 最多 25 µL → 樣品最多 20 µL；要放 40 µg → 樣品濃度至少 **2 µg/µL**。

## 5. 鑄膠流程（W12，11/26）

今年講義四步：**架設鑄膠器 → 製作下層膠 → 製作上層膠 → 取出膠片**。

- 器材（BIO-RAD）：casting stand（鑄膠器底板）、casting frame（夾板）、**short plate（短玻璃片）**、**spacer plate（分隔玻璃片）**、comb（齒梳）、sample loading guide（分隔加注器）、buffer tank and lid（電泳槽）、parafilm。

|                    | **下層膠（running）**                              | **上層膠（stacking）**                             |
| ------------------ | -------------------------------------------------- | -------------------------------------------------- |
| 預混液（每組一管） | **Lower buffer（pH 8.8）**、acrylamide、SDS、ddH₂O | **Upper buffer（pH 6.8）**、acrylamide、SDS、ddH₂O |
| 加 **10% APS**     | **50 µL**                                          | **25 µL**                                          |
| 加 **TEMED**       | **5 µL**                                           | **5 µL**                                           |
| 混勻後             | 置於**冰上**                                       | 置於**冰上**                                       |
| 注膠               | 加到**標定線** → **加滿水**                        | 加到**滿** → **插入齒梳**                          |
| 凝固               | 約 **30 分鐘**                                     | 約 **30 分鐘**                                     |

1. 組裝：short plate 朝自己、spacer plate 在後，底部對齊夾進 casting frame，放上 casting stand；先注水測漏。
2. **下膠**（separating (resolving) gel）：預混液加 APS、TEMED → 輕輕顛倒混勻（不可產生氣泡）→ 放冰上（減慢聚合，爭取注膠時間）→ 注到標定線。
3. **上面加水壓膠**：讓膠面平整、隔絕空氣（氧氣會抑制自由基聚合）、排出氣泡（113 共筆：異丙醇效果更好）。
4. 倒掉水 → 上膠加 APS、TEMED → 注滿到 short plate 上緣 → **插齒梳**（insert the comb）。
5. 凝固後取出膠片，用擦手紙包好保存。

- 凝固不均：溫度太低或 APS／TEMED 沒混勻（可增加 APS、TEMED 的量，玻璃片要洗乾淨）；有氣泡會讓色帶扭曲或出現直線條。
- 注膠時 pipette 不要打到底，避免產生氣泡；已有氣泡就稍微傾斜，讓它浮到表面破掉。
- 組裝時 spacer plate 的字朝前；一手壓中央、一手扣卡榫，避免玻璃受力不均破裂。

## 6. 電泳與染色（W14，12/10） ⭐⭐⭐

### 步驟（今年講義）

1. **架電泳槽**：膠片放入電泳槽，加 **Tris-glycine buffer（pH 8.3）**；負極側液面到玻璃片頂端，正極側液面高過膠片底部。
2. **處理樣本**：蛋白質 B、P 各取 **20 µL**，各加 **5 µL 5X sample buffer**（標 BS、PS）→ 混勻、裝防爆夾 → **100 °C 煮 5 分鐘** → 13,000 rpm 離心 1 分鐘。
3. **上樣**：第 1 孔 **protein marker 5 µL**（老師加），第 2、3 孔 BS、PS 各 **20 µL**。
4. **電泳**：**168 V、60 分鐘**。負極在上、正極在下，帶負電的蛋白質往下跑。
5. **拆膠**：移除玻璃片、**去掉上層膠**（remove the stacking gel），只留下層膠。
6. **洗膠**：清水洗 3 次，再換清水搖 5 分鐘、重複 3 次 → 目的是**洗掉 SDS**。
7. **染色**：加 **CBB G-250**，放震盪器上搖，條帶出現後**回收染劑**，清水再洗 3 次，放白板上拍照算分子量。

- 為什麼要洗掉 SDS：SDS 和 CBB 都帶負電會互斥，SDS 沒洗乾淨就染不上（或呈色變慢）。

### CBB G-250 vs R-250（講義 p.6，考古常考）

|                     | **G-250**（本學期用）                       | **R-250**                     |
| ------------------- | ------------------------------------------- | ----------------------------- |
| 溶解                | **水**（water）                             | **酸性溶液**（acid solution） |
| 游離態 → 結合蛋白後 | 紅 → **藍**                                 | 紅棕 → **深藍**               |
| 反應時間            | 2 分鐘內達平衡、1 小時內穩定                | 1 小時內                      |
| 偵測範圍            | 0–1 mg/mL，也用來**定量蛋白質**（Bradford） | 25 ng/mL 以上                 |
| 脫色（destain）     | **水**（water）                             | **醋酸**（acetic acid）       |
| 結構                | **多兩個甲基**（methyl groups）             | 少兩個甲基                    |

- CBB 在**酸性**條件下主要結合**鹼性胺基酸**（basic amino acids）：**Arg、Lys、His**；結合的染劑分子數約和蛋白質的**正電荷數**成正比。
- 膠染劑與定量試劑通常配成很酸的溶液，含 25–50% methanol。

### 看懂膠圖（講義 p.9）

_E. coli_ 表現重組蛋白：lane 1 全部蛋白（total protein）→ lane 2 誘導後（induction），**目標蛋白那條帶變粗** → lane 3 純化後（purified），**只剩一條帶**。

## 7. 估算分子量 ⭐⭐⭐

- **Rf = 蛋白質移動距離 ÷ dye front 移動距離**（同一個起點量起，介於 0–1）。
- 以 marker 的 **log（MW）對 Rf 作圖** → 直線、斜率為負；求回歸式與 **R²（要 > 0.99）** → 代入 BS、PS 的 Rf 求 log（MW）→ 取 10 的次方得分子量。
- 今年 marker 的條帶：180、135、100、75、63、48、35、25、17、11 kDa。
- 例：回歸式 log MW = −1.2 × Rf ＋ 2.4，蛋白質跑 4 cm、dye front 跑 8 cm → Rf = 0.5 → log MW = 1.8 → 約 **63 kDa**。
- ⚠️ 講義 p.17 圖上的 y = −0.113x ＋ 2.3082 和橫軸 Rf 對不起來（Rf = 1 代進去約 157 kDa，圖上卻落在最小的 marker 附近），應是用 marker 序號 1、2、3… 當 x 算的。寫報告要用自己的 Rf 重新回歸。
- **實驗報告要有**：染色圖、log MW vs Rf 圖、回歸式與 R²、算出的分子量。

<div data-fig="sds-mw-rf"></div>

## 8. 其他電泳

| 類型            | 特點                                                                |
| --------------- | ------------------------------------------------------------------- |
| **Native PAGE** | 不變性，依電荷＋大小＋結構分離；**保留活性 → 可在膠上分析酵素活性** |
| SDS-PAGE        | 變性，只依分子量                                                    |
| Gradient PAGE   | 膠濃度漸變，分得更開但製作麻煩                                      |
| Agarose         | 主要跑 DNA                                                          |

## 9. 疑難排解

- Marker 和樣品都**沒有往下跑**：**電極接反**、**running buffer pH 錯誤**。
- 染色後呈色很慢或很淡：**樣品量太少**、**SDS 沒洗乾淨**。

## ✍️ 我的上課筆記（W12 SDS-PAGE Gel preparation 講義手寫）

- **p.4 PAGE types**：Native PAGE 旁註「**no denature**」（不變性 → 保留酵素活性）；Gradient PAGE 旁註「**濃度 gradient**」（膠濃度呈梯度）。
- **p.6 SDS-PAGE Gel**：Stacking gel 旁註「**4% 固定**」；Resolution gel 旁註「**resolution n% 會調整**」→ 上膠一律 4%、大孔，只負責濃縮；下膠的百分比依要分離的蛋白大小調整（高 % 孔小分小蛋白、低 % 孔大分大蛋白）。

## ✍️ 我的上課筆記（W14 SDS-PAGE electrophoresis 講義手寫）

- **p.2 Protein Sample Buffer** 旁註「**會考！**」→ 五個成分、濃度與作用（見第 4 節）。
- **p.3 SDS 與 β-mercaptoethanol**：旁註「雙硫鍵斷裂、**構形會改變**」（S–S → 兩個 SH）。
- **p.6–7 染色**：畫線的是 G-250 的 **0–1 mg/mL**、**destain with water**，R-250 的 **25 ng/mL**、**destain with acetic acid**；以及 very acidic、25–50% methanol、酸性下結合 **basic amino acids（Arg、Lys、His）**。

## 百十四共筆補充（W6 蛋白質電泳）

**原理補充**

- **SDS** 破壞**疏水性交互作用與氫鍵**，讓多肽鏈展開；**雙硫鍵要靠 β-mercaptoethanol 或 DTT** 才會斷。
- **為什麼會 stacking**：Cl⁻ 快速往前、glycine（pI ≈ 6.0，在 pH 6.8 幾乎不帶淨電荷）落後 → 中間形成離子很少的 **ion empty layer** → **電阻高、局部電壓梯度大** → 蛋白質被壓成一條細帶。進入 pH 8.8 下膠後 glycine 重新帶負電、超前，這一層消失，開始依大小分離。
- **Bromophenol blue** 分子很小，跑在所有蛋白質最前面 → 用來看進度，也是算 Rf 的基準（dye front）。
- **CBB 染色**：酸性下 Arg、Lys、His 側鏈**質子化帶正電** → 帶負電的 CBB 以**靜電＋疏水性交互作用**結合。
- **有毒性的成分**：acrylamide（神經毒）、SDS（傷眼）、APS（傷黏膜與呼吸道）、TEMED（神經毒）。

**和今年講義不一致的地方（依講義）**

| 項目               | 百十四共筆                                           | 今年講義                                 |
| ------------------ | ---------------------------------------------------- | ---------------------------------------- |
| BS、PS 上樣量      | 各 15 µL                                             | 各 **20 µL**                             |
| 正極側 buffer 液面 | 到玻璃片底部                                         | **高過膠片底部**                         |
| Rf 的量法          | 原理段寫量到條帶**中心**，結果段寫量到條帶**最前緣** | 同一起點量起；自己量時每條帶用同一種量法 |

## 百十三共筆對照

- 百十三的樣品處理與 W11 百十四共筆相同（95 °C、10 分鐘），今年 W14 講義改為 100 °C、5 分鐘。
- 配方表（上、下膠）兩屆共筆相同；今年課堂用預混液，自己加的 APS、TEMED 量不同（見第 5 節）。

=== slides ===

# 上課重點（W12 鑄膠、W14 電泳與染色講義）

## 📑 slides 重點：W14 SDS-PAGE electrophoresis（鄭嘉雄，18 頁）

| 頁                    | 重點                                                                                                                                     |
| --------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| p.2–3 Sample buffer   | 五個成分與作用（**會考**）；SDS 讓蛋白展開帶負電，β-ME 把 S–S 還原成 SH                                                                  |
| p.4–5 Electrophoresis | 負極在上、正極在下；running buffer **8.3**、上膠 **6.8**、下膠 **8.8**；glycine 在上膠幾乎不帶電，形成 ion empty layer，把蛋白夾成一條線 |
| p.6–8 Staining        | G-250 vs R-250；酸性下結合 **Arg、Lys、His**                                                                                             |
| p.9 Example           | E. coli 全蛋白 → 誘導後 → 純化後                                                                                                         |
| p.11–15 步驟          | 樣品 20 µL ＋ 5X buffer 5 µL、100 °C 5 分鐘、marker 5 µL、樣品上 20 µL、**168 V 60 分鐘**                                                |
| p.16–17 分子量        | log MW vs Rf，R² > 0.99                                                                                                                  |
| p.18 報告             | 染色圖、log MW vs Rf 圖、回歸式與 R²、樣品分子量                                                                                         |

## 📑 slides 重點：W12 鑄膠（鄭嘉雄，9 頁）

| 頁                        | 重點                                                                                                                                                                                         |
| ------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| p.2 Purpose               | 從樣品分離蛋白質：cell lysates、E. coli expression、其他萃取物                                                                                                                               |
| p.3 Introduction          | PAGE 三型（Native、SDS、Gradient）；sample buffer＝**SDS、β-ME、glycerol、bromophenol blue、Tris-HCl**；**boiling water bath**；染色用 **CBB G-250／R-250**                                  |
| p.4 PAGE types            | **Native**：不變性、保留酵素活性，依分子量＋結構、pI 分離；**SDS**：SDS＋加熱變性，只依分子量；**Gradient**：膠濃度漸變，依分子量、提高解析度                                                |
| p.5 Polyacrylamide matrix | acrylamide 在水溶液中聚合，**bis（methylenebisacrylamide）交聯**成三維網狀；**APS 產生自由基**；**TEMED 幫忙傳遞電子**                                                                       |
| p.6 SDS-PAGE gel          | 成分：SDS、acrylamide、APS、TEMED；**stacking gel 4%、大孔、濃縮蛋白**；**resolution gel** 百分比可變，**高 % 小孔、低 % 大孔**，依分子量分離                                                |
| p.7 Casting               | 架設鑄膠器 → 下層膠 → 上層膠 → 取出膠片；BIO-RAD 器材名稱                                                                                                                                    |
| p.8–9 下／上層膠          | 下：lower buffer **pH 8.8**，**10% APS 50 µL ＋ TEMED 5 µL**，冰上，加到標定線、加滿水，約 30 分鐘；上：upper buffer **pH 6.8**，**APS 25 µL ＋ TEMED 5 µL**，冰上，加滿、插齒梳，約 30 分鐘 |

- ⚠️ 今年用的是**預混好的上／下層膠混合液**，只自己加 APS、TEMED；113 共筆列的是完整配方（APS 20／10 µL、TEMED 2 µL），兩者用量不同，考「本學期」時依今年講義。

## 📒 百十三共筆重點（W7、W8：SDS-PAGE）

| 段落             | 重點                                                                                                           |
| ---------------- | -------------------------------------------------------------------------------------------------------------- |
| 下膠配方（4 mL） | 30% acrylamide (37.5:1) 1333 µL、1 M Tris pH 8.8 1500 µL、10% SDS 40 µL、10% APS 20 µL、TEMED 2 µL、水 1105 µL |
| 上膠配方（2 mL） | 30% acrylamide 266 µL、1 M Tris pH 6.8 250 µL、10% SDS 20 µL、10% APS 10 µL、TEMED 2 µL、水 1452 µL            |
| Sample buffer    | Tris pH 6.8、4% SDS、5% 2-ME、0.15 M DTT、20% glycerol、0.01% bromophenol blue                                 |
| T%               | (acrylamide ＋ bis) ÷ 總體積                                                                                   |
| Rf               | 蛋白質距離 ÷ dye front 距離                                                                                    |
| 器材             | casting stand、comb、spacer plate、short plate、casting frame、plastic seal                                    |
| 毒性             | acrylamide 神經毒、SDS 傷眼、APS 傷黏膜、TEMED 神經毒                                                          |

=== exam ===

# 考點分析

## 🎙️ 老師課堂提示

- **Sample buffer 的成分與作用會考**（W14 講義 p.2）。
- 上、下膠裡 APS、TEMED 以外的化學物質也可能會考（百十四共筆 W11）。
- 問答題的藥劑名要寫**英文**（期末考須知）：SDS、glycerol、β-mercaptoethanol、bromophenol blue、Tris-HCl、acrylamide、bis-acrylamide、APS、TEMED、Coomassie brilliant blue。

## 🔥 高頻考點（114 鄭嘉雄老師部分共 43 題，是生化實驗考古最大宗）

- **APS 提供自由基、TEMED 傳電子、acrylamide 是主結構、bis 交聯**。
- **β-ME 打斷雙硫鍵**（β-ME breaks disulfide bonds）；**SDS 變性並給負電**；**glycerol 讓樣品下沉**。
- **上膠 pH 6.8、下膠 pH 8.8、running buffer pH 8.3**；上膠濃縮、下膠分離。
- Stacking 順序 (−) **Glycine – Protein – Chloride** (+)。
- 染色前**水洗去 SDS**；只染 **running gel**；CBB 結合 **Lys**。
- **G-250 比 R-250 多兩個甲基**。
- **Rf = A／C（蛋白質距離 ÷ dye front）**；**log MW vs mobility**。
- 配 sample buffer 的計算題（3X、5X）。
- 要測酵素活性用 **native gel**。

## 📝 出題模式

- 單選英文＋中文各半，同一概念常換句話重考（APS 的作用出現三次）。
- 複選：呈色慢的原因（樣品少、SDS 未除）、蛋白質不動的原因（電極反、buffer pH）。
- 配合題（25 分）：Dr. Cheng 把蛋白 A、B 標籤弄混，用 SDS-PAGE 材料設計實驗並畫圖。

## ⚠️ 陷阱整理

| 容易選錯                         | 正確                                                            |
| -------------------------------- | --------------------------------------------------------------- |
| ✗ SDS 是聚合必需的               | ✓ 聚合需要 acrylamide、bis、APS、TEMED；**SDS 不是**            |
| ✗ APS 傳遞電子                   | ✓ APS **產生自由基**（generates free radicals）；TEMED 傳遞電子 |
| ✗ 大蛋白跑得快                   | ✓ **大蛋白跑得慢**（larger proteins migrate slower）            |
| ✗ 高濃度膠跑得快                 | ✓ 高濃度膠孔小、**跑得慢**                                      |
| ✗ 上膠 pH 8.8                    | ✓ 上膠 **6.8**、下膠 **8.8**                                    |
| ✗ 染上膠和下膠                   | ✓ 拆膠時去掉上膠，**只染下膠**                                  |
| ✗ G-250 用醋酸脫色               | ✓ G-250 用**水**；R-250 才用 **acetic acid**                    |
| ✗ 洗膠是為了去鹽                 | ✓ 洗膠是為了**去 SDS**                                          |
| ✗ 3X buffer：SB 3 µL ＋ P 150 µL | ✓ 總量 150 µL：**SB 50 ＋ P 100**                               |
