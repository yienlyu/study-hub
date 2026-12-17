# 考前速記表
<!-- 每張卡片以「## 標題」開頭；「@ch 章節id」加章節連結、「@fig 圖id」加觀念圖按鈕。內容全部整理自各章重點，以公式與計算例為主。
     數學式：$$…$$ 獨立成段 = 置中公式（區塊內每一行一條公式，不要用 \qquad 並排）；行內 $…$；表格裡用 $$…$$ 得到分數樣式（表格裡的 TeX 不能有 |）。 -->

## 期末｜看題目認研究設計
@ch ecologic-cross,cohort-cc,measure-assoc
@fig design-timing, cohort-vs-casecontrol, nested-vs-casecohort
| 題目線索 | 設計 | 指標 |
|---|---|---|
| 單位是**地區、國家、年份**，沒有個人資料 | **生態研究** | 相關係數 r |
| 同一時間點量暴露和疾病 | **橫斷研究** | **PPR**（盛行率比） |
| 一群**沒病**的人，依**暴露**分組往後追 | **世代研究** | **RR、IRR** |
| 從**有病／沒病**出發，回頭問暴露 | **病例對照** | 只有 **OR** |
| 世代裡出現病例時，從**當時還沒發病**的人抽對照 | **巢式病例對照** | OR |
| 世代**一開始**隨機抽子世代當對照 | **病例世代** | OR |
| **自己和自己比**：發病前 vs 更早 | **病例交叉** | OR |

- 回溯性世代也是「過去的紀錄」，但仍然**依暴露分組**，別選成病例對照。
- **罕見疾病 → 病例對照；罕見暴露 → 世代**。
- 證據強度：RCT → 世代 → 病例對照 → 橫斷 → 生態 → 病例系列。

## 期末｜各設計的招牌弱點
@ch ecologic-cross,cohort-cc,measure-assoc
@fig ecologic-fallacy, prevalence-bathtub
| 設計 | 一定要記的弱點 |
|---|---|
| 生態 | **生態謬誤**：用群體資料推論個人 |
| 橫斷 | **時序不明**（性別、基因型、血型例外）；盛行病例混了發生率和存活：**P ≈ I × D** |
| 世代 | **失訪**、貴、費時、不適合罕見疾病 |
| 病例對照 | **回憶偏差、選樣偏差**；算不出發生率 |
| 病例交叉 | 只適合**短期暴露＋急性結果**；受隨時間變動的因子影響 |

- 巢式的好處：暴露在發病前就收好 → 回憶偏差少、省檢體費用。
- 對照怎麼選：**case 從哪裡來，control 就從哪裡來**。過度配對會把想研究的因子也配掉。

## 期末｜指標與解釋句
@ch cohort-cc,measure-assoc
@fig cohort-vs-casecontrol, ar-par
| 指標 | 解釋要寫完整 |
|---|---|
| RR | 經過○年追蹤，暴露組發生疾病的**危險性**是未暴露組的○倍 |
| IRR | 暴露組的**發生率**（每人年）是○倍 |
| OR（病例對照） | **病例**暴露的**勝算**是對照的○倍 |
| PPR | 暴露組的**盛行率**是○倍 |
| AR | 暴露組裡，有多少風險可歸因於暴露 |
| PAR% | **整個族群**的風險有多少比例可以預防 |

- 95% CI **包含 1 → 不顯著**；樣本越大，區間越窄。
- OR 永遠比 RR **離 1 更遠**；疾病罕見時兩者接近。
- **RR 看病因、AR 看公共衛生預防**：吸菸的 RR 是肺癌大，AR 是冠心病大。

## 期末｜因果：四種相關性與必要／充分因子
@ch causation
@fig four-associations, causal-pies
| 相關性 | 關鍵字 |
|---|---|
| 人為／虛假 | 機率、偏差造成 |
| 非因果 | **第三因子**（咖啡 → 胰臟癌，其實是抽菸） |
| 間接因果 | 中間有**中介因子**（飲酒 → HDL ↑ → 心肌梗塞 ↓） |
| 直接因果 | 沒有中介（麻疹病毒 → 麻疹） |

| | 判斷 | 例子 |
|---|---|---|
| 必要 | 病人**一定都有**這個因子 | 結核菌 → 結核、HIV → AIDS |
| 充分 | 有這個因子**一定會病** | LDL receptor 缺陷 → 高膽固醇 |
| 都不是 | 最常見 | 抽菸 → 肺癌 |

- 因果圓派：**每一個圓派都有的那塊＝必要因子**；一整個圓派＝一個充分致因。

## 期末｜Hill 準則關鍵字
@ch causation
| 準則 | 題目會怎麼寫 |
|---|---|
| **時序性**（最重要、唯一必要） | 先暴露、後發病，間隔合理 |
| 強度 | RR、OR 很大（**不是 P 值很小**） |
| **一致性** consistency | **不同族群、不同研究**都看到 |
| 生物梯度 | 抽越多、死亡率越高 |
| 生物合理性 | 有機轉可以解釋 |
| 特異性（最弱） | 一個暴露只對一種病 |
| **連貫性** coherence | 和**實驗、臨床、既有知識**不衝突 |
| 實驗 | 動物實驗、介入後下降 |
| 類比 | 用 B 肝類比 AIDS |

## 期末｜第三因子：干擾、中介、修飾
@ch confounding
@fig third-factor-roles, crude-vs-strata
| | 干擾因子 | 中介因子 | 修飾因子 |
|---|---|---|---|
| 和 E → D 路徑 | **不在**路徑上 | **在**路徑上 | 改變效應大小 |
| 各層 vs crude | 各層**相近**，但和 crude 不同 | － | 各層**差很多**，crude 在中間 |
| 怎麼處理 | **控制** | 不要當干擾調整 | **報告** |

- 干擾方向：crude 比各層**離 1 更遠＝正向**（高估）、**更靠近 1＝負向**（低估）。
- 設計階段：**隨機分派**（唯一能平衡未知因子）、限制、配對。分析階段：分層、多變項迴歸。
- 被配對的變項**不能再評估**它的效應。

## 期末｜交互作用的計算步驟
@ch confounding
@fig additive-multiplicative
1. 四格都除以 I₀₀，換成 RR（病例對照直接用 OR）。
2. **相加**：觀察 RR₁₁ − 1，預期 (RR₁₀ − 1) ＋ (RR₀₁ − 1)。
3. **相乘**：觀察 RR₁₁，預期 RR₁₀ × RR₀₁。
4. 觀察 > 預期＝**協同**（正向）；觀察 < 預期＝**拮抗**（負向）。

- 例（抽菸 × 石綿）：RR 8.64、6.09、40.9 → 相加 39.9 > 12.73 **協同**；相乘 40.9 < 52.6 **拮抗**。兩個模式的結論可以相反。
- 答案要寫：**哪個模式、正向或負向、哪兩個因子、什麼疾病**。

## 期末｜偏差配對
@ch bias
@fig misclassification
| 題目情境 | 偏差 |
|---|---|
| 只收到活得久的病人 | 盛行病例–發生病例偏差 |
| 在職勞工比一般人健康 | 健康工人效應（自我選樣） |
| 暴露＋疾病的人更常住院，用醫院病例和對照 | **Berkson** |
| 病人的媽媽特別記得懷孕吃過什麼 | **回憶偏差** |
| 知道他有病，就更用力問暴露 | 訪談者／**暴露懷疑**偏差 |
| 知道他有暴露，就檢查得更仔細 | **診斷懷疑**偏差 |
| 檢查得越勤，找到越多 | 偵測偏差 |

- **隨機誤差**靠加大樣本；**偏差**加大樣本沒用。
- **無差異性錯分 → 通常趨零**；有差異性錯分 → 方向不一定。
- 只比兩組的回覆率或追蹤率，看不出有沒有偏差。

## 三段五級預防（不用算，但每年必考）
@ch intro,screening
@fig slide-prevention
| 三段 | 五級 | 例子 |
|---|---|---|
| 初段 | 第一級 健康促進 | 衛教、飲食、運動 |
| 初段 | 第二級 特殊保護 | **預防接種**（immunization）、安全帽 |
| 次段 | **第三級 早期診斷、適當治療** | **篩檢** |
| 三段 | 第四級 限制殘障 | 防惡化、併發症 |
| 三段 | 第五級 復健 | 中風復健 |

- 題目寫「**級**」用五級、寫「**段**」用三段：**篩檢 = 次段 = 第三級**。陳老師說三段五級可能出兩到三題。

## 病原三特性
@ch transmission
@fig infectivity
| 特性 | 公式（×100%） |
|---|---|
| **感染力 Infectivity** | $$\dfrac{\text{感染人數}}{\text{易感受者}}$$ |
| **致病力 Pathogenicity** | $$\dfrac{\text{發病人數}}{\text{感染者}}$$ |
| **毒性 Virulence**（致死率） | $$\dfrac{\text{死亡人數}}{\text{發病者}}$$ |

- 分母一層一層往下：**易感受者 → 感染者 → 發病者**。受到感染不一定會發病。

## R0、群體免疫閾值、侵襲率
@ch transmission
@fig herd-threshold
$$\text{HIT} = 1 - \frac{1}{R_0}$$

- $R_0 = 2$ → 50%；麻疹 $R_0$ 12–18 → 92–94%；Delta 5.1 → 約 80%；流感 1.3 → 23%。
- **$R_0 < 1$ 消失；$= 1$ endemic；$> 1$ epidemic**。**$R_t$ 持續 $< 1$ = 受控制**。$R_0$ 是傳播速度，跟毒性無關。

$$\text{Attack rate} = \frac{\text{有風險且發病}}{\text{有風險的總人數}}$$

$$\text{Secondary AR} = \frac{\text{接觸者中發病} - \text{primary}}{\text{易感受接觸者} - \text{primary}}$$

- Attack rate 其實是**比例**（proportion），不寫時間區間。Secondary AR 的**分子、分母都扣掉 primary cases**。
- **Food-specific AR** = 吃某食物且生病 ÷ 吃該食物的人；比較**有吃 vs 沒吃**，**差距最大**的才是元兇。

## 發生率（累積發生率、發生密度）
@ch morbidity
@fig slide-person-years
$$\text{累積發生率} = \frac{\text{期間內新個案}}{\text{期初 at risk 人數}}$$

$$\text{發生密度} = \frac{\text{新個案}}{\text{總人時（person-time at risk）}}$$

- 分母要**扣掉已經有病的人**。發生率是**風險**（risk）的測量：「聽到罹病風險就想到發生率」。
- 人時：發病、失訪、死於他因之後就**不再累加**；失訪與死於他因**不算事件**。例：5 人追 5 年，第 1、2、4 年各有 1 人發病 → $\dfrac{3}{17}$ **人年**（person-years）。
- 找新個案要**兩次篩檢**：第一次篩到的是盛行個案。

## 盛行率與 P = I × D
@ch morbidity
@fig slide-inc-prev-example
$$\text{盛行率} = \frac{\text{某時間點的新＋舊個案}}{\text{該時間族群人數}}$$

$$
\frac{P}{1-P} = I \times D
P \approx I \times D \quad (P \le 0.05)
$$

- 盛行率分母**不用人時**；$I$ 和 $D$ 時間單位要一致。
- 計算例（1,000 人，年初已有 3 人病、年內新發 2 人）：**發生率**（incidence） $\dfrac{2}{997}$；**期盛行率**（period prevalence） $\dfrac{5}{1000}$。
- Hitown：$P = 0.1$、$D = 25$ 年 → $I = 4/1000/\text{年}$；Lotown：$P = 0.06$、$D = 3$ 年 → $I = 20/1000/\text{年}$（盛行率低的 Lotown 風險反而高）。
- 糖尿病：低 I、高 P；感冒：高 I、低 P。

## 死亡率、致死率、比例死亡
@ch mortality
@fig rate-denominators
| 指標 | 公式 | 性質 |
|---|---|---|
| **死亡率**（mortality rate） | $$\dfrac{\text{一年內死亡數}}{\text{年中人口}}$$ | 率 |
| **致死率 CFR** | $$\dfrac{\text{診斷後一段時間內死亡}}{\text{患該病的人}}$$ | 比例（%） |
| **比例死亡**（proportionate mortality） | $$\dfrac{\text{死於某原因}}{\text{總死亡數}}$$ | 比例（%） |

$$\text{特定死因死亡率} = \text{全死因死亡率} \times \text{比例死亡}$$

- 例：10 萬人中 20 人患 X 病，18 人死 → **死亡率 0.18/1000**、**致死率 90%**。
- $30/1000 \times 10\% = 15/1000 \times 20\% = 3/1000$：比例不同、風險相同。
- 死亡率的分母每個人都要**有機會進入分子**；年齡別、死因別的分子分母用同樣的限制。
- 死亡率可替代發生率：**致死率高＋病程短**（胰臟癌）。

## YPLL 與 DALY
@ch mortality
@fig slide-ypll
$$\text{YPLL} = \sum_{\text{死亡年齡} < 75} (75 - \text{死亡年齡})$$

$$\text{DALY} = \text{YLL} + \text{YLD}$$

- 1 歲死 → 74；50 歲死 → 25。**超過 75 歲的死亡直接刪掉**，不算負數。
- 自殺：死亡率排第 7、**YPLL 排第 4**（年輕人多）；0–19 歲 YPLL 第一是機動車事故。
- YLL = 過早死亡損失的生命年、YLD = 失能生活年；1 DALY = 損失 1 年健康生命。

## 年齡校正：直接法 vs SMR
@ch mortality
@fig age-adjust
@fig slide-smr
$$\text{直接法校正率} = \frac{\sum_i (\text{年齡別率}_i \times \text{標準人口}_i)}{\text{標準人口總數}}$$

$$
\text{SMR} = \frac{\text{觀察死亡數}}{\text{預期死亡數}}
\text{預期死亡數} = \sum_i n_i \times r_i^{\text{標準}}
$$

- **直接法**（direct age adjustment）：有各族群**年齡別死亡率**（age-specific mortality rate）時用。例：早期 vs 晚期粗率 96 vs 126 → 校正後 **124.3 vs 101.7 /10 萬**（反轉）；墨西哥 vs 美國 → **639 vs 574 /10 萬**。
- $n_i$ = 研究族群各年齡層人數、$r_i^{\text{標準}}$ = 標準族群的年齡別死亡率。
- **SMR（間接法）**：**沒有**年齡別死亡數（職業族群、小族群）時用。例：礦工 $\dfrac{406}{138.8} = 2.92$，**×100 = 292，跟 100 比** → 高於一般族群。謝老師點名 SMR 最容易算錯。

## 預後：五種指標
@ch prognosis
| 指標 | 公式 |
|---|---|
| **CFR** | $$\dfrac{\text{死於該病}}{\text{罹病人數}}$$（短期急性；名為率、實為比例） |
| **五年存活率**（five-year survival rate） | $$\dfrac{\text{5 年後仍存活}}{\text{治療或診斷人數}}$$（有 **lead time bias**） |
| **觀察存活率**（observed survival rate） | $$\textstyle\prod_k P_k$$（life table、K-M 累乘） |
| **存活中位數**（median survival） | 存活曲線降到 **50%** 的時間 |
| **相對存活率**（relative survival rate） | $$\dfrac{\text{觀察存活率}}{\text{預期存活率}}$$（相同條件但沒病者） |

## 生命表與 Kaplan-Meier
@ch prognosis
@fig km-curve
$$
P_k = \frac{\text{第 } k \text{ 年存活}}{\text{第 } k{-}1 \text{ 年存活} - \text{沒追滿第 } k \text{ 年者}}
S_k = P_1 \times P_2 \times \cdots \times P_k
$$

- 例：$P_1 = \dfrac{197}{375} = 0.525$；$P_2 = \dfrac{71}{197 - 43} = 0.461$ → 兩年累積 **0.242**。

有 withdrawal 時：

$$
\text{有效人數} = \text{期初} - \tfrac{1}{2} \times \text{withdrawal}
P_k = 1 - \frac{\text{死亡數}}{\text{有效人數}}
$$

- 例：$1 - \dfrac{83}{175.5} = 0.527$ → 兩年累積 **0.277**、五年 **0.124**。

K-M：每個死亡時間點算一次，再累乘：

$$p = 1 - \frac{\text{死亡數}}{\text{當時仍在追蹤人數}}$$

- 考古例（110、114）：第 1 週 8 人死 1 → **0.875**；第 12 週 $\tfrac{7}{8} \times \tfrac{6}{7} \times \tfrac{5}{6} \times \tfrac{2}{3}$ = **0.417**。
- **有人死亡才算**一次；失訪者如果是因為病情惡化離開 → 存活率被**高估**。

## RCT 結果：efficacy、RR、ARR、NNT
@ch rct
$$
\text{Efficacy} = \frac{R_{\text{placebo}} - R_{\text{treat}}}{R_{\text{placebo}}}
\text{RR} = \frac{R_{\text{treat}}}{R_{\text{placebo}}}
$$

$$
\text{ARR} = \text{CER} - \text{EER}
\text{NNT} = \frac{1}{\text{ARR}}
$$

- Efficacy 例：CFR 新藥 5%、安慰劑 20% → $\dfrac{0.20 - 0.05}{0.20}$ = **0.75**（講義除以新藥組算出 3，以 Gordis 為準）。
- RR 例：第一年存活 55% vs 40% → $\dfrac{0.55}{0.40}$ = **1.375**。
- NNT 例：中風 5% vs 20% → $\dfrac{1}{0.15} \approx$ **6.67**（109）；惡化 60% vs 40% → **NNT = 5**（110、114）。
- RRR 一樣時，罕見事件的 NNT 可能很大：MS 干擾素 50% vs 39% → **NNT ≈ 9**；0.00050% vs 0.00039% → **NNT 909,090**。

## 篩檢效度：2×2 表
@ch screening
@fig two-by-two
| | 有病 | 沒病 |
|---|---|---|
| 篩檢 + | a（TP） | b（FP） |
| 篩檢 − | c（FN） | d（TN） |

**直的看**（分母是真實疾病狀態）：

$$
\text{Se} = \frac{a}{a+c}
\text{Sp} = \frac{d}{b+d}
\%\text{FN} = \frac{c}{a+c} = 1 - \text{Se}
\%\text{FP} = \frac{b}{b+d} = 1 - \text{Sp}
$$

**橫的看**（分母是篩檢結果）：

$$
\text{PPV} = \frac{a}{a+b}
\text{NPV} = \frac{d}{c+d}
$$

- 考試**不給公式**，要自己記。
- 切點**降低** → Se↑、Sp↓、PPV↓（捐血篩 HIV 要高敏感度）；切點**提高** → Sp↑、Se↓。

## 序列 vs 平行篩檢
@ch screening
@fig multi-testing
| | **序列**（兩次都陽性才算陽性） | **平行**（任一陽性就算陽性） |
|---|---|---|
| 淨 Se | $\text{Se}_1 \times \text{Se}_2$ ↓ | $\text{Se}_1 + \text{Se}_2 - \text{Se}_1\text{Se}_2$ ↑ |
| 淨 Sp | $1 - (1-\text{Sp}_1)(1-\text{Sp}_2)$ ↑ | $\text{Sp}_1 \times \text{Sp}_2$ ↓ |

- 序列例：血糖（0.7／0.8）→ OGTT（0.9／0.9）→ **淨 Se 0.63、淨 Sp 0.98**。
- 平行例：A（0.8／0.6）＋ B（0.9／0.9）→ **淨 Se 0.98、淨 Sp 0.54**。
- 序列的淨 Sp↑，所以 PPV↑。

## 預測值與盛行率
@ch screening
@fig ppv-prevalence
$$
\text{PPV} = \frac{\text{Se} \cdot P}{\text{Se} \cdot P + (1 - \text{Sp})(1 - P)}
\text{NPV} = \frac{\text{Sp}\,(1 - P)}{\text{Sp}\,(1 - P) + (1 - \text{Se})\,P}
$$

- $P$ = 盛行率。盛行率 ↑ → **PPV↑、NPV↓**；**Se、Sp 不受盛行率影響**。陳老師說 PPV 只考盛行率的影響。
- Se 0.99、Sp 0.95：盛行率 **1% → PPV 0.17**；**5% → PPV 0.51**。
- Hemoccult Se = Sp = 0.8、盛行率 1%：$\dfrac{0.8 \times 0.01}{0.8 \times 0.01 + 0.2 \times 0.99} \approx$ **3.9%**。
- 疾病少見時，**特異度**（specificity）對 PPV 的影響最大。

## 信度：一致率與 Kappa
@ch screening
$$
\text{一致率} = \frac{a+d}{N}
\text{Chamberlain 陽性一致率} = \frac{a}{a+b+c}
$$

$$\kappa = \frac{P_o - P_c}{1 - P_c}$$

- $P_o$ 觀察一致率、$P_c$ 機率一致率。例：$\dfrac{0.919 - 0.514}{1 - 0.514}$ = **0.833**。一般一致率會被大量陰性 $d$ 灌水。
- 判讀：0.41–0.60 moderate、0.61–0.80 substantial、≥ 0.81 almost perfect。
- 陳老師說**不考算一致率和 Kappa**，但要知道它們的意義。一致率高但 κ 低 → 盛行率極低、$P_c$ 很高。

## 期末公式：考卷附哪些、要背哪些
@ch measure-assoc
依 12/18 講義最後一頁的公式表。

**考卷會附**：

$$
\text{AR} = \text{Risk}_E - \text{Risk}_{\bar{E}}
\text{AR\%} = \frac{\text{Risk}_E - \text{Risk}_{\bar{E}}}{\text{Risk}_E} \times 100\%
\text{PAR} = \text{Risk}_{pop} - \text{Risk}_{\bar{E}}
\text{PAR\%} = \frac{\text{Risk}_{pop} - \text{Risk}_{\bar{E}}}{\text{Risk}_{pop}} \times 100\%
$$

沒有交互作用時的預期複合效應（OR 同樣算法）：

$$
\text{相加：} I_{11} - I_{00} = (I_{10} - I_{00}) + (I_{01} - I_{00})
\text{相加：} RR_{XY} = RR_X + RR_Y - 1
\text{相乘：} RR_{XY} = RR_X \times RR_Y
$$

**公式表沒有，要自己記**：

$$
RR = \frac{a/(a+b)}{c/(c+d)}
OR = \frac{ad}{bc}
OR_{\text{配對}} = \frac{b}{c}
$$

- 四格表：列是暴露（有、無），欄是疾病（有、無）。配對 OR 的 b 是「病例有暴露、對照沒有」的對數，c 是「病例沒有、對照有暴露」的對數。

## 錯分怎麼算
@ch bias
1. 從**被錯分的那一格**算人數（人數 × 錯分比例）。
2. 搬到另一格，病例總數、對照總數不變。
3. 重算 OR，和真正的 OR 比：離 1 更近是**趨零（低估）**，更遠是**離零（高估）**。
4. 兩組錯分比例相同是**無差異性**，不同是**有差異性**。

例：真 OR 4.0（250／100／250／400）。兩組未暴露者都錯分 10% → **3.14**；病例 20%、對照 5% → **4.75**。

## 率 vs 比例速查
@ch morbidity,mortality,prognosis
- 白老師：流病裡稱得上「率」的只有**發生率、死亡率、盛行率**（incidence, mortality, prevalence）。
- **名為率、實為比例**：**attack rate**、**case-fatality rate**、**比例死亡**（proportionate mortality）。
- 比例不能推論風險：要比風險，請換回**率**（rate）（發生率、特定死因死亡率），長期比較還要做**年齡校正**。
