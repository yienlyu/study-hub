=== summary ===

# 相關性到因果關係推論 內容整理（依百十四共筆整理、對照百十三共筆，陳偉仁）

> 依**百十四共筆 W13**（Association and Causation，115. Dec. 4；12/16 移入審稿資料夾的版本與先前相同）整理，並整合今年講義（48 頁）與 **12/4 錄影**；文末對照百十三共筆（Chapter 11）。
>
> 老師：「今天沒有計算，比較輕鬆」，都是邏輯：**四種相關性、必要／充分因子、Hill 準則**。

**學習目標**：①分辨 association 與 causation ②辨識四種相關性 ③必要因子 vs 充分因子 ④用 **Hill's criteria** 判斷相關性是否為因果。

## 1. 流行病學的目標與流程 ⭐

- 目標：研究疾病**自然史**（natural history）（如石綿 → 肺癌，誘導期約 20 年，所以要量 15–20 年前的暴露）、判定疾病程度（prevalence、incidence）、辨認**人、時、地**（person, place, time）的規律、**找出致因**、評估預防與治療。
- 流程：提出相關性假設 → 設計研究 → 收資料 → 檢定假設 → **排除其他解釋** → **評估因果**。
- **統計顯著既不是因果的必要條件，也不是充分條件**。

### 證據等級金字塔（由強到弱）

**RCT → cohort → case-control → cross-sectional → ecologic → case series**

- RCT 隨機分派，兩組可比性最高 → 證據最強；有危險的暴露無法隨機分派，只能做觀察性研究。
- **提醒**：金字塔太簡化——設計不好的 RCT 可能不如好的生態研究；**研究設計要依問題與情境選擇**。

## 2. Association vs causation ⭐⭐

- **Association（關聯性）是「觀察到的」；causation（因果關係）是「推論出來的」**（causal inference）。
- 用詞：**correlation**（通常只有生態研究用，沒有方向）、**relationship**（通常只有世代研究用，因為時序正確）、**association**（最常用，有方向：暴露 → 疾病）。
- Association：暴露和疾病一起出現的頻率**高於機率**（不是隨機發生）；統計上兩者**不獨立（statistical dependence）**。
- 描述關聯：**強度與方向**用 RR、OR、PPR（正相關＝危險、負相關＝保護）；**顯著與否**用 P 值、信賴區間（CI 含 1 → 不顯著）。

## 3. 四種相關性 ⭐⭐⭐

| 類型 | 說明 | 例子 |
|---|---|---|
| **Artifactual（spurious，人為／虛假）** | 由**機率或偏差**造成，實際上沒有關聯（選樣偏差、暴露或疾病測量偏差） | 母親孕期 X 光與兒童癌症：**病例母親過度回報** X 光暴露（**recall bias**）；改查病歷後兩組暴露率相同 |
| **Non-causal（非因果）** | 暴露與疾病都和**第三因子（干擾因子 confounder）**相關 | **喝咖啡與胰臟癌**：喝咖啡的人較常抽菸，控制抽菸後關聯消失 |
| **Causal – indirect（間接因果）** | 暴露經**中介因子（mediator／intermediate）**影響疾病：A → B → C | **飲酒 → HDL↑ → 心肌梗塞↓** |
| **Causal – direct（直接因果）** | 沒有中介因子，暴露直接導致疾病；**常見於傳染病** | **麻疹病毒 → 麻疹** |

- 先分 **real vs spurious**；real 再分 **causal vs non-causal**；causal 再分 **direct vs indirect**。
- **干擾因子**（confounder）：和暴露有關（**不管方向**，圖上畫雙箭頭），又是疾病的危險因子（**有方向**，干擾因子 → 疾病，單箭頭），而且**不在暴露 → 疾病的路徑上**；在路徑上的是中介因子。
- **中介因子一定在暴露和疾病之間的路徑上**；還是可能同時有直接效應。
- 大部分時候生物機轉不知道，**但不用等到知道機轉才判定因果**（例：孕期抽菸 → 早產，機轉不明，仍應勸孕婦戒菸）。
- **直接因果不比間接因果重要**，兩者都重要。
- 講義例子（T2DM → 生活品質，**睡眠是中介因子**（sleep is a mediator）、種族是修飾因子）：**百十三共筆寫「不會考」，但去年有考、全班錯同一題**——老師強調**會考中介因子**（mediators will be tested）。干擾與修飾因子下一堂課（W14）細講。

<div data-fig="four-associations"></div>

### 致因與因果因子

- **Cause**：發生在疾病之前的事件、狀況或特徵，沒有它疾病就不會發生（或會晚一點發生）。
- **Causal factor 三個條件**：①和結果**統計相關** ②**發生在結果之前（時序）** ③**改變因子會改變結果**（強度與方向）。

## 4. 因果圓派與必要／充分因子 ⭐⭐⭐（國考愛考）

- **Causal pie（Rothman）**：每一塊是 **component cause（組成因子）**；**一整個圓派 = 一個 sufficient cause（充分致因）**，是足以讓疾病發生的最小一組條件；**不同圓派代表不同機轉**，各自造成不同比例的疾病。
- **出現在每一個圓派裡的組成因子 = 必要因子（necessary cause）**。
- 圓派裡有多塊 → **沒有任何單一因子是充分因子**。

| | 必要 | 充分 | 例子 | 2×2 表的 0 |
|---|---|---|---|---|
| **必要且充分**（necessary and sufficient） | ✓ | ✓ | **第 21 對染色體三套 → 唐氏症**（幾乎不存在） | 暴露無病 = 0、未暴露有病 = 0 |
| **必要但不充分**（necessary but not sufficient） | ✓ | ✗ | ***M. tuberculosis* → 結核**（還要營養差、免疫差）；***H. pylori* → 非賁門胃腺癌**（還要抽菸、硝酸鹽食物）；**HIV → AIDS** | 未暴露有病 = 0 |
| **充分但不必要**（sufficient but not necessary） | ✗ | ✓ | **LDL receptor 基因缺陷 → 高膽固醇血症** | 暴露無病 = 0 |
| **都不是** | ✗ | ✗ | **抽菸 → 肺癌**；動脈硬化的各危險因子（**contributory cause 促成因子**） | 無 |

- **必要**（necessary）：疾病發生時，回頭看**一定有**這個因子；但有這個因子不一定會發病。
- **充分**（sufficient）：有這個因子**一定會**發病；單一因子很少能滿足。
- **都不是**：**慢性病、癌症最常見**的情形——疾病是多因素造成。
- 老師課堂問答：**HIV 是 AIDS 的必要但非充分因子**（HIV 感染不一定 AIDS，AIDS 病人一定有 HIV）——「這個題目是最常見的題目」。

<div data-fig="causal-pies"></div>

## 5. 判斷因果：兩階段 ⭐⭐

1. 先確認結果**有效**：排除**偏差、干擾、隨機誤差**等替代解釋。
2. 關聯是真的，再用**因果準則**（causal criteria (Bradford Hill)）評估證據強度。

- **相關不等於因果**（correlation is not causation）；**一個研究無法證明因果**，要用所有證據（含生物證據）推論。

## 6. Hill's criteria（希爾準則，1965）⭐⭐⭐

不是硬性條件，是 **guidelines**。考法：**給一個情境，問符合哪個準則**。

| 準則 | 意思 | 重點／例子 |
|---|---|---|
| **1. Temporal sequence（時序性）** | **暴露必須在疾病之前**，且間隔合理 | **最重要**；石綿 → 肺癌潛伏 15–20 年，暴露 3 年就肺癌不合理；**前瞻性世代研究時序最清楚**；圖例：**1952 年 12 月倫敦**懸浮微粒濃度上升，幾天後每日死亡數跟著上升，濃度下降後死亡也下降 |
| **2. Strength（強度）** | **RR、OR 越大**，越不可能是偏差 | 指**關聯性指標**（measures of association），**不是 P 值**；小的關聯也可能是因果，只是較難排除偏差、干擾 |
| **3. Consistency（一致性）** | **不同人群、不同研究情境**重複觀察到 | 人均菸捲消費與肺癌死亡，男女都看得到；因暴露盛行率、易感性不同不一定能達成 |
| **4. Biologic gradient（生物梯度、劑量反應）** | 暴露越多，風險越高（或保護因子越多越低） | 圖例：追蹤 187,783 位男性 44 個月，從不吸菸 → 每日 2 包以上，支氣管癌死亡率 **3.4 → 51.4 → 59.3 → 143.9 → 217.3**（每十萬人年）；支持因果但**不是必要**；可能有閾值或曲線（必需元素過少缺乏、過多中毒，呈倒 U 型；氣溫過高過低都增加死亡） |
| **5. Biologic plausibility（生物合理性）** | 符合現有生物學知識 | 依賴當時知識；有時觀察先於知識：**德國麻疹 → 先天性白內障**、**早產兒高濃度氧 → 晶狀體後纖維增生** |
| **6. Specificity（特異性）** | 一個暴露只對應一種疾病（或反過來） | **最弱的準則**；抽菸會造成很多疾病；**多因子慢性病最難滿足** |
| **7. Coherence（連貫性）** | 和**現有理論與知識（實驗、臨床、基礎醫學證據）**相符 | 抽菸與肺癌：流病、實驗、臨床資料畫出一致的圖像；**不要和 consistency 搞混** |
| **8. Experiment（實驗）** | 用實驗證據檢驗假設 | 不是比證據，而是用觀察到的關聯去**推動未來的實驗設計**（例：PM2.5 → 出生體重，做動物實驗） |
| **9. Analogy（類比）** | 類似的暴露或疾病有類似關係 | 發現 HIV 前，用 **B 型肝炎**類比 AIDS 的血液傳染；**證據很弱** |

- **Consistency vs coherence**：consistency = **同一關聯在不同人群或研究重複出現**；coherence = **流病結果和實驗、臨床、基礎醫學證據相符**。
- **Ioannidis（2016）評論**：現在仍適用的三個是 **consistency、temporality（最重要）、experiment**，其餘要看研究情境；但沒有更好的準則，「每年題目都還是會考 Hill's criteria」。

### 課本（Gordis）修改版準則

課本用 1964 美國 Surgeon General 抽菸報告的列表，對應 Hill 準則：

- **Replication of the findings** → consistency；**consistency with other knowledge** → consistency（＋coherence）；**biologic plausibility** → biologic plausibility & coherence。
- 課本**新增**：
  - **Consideration of alternate explanations（考慮替代解釋）**：樣本數、隨機誤差、干擾或殘餘干擾是否排除。
  - **Cessation of exposure（暴露停止）**：停止或減少暴露後風險下降 → 支持因果。例：**1989 年 L-tryptophan 與嗜酸性白血球增多－肌痛症候群（EMS）**，1990 年產品下架後流行下降；**限制**（limitations）：致病過程可能已不可逆（戒菸、戒酒後仍可能發病）。
- **Predictive value（預測值）不是因果準則**（是篩檢的 PPV、NPV）——考古常考。
- 「criteria」其實只是 **guidelines**，要搭配合理判斷。
- 課本範例：**十二指腸潰瘍與 *H. pylori*** 的因果推論——老師說**考試不會考**，百十四共筆有整理，當作用準則判斷的練習：

| 課本準則 | *H. pylori* 與十二指腸潰瘍的證據 |
|---|---|
| 時序性 | 世代研究：10 年前 *H. pylori* 陽性者 34/321（11%）後來得十二指腸潰瘍，陰性者 1/133（0.8%） |
| 強度 | 至少 90% 的十二指腸潰瘍患者有 *H. pylori*；沒有潰瘍病例的北澳原住民也完全驗不到 |
| 劑量反應 | 患者胃黏膜每平方毫米的菌量較高 |
| 結果再現性 | 多個研究、不同族群都重複觀察到 |
| 生物合理性 | 菌會結合胃竇細胞並隨細胞進入十二指腸；引發發炎介質、使黏膜易被胃酸破壞 |
| 考慮替代解釋 | 吸菸只在 *H. pylori* 感染者增加潰瘍風險，根除後吸菸不再是危險因子 |
| 暴露停止 | 三合一抗菌療法根除後長期復發率 0%，只用組織胺受體阻斷劑復發率 60–80% |
| 與其他知識一致 | 男女盛行率相同，潰瘍的男女差距也已消失；盛行率隨衛生改善下降 |
| 特異性 | 潰瘍患者 90–100% 有菌，但部分胃潰瘍患者和無症狀者也有，感染不一定造成潰瘍 |

## 百十三共筆對照

- 百十三共筆章名「Chapter 11：Association and Causation」（114. Dec. 5），架構與百十四相同。
- 百十三共筆在 T2DM／睡眠的中介模型例子標「**不會考**」；百十四共筆沒有這個標註。**今年老師特別更正：去年有考（中介因子），全班錯同一題**，以今年為準。
- 百十三共筆有一題問答：「為什麼 Hill's criteria 不太適用卻仍重要？」→ 因為它仍是做因果推論的主要準則（百十四寫在 Ioannidis 的圖說裡）。
- 百十三共筆沒有逐項整理 *H. pylori* 的九項證據，也沒有倫敦 1952 年、每日吸菸量與支氣管癌死亡率的圖說。

=== slides ===

# 上課重點（20261204_CausalInference，陳偉仁）

## 📑 slides 重點

| 頁 | 內容 | 重點 |
|---|---|---|
| 2 | Objective | association vs causation、四種相關性、必要／充分、Hill's criteria |
| 3–4 | 目標與流程 | 石綿誘導期 ~20 年；**統計顯著既不必要也不充分**（statistical significance is neither necessary nor sufficient） |
| 5 | 證據等級 | RCT > cohort > case-control > cross-sectional > ecologic > case series；**太簡化** |
| 6–7 | Association | **observed vs inferred**；statistical dependence；RR、OR、PPR、P 值、CI |
| 8–11 | 四種相關性 | **artifactual（recall bias：X 光）**、**non-causal（咖啡、抽菸、胰臟癌）** |
| 12 | Causal factor | 統計相關、時序、改變因子改變結果 |
| 13–14 | 間接／直接 | **飲酒 → HDL → MI**；**麻疹病毒 → 麻疹**（傳染病） |
| 15–16 | T2DM 與生活品質 | **睡眠 = 中介因子**（sleep = mediator）、修飾因子、干擾因子（**會考中介**） |
| 17 | Causal pie | 組成因子、**整個圓派 = 充分致因**（whole pie = sufficient cause）、**每個圓派都有 = 必要因子** |
| 18–27 | 必要／充分四種 | 唐氏症、結核／H. pylori、LDL receptor、抽菸肺癌；2×2 表 |
| 28–29 | 多因素、兩階段 | 先排除偏差、干擾、隨機誤差，再用因果準則 |
| 30–39 | **Hill's criteria 九項** | 時序（最重要）、強度（不是 P 值）、一致性、劑量反應、生物合理性、特異性（最弱）、連貫性、實驗、類比 |
| 40 | Ioannidis 2016 | 仍適用：consistency、temporality、experiment |
| 41 | 課本修改版 | Surgeon General 1964 |
| 42–44 | 替代解釋、暴露停止 | **L-tryptophan 與 EMS** |
| 45 | Revisiting | criteria 其實是 guidelines |
| 46–47 | H. pylori 與十二指腸潰瘍 | 補充，**不考** |

## 🎙️ 上課錄影重點（12/4）

- 今天「都是比較邏輯的部分」，**沒有計算**；目標：分辨 association／causation、四種相關性、必要／充分因子、因果準則。
- **證據金字塔**（evidence pyramid）：最底是沒有比較組的 case series，往上是期中後上過的 ecologic、cross-sectional、case-control、cohort，最強是 RCT（隨機分派、可比性最高）；但**只靠設計分證據等級太簡化**。
- **Recall bias 例子**：病例母親較會回想起孕期 X 光；查病歷後兩組一樣 → 虛假相關。
- **干擾因子**（confounder）：和暴露相關「**不用管方向**」，同時是疾病危險因子；可能把觀察到的關聯完全解釋掉。
- **致因**（cause）要和疾病有關、要發生在疾病之前；改變致因會改變結果。
- **中介因子特別提醒**（note on mediators）：「去年共筆在這邊寫不會考，但是有考……去年全班就錯同一題，所以大家記得，**會考中介因子**（mediators will be tested）」；中介因子「一定介在暴露和疾病中間的路徑上」。干擾、修飾因子下一堂詳講。
- **Causal pie**：每個圓派都有的因子是必要因子；圓派由多塊組成就代表沒有單一充分因子——「這題目國考蠻愛考」。
- 必要／充分配 2×2 表看「哪一格是 0」。充分但非必要「很少發生」，要記得 LDL receptor 這種特例。
- 都不是必要也不是充分：慢性病、癌症最常見，每個因子都是**促成因子**（component (contributing) cause）。
- **課堂問答：HIV 是 AIDS 的必要但非充分因子**，「這個題目是最常見的題目」。
- **Hill's criteria「蠻愛考」**：給一個範例問是哪個準則，「要稍微記得哪個準則會搭配怎樣的情形」。
- **時序性最重要**（temporality is most important）；問「哪個研究設計時序性最強」→ 觀察性研究中「一定是**世代研究**（cohort study）」（暴露在前、追蹤疾病）。
- **強度指關聯性指標（RR、OR），不是 P 值**。
- **一致性**（consistency）：不同人群或不同研究設定都觀察到（男、女都看到人均菸捲消費與肺癌）；「後面有一個很相似的詞」→ coherence。
- **劑量反應**（dose–response）：考法例：「抽菸年包數增加，肺腺癌發生增加，符合哪個準則？」→ **biological gradient／dose-response**。
- **特異性現在是最弱的準則**（specificity is now the weakest criterion）（疾病多因素）。
- **Coherence ≠ consistency**：coherence 是流病以外的實驗、臨床、基礎醫學證據也一致。
- **Experiment** 不是比證據，而是用觀察結果去推動未來的實驗研究（PM2.5 與出生體重 → 動物實驗）。
- **類比**（analogy）很弱：早期把 HIV 和 HBV（都經血液傳染）類比。
- Ioannidis 評論：仍適用的是 consistency、**temporality（最重要）**、experiment。
- **暴露停止**（cessation of exposure）：課本的 L-tryptophan 例子「沒有很好」；很多疾病暴露後致病機轉已開始，停止暴露仍可能發病。
- **H. pylori 與十二指腸潰瘍**的課本範例「**考試不會考**」。

=== exam ===

# 考點分析

## 🔥 高頻考點（百十三週考古 W13 15 題、114 期末考古 6 題）

1. **必要／充分因子**（necessary / sufficient cause）：factor A、B、C 各自要搭配 X 才致病、沒有 X 就不會發病 → **X 必要不充分、A 兩者皆非**；**HIV → AIDS = 必要不充分**（W13 考古三題組、114 期末又考）。
2. **哪個不是因果準則** → **predictive value**（W13 考古出三次）。
3. **Hill 準則情境配對**：數百個研究、數十國都看到 → **consistency**；累積用藥天數越多保護越強 → **dose-response**；在不同族群重複得到相同結果 → **replication**。
4. **多因子慢性病最難滿足 → specificity**。
5. **時序性**（temporality）：病例對照研究在診斷時才查糖尿病 → **無法確定時序**，不能下因果結論。
6. **四種相關性**（four types of association）：selection bias 造成的關聯 → **artifactual（spurious）**；T2DM 與生活品質中的**睡眠 → mediator**。
7. **干擾**（confounding）：世代研究的暴露與非暴露組要在**可能的干擾因子上盡量相似**；未控制其他特徵的病例對照 → 可能是干擾。

## 📝 出題模式

- 多為英文單選，常是「Which guideline…」「Factor X is…」的情境題與題組。
- 會直接拿講義例子出題（HIV／AIDS、T2DM 與睡眠、causal pie 圖）。
- 也會拿論文摘要出題（研究限制、生態研究結論判讀）。

## 🎙️ 老師課堂提示

- **會考中介因子**（mediators will be tested）（去年共筆寫不會考，但有考、全班錯）。
- **causal pie 與必要／充分因子「國考蠻愛考」**；**HIV 與 AIDS「最常見的題目」**。
- **Hill's criteria 每年都考**，給情境問準則；**時序最重要、世代研究時序最強**；**特異性最弱**（specificity is weakest）；**coherence 不要和 consistency 搞混**。
- 強度看 RR、OR，**不是 P 值**。
- **H. pylori 與十二指腸潰瘍的課本範例不考**。

## ⚠️ 陷阱整理

| ✗ 錯誤說法 | ✓ 正確 |
|---|---|
| 統計顯著就代表因果 | 統計顯著**既不必要也不充分**（neither necessary nor sufficient） |
| Strength of association 看 P 值 | 看 **RR、OR 的大小** |
| Consistency 和 coherence 意思一樣 | consistency：**不同人群／研究重複**；coherence：**和實驗、臨床、基礎知識相符** |
| 特異性是很強的準則 | **最弱**，多因子慢性病最難滿足 |
| Predictive value 是因果準則 | 是篩檢指標，**不是因果準則** |
| HIV 是 AIDS 的充分因子 | **必要但不充分**（necessary but not sufficient） |
| 抽菸是肺癌的必要因子 | **兩者皆非**（不抽菸也會肺癌，抽菸不一定肺癌） |
| 每個圓派都是同一種機轉、造成相同發生率 | **不同圓派＝不同機轉**，各自造成不同比例的疾病 |
| 中介因子和干擾因子一樣是第三因子 | 中介因子**在暴露 → 疾病的路徑上**（on the causal pathway (mediator)）；干擾因子不在路徑上 |
| 一定要知道生物機轉才能判定因果 | 不必（孕期抽菸 → 早產） |
| 病例對照研究的時序最清楚 | 觀察性研究中**世代研究**（cohort study）時序最清楚 |
| 直接因果比間接因果重要 | 兩者**一樣重要** |
| 停止暴露後風險沒下降，就一定不是因果 | 致病過程可能**已不可逆** |
