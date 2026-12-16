=== summary ===
# 質體 DNA 萃取與洋菜膠電泳 內容整理（依百十四共筆整理、對照百十三共筆）

> 2026/10/01 實驗課（周志銘）：少量質體 DNA 萃取（miniprep）＋洋菜膠膠體電泳。講義：plasmid mini-preparation_agarose gel electrophoresis 上課講義；影片：miniprep；共筆：百十四共筆 生化實 W5「少量質體 DNA 萃取、洋菜膠膠體電泳」（組長戴依宸，115. Oct. 08）。

## 1. 鹼萃取法（alkaline lysis）為什麼能只抽到質體 ⭐⭐
- 質體是**共價閉合環狀（CCC）＝超螺旋**，而且比染色體 DNA 小很多；染色體 DNA 是長的線狀片段。
- 鹼／SDS 讓細胞裂解、內容物變性 → 中和後，**變性的蛋白質與高分子量染色體 DNA 一起沉澱**，上清液留下質體 DNA（與 RNA）。

## 2. S1／S2／S3 三種溶液 ⭐⭐⭐
| 溶液 | 功能 | 成分與作用 |
|---|---|---|
| **S1** | **Resuspension**（懸浮菌體） | Tris-HCl pH 8.0（緩衝）、**EDTA**（螯合金屬離子、抑制 DNase）、glucose（增加黏稠度）、**RNase A**（分解 RNA，kit 才有） |
| **S2** | **Lysis**（裂解） | **NaOH**（強鹼破壞細胞膜、DNA 變性）＋ **SDS**；**輕輕上下顛倒 6–8 次、不可劇烈搖晃、不超過 2 分鐘**（否則染色體 DNA 斷裂） |
| **S3** | **Neutralization**（中和） | **Potassium acetate**（與 SDS 形成不溶的 PDS，帶走變性蛋白與染色體 DNA）＋ acetic acid（中和 NaOH）；加完放冰上 |

- **RNA 用 RNase A 去除，加在 S1**。S1 出問題 → 膠底有一團「low molecular weight nucleic acid」（殘留 RNA）。
- 傳統鹼萃取法沒有 RNase A；kit 的 S1 才有。
- 外觀變化：S1 混濁 → S2 變**澄清** → S3 出現白色沉澱。
- S2 不超過 2 分鐘的原因：鹼性太久，連**質體也會變性受損**；太用力搖則會把染色體 DNA 打斷、污染質體。
- 百十四共筆另列的 S1 成分（一般配方，非本課 kit 必有）：lysozyme（水解細胞壁）、sucrose（等張）、酸鹼指示劑（S2 後變藍、S3 後變回無色，確認有混勻）。

## 3. 管柱純化（silica spin column） ⭐⭐
| 步驟 | 條件 | 目的 |
|---|---|---|
| 吸附 | **低 pH、高離子強度、chaotropic salt（離液鹽）** | 核酸結合到 silica 膜上，雜質流過 |
| 洗 | W1 → WS（含 ethanol） | 洗掉雜質；最後**空轉 3 分鐘**除去殘留酒精 |
| 沖提（elution） | **高 pH（8.0–8.5）、低離子強度** | 核酸離開膜 → 用 EB（5 mM Tris-HCl pH 8.5）或 ddH₂O |

- Elution buffer 選 **TE buffer pH 8.0**（DNA 在 pH 7.4–8.0 最穩定）；PBS 是細胞與蛋白質實驗用的。
- 抽好的質體存 **−20 °C**，下週限制酶實驗用。

<div data-fig="alkaline-lysis"></div>

**不用管柱時：用酒精或異丙醇沉澱 DNA**（講義列出兩種；使用時機與比例依百十四共筆）

| | **乙醇**（ethanol） | **異丙醇**（isopropanol） |
|---|---|---|
| 用量 | 約 **2 倍**樣品體積的 95% 乙醇 | 約 **0.54–1 倍**樣品體積 |
| 適合 | 鹽類、多醣、蛋白質等雜質**少**的樣品；易揮發、不太影響後續實驗 | 雜質**較多**，或**體積大、濃度低**的樣品 |

- 其他常見的核酸萃取法：**有機溶劑萃取**（organic solvent extraction）、**磁珠萃取**（magnetic bead-based extraction）。管柱法的優點是簡便、省時、穩定。

## 4. Miniprep 流程（本實驗）
1. 1.5 mL 隔夜菌液離心（助教已處理）。
2. **200 µL S1** 懸浮 → **200 µL S2** 輕搖至澄清（≤ 2 分鐘）→ **300 µL S3** 輕搖、冰上。
3. 13,000 rpm 離心 10 分鐘 → 上清液到 spin column，10,000 rpm 1 分鐘。
4. 400 µL W1 → 600 µL WS 各離心 1 分鐘 → **空轉 8,000 rpm 3 分鐘**。
5. 換新管，加 **60 µL ddH₂O／EB**，室溫靜置 1 分鐘，8,000 rpm 3 分鐘收 DNA。
6. 取 3 µL DNA ＋ 3 µL 2× loading dye 跑膠。

**離心後要留哪一邊？**（百十四共筆）

| 階段 | 留下 |
|---|---|
| 收菌體 | **沉澱**（pellet） |
| S3 中和後 | **上清液**（supernatant） |
| 管柱吸附、清洗 | **管柱**，倒掉流出液 |
| 最後沖提 | **流出液**（eluate） |

## 5. 核酸定量（UV 260 nm）
- 核酸吸收峰 **~260 nm**：dsDNA ≈ A₂₆₀ × **50** µg/mL；ssDNA × 33；ssRNA × 40。

## 6. 洋菜膠電泳 ⭐⭐⭐
- DNA 帶**負電**（negative charge）（磷酸骨架）→ 往**正極**（anode (+)）跑。
- **跑得遠 = 分子小**。**洋菜膠濃度越高、孔隙越小 → 適合分離小分子**；兩個小片段分不開 → **提高濃度**。常用濃度 **0.3–2%**。
- 本學期設定：
  | 項目 | 本學期 |
  |---|---|
  | 介質 | **agarose（洋菜膠）**，微波加熱 1 分鐘溶解 |
  | 緩衝液 | **TAE buffer** |
  | 電泳槽 | **水平式平板電泳槽**（horizontal slab gel electrophoresis tank） |
  | DNA 染劑 | **Gel Green**（降到約 60 °C 才加，1:10000） |
  | 照膠 | **藍光 LED 燈箱**（Gel Green 不用 UV） |
  | 電壓 | 120 V、約 20 分鐘 |
- **Loading dye（樣品染料）≠ DNA 染劑**：loading dye 含 **bromophenol blue、xylene cyanol**（追蹤染料，看跑到哪）與 **glycerol**（增加密度讓樣品沉入 well）；DNA 染劑（Gel Green、EtBr）才是讓 DNA 在燈箱下顯色。
- 常見 DNA 染劑：**EtBr** 嵌入雙股之間、UV 下橙紅螢光、致癌；**acridine orange**（dsDNA 綠、ssDNA／RNA 紅）；**Gel Green** 較安全（Ames test 無致突變性）、更靈敏、可直接丟棄。

## 7. 質體型態與移動速度 ⭐⭐⭐
- 同樣大小：**超螺旋（SC）> 線狀（L）> 開環（OC, nicked）**（由快到慢）。
- 未切的質體常見兩條帶：下面是 SC、上面是少量受損的 OC。
- **鹼萃取法 vs kit 在膠上最明顯的差別是 RNA 條帶**：傳統鹼萃取法沒加 RNase A，膠的下方看得到 RNA；kit 的 S1 有 RNase A，看不到。兩者都能看到 SC、OC 等構型。
- 未切的質體**不能直接對 ladder 讀大小**：ladder 是線狀 DNA，SC 跑得比同長度的線狀快。

<div data-fig="plasmid-gel"></div>

| 膠上看到 | 可能原因 |
|---|---|
| 條帶很淡或沒有 | DNA 回收太少、上樣失敗 |
| OC 條帶明顯 | 部分質體有單股切口（nick） |
| 上樣孔附近有訊號 | 染色體 DNA 殘留 |
| 膠下方一團瀰散 | RNA 殘留或核酸降解 |
| 拖尾（smear） | 降解、樣品過量、雜質 |

## 8. 儀器注意事項
- 離心機：**樣品平衡**（sample equilibration）、蓋安全蓋、轉速、時間。
- 電源供應器：**電極方向**（DNA 往正極）、定電壓或定電流、時間。

## 9. 實驗學習單 10 題（I'm@TMU 作業，答案依百十四共筆） ⭐⭐
| 題目 | 答案 |
|---|---|
| Q1 核酸在緩衝液中的電性 | 帶**負電**（negative） |
| Q2 分子大小與膠濃度 | 濃度高、孔小 → 分離**小**分子；濃度低、孔大 → 分離**大**分子 |
| Q3 電泳緩衝液 | **TAE**（Tris-acetate-EDTA） |
| Q4 loading dye vs DNA 染劑 | loading dye：確認上樣、追蹤進度，glycerol 讓樣品下沉；DNA 染劑：結合 DNA，照光後顯示**真正的位置** |
| Q5 介質、加熱、染劑 | **agarose**、微波爐、**Gel Green** |
| Q6 離心機 | 對稱平衡、蓋安全蓋、確認轉速與時間 |
| Q7 電源供應器 | 電極方向、定電壓或定電流、時間 |
| Q8 鹼萃取法 vs 管柱的膠圖差異 | **RNA 條帶**的有無 |
| Q9 不同構型的移動速度 | **supercoiled ＞ linear ＞ open circular** |
| Q10 洋菜膠電泳的目的 | 分離不同大小的核酸、分析核酸大小 |

=== slides ===
# 講義重點（plasmid mini-preparation、agarose gel electrophoresis）

| 講義段落 | 重點 |
|---|---|
| 鹼萃取法 | 質體 CCC、小；鹼／SDS 變性後染色體 DNA 與蛋白一起沉澱 |
| S1 | Kit 版含 RNase A；傳統法沒有 |
| Silica 管柱 | 低 pH、高鹽、chaotropic salt 吸附；高 pH、低鹽沖提 |
| UV 定量 | 260 nm；dsDNA × 50 µg/mL |
| 電泳原理 Q1–Q3 | DNA 帶負電；膠越濃孔越小；本課程用 TAE |
| Q4 | loading dye vs DNA 染劑的差別 |
| Q5 | 介質 agarose、微波加熱、Gel Green |
| Q8–Q9 | 鹼萃取 vs kit 的差異；SC > L > OC |
| 1 kb DNA ladder | 250 bp、500、750 bp、1、1.5、2、2.5、3、4、5、6、8、10 kb |

=== exam ===
# 考點分析

## 🔥 高頻考點
- **S1 = resuspension、S2 = lysis、S3 = neutralize**（114 連考三題）。
- **RNase A 加在 S1**；elution 用 **TE pH 8.0**。
- 照膠用**藍光 LED**、染劑 **Gel Green**、緩衝液 **TAE**、介質 **agarose**、**水平式**電泳槽。
- 移動速度 **SC > L > OC**；跑得遠的分子小；小片段分不開要**提高**膠濃度。
- 鹼萃取法 vs kit 的膠圖差別：**RNA 條帶**（學習單 Q8）。
- Loading dye 成分（複選）：bromophenol blue、xylene cyanol、glycerol（沒有 Orange G）。

## 📝 出題模式
- 單選以中文題幹為主，常強調「**本學期**」用的試劑。
- 手寫題：給 pTMU 電泳圖，問線狀或環狀、lane 2 的低分子量核酸是什麼（RNA）、哪個 buffer 出錯（S1）、解釋雙切結果。

## ⚠️ 陷阱整理
| 容易選錯 | 正確 |
|---|---|
| ✗ 照膠用 UV | ✓ **藍光 LED**（Gel Green）；EtBr 才要 UV |
| ✗ 染劑是 EtBr | ✓ 本學期 **Gel Green** |
| ✗ Elution buffer 用 PBS | ✓ **TE pH 8.0**（或 EB pH 8.5） |
| ✗ S2 要用力搖勻 | ✓ **輕輕顛倒**，否則染色體 DNA 斷裂污染 |
| ✗ OC 比線狀跑得快 | ✓ **SC > L > OC** |
| ✗ Loading dye 讓 DNA 顯色 | ✓ Loading dye 是追蹤與增加密度；顯色靠 DNA 染劑 |
