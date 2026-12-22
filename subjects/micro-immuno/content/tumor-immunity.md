=== summary ===

# 腫瘤免疫（Tumor Immunology，林秋烽）

> 老師把標題寫成 **Tumor (+/−) Immunology**：腫瘤需不需要免疫？**兩者都要**。免疫會辨識並清除變異細胞（−），但腫瘤發展過程中**又需要部分免疫反應幫它造橋鋪路**（發炎、血管新生、Treg 進駐）（＋）。整章就是在講這個加減。

## 來源

- [講義] 醫學系 腫瘤免疫 20261216.pdf（林秋烽，39 頁）
- [共筆] 百十二 W15-1、W15-2 腫瘤免疫（百十三期末共筆 BOOK3 p.28–46 收同一份）
- 百十三考古 W16「免疫療法」、108 期末考古 Q33–38、1141 期末記題

---

## 1. 妊娠期免疫耐受：全章的引子 ⭐

老師先用胎盤破題：**我們每個人都當過最成功的移植物**。胎兒有一半基因來自父親，是不折不扣的 **allograft**，母體卻能容忍十個月。早期認為流產（spontaneous abortion）可能是免疫事件——免疫抑制環境沒建立好。

- 胎盤是**免疫特權區（immunologically privileged site）**：不是「沒有免疫」，而是有一整套強力的免疫抑制機制。
- **這些機制全部都是媽媽的，不是 baby 的**（當時的胎兒根本還沒有免疫能力）。

| 機制                                       | 內容                                                                                                        |
| ------------------------------------------ | ----------------------------------------------------------------------------------------------------------- |
| **Trophoblast（滋胚層）** ⭐⭐             | **不表現 MHC I／II** → 不引起 T 細胞反應；但表現 **HLA-G** → **不引起 NK 反應**（補掉 missing-self 的漏洞） |
| **Anti-A/B IgM**                           | 血型抗體是 **IgM**，分子量大、**過不了胎盤** → 避免 ABO 超急性排斥                                          |
| **IDO**（indoleamine 2,3-dioxygenase）     | 分解必需胺基酸 **tryptophan** → T 細胞缺乏增殖原料 → 抑制 proliferation                                     |
| **Neurokinin B**                           | 免疫逃脫                                                                                                    |
| **Regulatory T cell**                      | 大量進駐胎盤，分泌 **IL-10** → peripheral tolerance；分 thymus 來的 natural 與周邊誘導的 inducible          |
| **Small lymphocytic suppressor**           | 抑制毒殺性 T 細胞                                                                                           |
| **Syncytium structure**                    | 合胞體結構，限制物質交換（老師沒細說）                                                                      |
| **Eutherian Fetoembryonic Defense System** | 可溶性醣蛋白假說：**α-fetoprotein、CA125、glycodelin-A**（老師沒細說）                                      |

- 🎙️ **α-fetoprotein（AFP）**：懷孕時升高而得名，但**男性 AFP 高 → 懷疑癌症**；女性 AFP 高 → 先排除懷孕，再懷疑癌症。老師的重點是：懷孕與癌症都在體內營造「免疫制衡的環境」，所以同一個蛋白兩邊都出現。
- **跟腫瘤的連結**：胎盤用的這幾招（**低 MHC、IDO、IL-10、Treg、suppressor cell**），腫瘤後面會**原封不動抄一遍**。老師講胎盤就是為了讓你先看過一次免疫抑制微環境的範本。

## 2. 抗腫瘤免疫仍然遵守 memory 與 specificity ⭐

經典的小鼠移植瘤實驗（講義 p.3，Janeway 16-13）：

1. 免疫健全小鼠打**已殺死／無法增殖的紅色腫瘤** → 不長瘤，但免疫系統被 prime。
2. 再打**活的紅色腫瘤** → **不長瘤** ⇒ 有 memory。
3. 改打**活的藍色腫瘤** → **會長瘤** ⇒ 有 specificity（只對紅色有抗性）。
4. 若這隻鼠康復後再打藍色腫瘤 → 不長了（已對藍色產生 memory）。

> 結論：**腫瘤免疫 = adaptive immunity 的 memory + specificity**，與疫苗概念相同。

## 3. 腫瘤抗原怎麼來：突變產生新 epitope ⭐⭐

- 正常細胞表現 self-antigen，經胸腺 **positive / negative selection** 教育過的 T 細胞對它**耐受**。
- 一旦發生 **mutation** → 胺基酸序列改變 → **new peptide** → 接上 MHC → 若結合位置是好的抗原決定位，就形成 new epitope（neoantigen）。
- 呈現 self-antigen 的是 **MHC class I** → 由 **CD8⁺ 毒殺性 T 細胞**巡邏查驗。
- 🎙️ 老師的比喻：「每天都有帶槍的警察在**查身分證（MHC I）**」；沒帶 ID 的第一時間不開槍（T 細胞不認得），**除非 NK 出手**。
- **觀念重點**：免疫辨識**早在基因變異當下就啟動了**，不是等腫瘤長成才開始。所以腫瘤之所以成為腫瘤，是因為**免疫脫逃也在很早期就決定了**。

## 4. 腫瘤抗原的種類與標靶治療 ⭐⭐

| 類別                                  | 代表抗原                      | 性質                         | 腫瘤                     |
| ------------------------------------- | ----------------------------- | ---------------------------- | ------------------------ |
| **突變的 oncogene／tumor suppressor** | **Cyclin-dependent kinase 4** | 細胞週期調控                 | Melanoma                 |
|                                       | **β-Catenin**                 | 訊號傳遞 / 轉錄因子          | Melanoma                 |
|                                       | **Caspase 8**                 | 凋亡調控（tumor suppressor） | Squamous cell carcinoma  |
|                                       | Surface Ig / idiotype         | B 細胞重組後的特異抗體       | Lymphoma                 |
| **Cancer-testis antigen**             | **MAGE-1／MAGE-3／NY-ESO-1**  | 正常睪丸蛋白                 | Melanoma、Breast、Glioma |
| **Differentiation antigen**           | **Tyrosinase（酪胺酸酶）**    | 黑色素合成酵素               | **Melanoma**             |
| **異常基因表現**                      | **HER-2/neu**                 | **Receptor tyrosine kinase** | **Breast、Ovary**        |
|                                       | Wilms' tumor                  | 轉錄因子                     | Leukemia                 |
| **異常轉譯後修飾**                    | **MUC-1**                     | 低度醣化的 mucin             | Breast、Pancreas         |
| **異常轉錄後修飾**                    | GP100、TRP2                   | mRNA 保留 intron             | Melanoma                 |
| **Oncoviral protein** ⭐⭐            | **HPV type 16 的 E6、E7**     | 病毒轉型蛋白                 | **Cervical carcinoma**   |

- **為什麼大多數腫瘤做不出疫苗**：這些抗原絕大多數是 self-antigen，拿來做疫苗等於教免疫系統攻擊自己，風險太大。
- **Oncoviral protein 是例外** ⭐⭐：**E6／E7 是外來抗原**，所以 **HPV 疫苗**可行。老師：「這是一個好對付的腫瘤。」但大部分臟器的腫瘤沒有 oncoviral／oncobacterial protein，所以到現在還在找候選抗原。
- **小分子 vs 大分子藥物**：小分子＝化合物（RTK 抑制劑），大分子＝**蛋白質藥物（主要是免疫球蛋白）**。藥物有治療窗，理論上 side effect 較低——但因為標的是 self-antigen，旁邊正常細胞仍會被波及。
- **RTK 標靶治療的原理與抗藥**：生長因子受體幾乎都是 **RTK**；小分子藥當**競爭型抑制劑**佔住結合位 → 不磷酸化 → 不增生。但 RTK 發生二次／三次突變（gatekeeper mutation）後藥物結合不上 → **產生抗藥性**。
- **腫瘤組織來源分類**（Table 16.19）：淋巴瘤/白血病用 CD5、idiotype、CD52（CAMPATH1）、CD20；固體瘤用 CEA、mucin-1、Lewis^y、CA-125，生長因子受體用 EGFR、HER-2/neu、IL-2R、VEGF，基質抗原用 FAP-α、tenascin、metalloproteinase。
- **CD19／CD20 是 B 細胞特有抗原**：得 B 細胞淋巴癌 → **把全部 B 細胞殺光**就是治療原則（「寧可錯殺，不可放過」）。

## 5. 單株抗體療法 ⭐⭐

抗體結合腫瘤抗原後有**三種打法**：

| 形式                                  | 機轉                                                    |
| ------------------------------------- | ------------------------------------------------------- |
| **裸抗體（tumor-specific antibody）** | ① **NK 經 CD16（Fc receptor）→ ADCC**；② 固定補體 → CDC |
| **抗體–毒素接合（immunotoxin）**      | 抗體被腫瘤細胞 **internalize** → 毒素進入 → 毒殺        |
| **抗體–放射核種（radionuclide）**     | 放射線殺死該細胞**與周圍腫瘤細胞**；效果好但副作用大    |

<div data-fig="mab-three-forms"></div>

- 🎙️ 老師補充：放射／螢光標定也能做**術中分子診斷**——告訴外科醫師「哪裡該切、哪裡不該切」，不必全靠經驗判讀組織形態。
- 🎙️ 抗體媒介的毒殺不只 NK：**任何帶 Fc receptor 的細胞**（吞噬細胞）都可參與；老師還提到 **trogocytosis（胞啃作用）**——細胞互相啃咬交換表面分子，啃得嚴重對方就死掉。
- ⚠️ **抗體不等於抑制** ⭐：抗體結合抗原後可以是中和（neutralizing／blocking），也可以是擾動受體而活化（agonistic）。以後看到抗體要先問它是 positive 還是 negative。

### 臨床用的單株抗體

| 藥名                       | 標靶            | 機轉 / 適應症                                     |
| -------------------------- | --------------- | ------------------------------------------------- |
| **Rituximab**              | **Anti-CD20**   | 清除 B 細胞；**non-Hodgkin's lymphoma**、自體免疫 |
| Alemtuzumab (Campath-1H)   | Anti-CD52       | 清除淋巴球；chronic myeloid leukemia              |
| Muromonab (OKT3)           | **Anti-CD3**    | 抑制 T 細胞活化；**腎移植排斥**                   |
| Daclizumab / Basiliximab   | Anti-IL-2R      | 減少 T 細胞活化；腎移植                           |
| Infliximab / Adalimumab 等 | **Anti-TNF-α**  | Crohn's disease、**RA**                           |
| Tocilizumab                | **Anti-IL-6R**  | 阻斷 IL-6 發炎（**也用於 CAR-T 的 CRS**）         |
| **Omalizumab**             | **Anti-IgE**    | 移除 IgE；**慢性氣喘**（台灣華裔學者開發）        |
| **Ipilimumab**             | **Anti-CTLA-4** | **增加 CD4 T 細胞反應；轉移性黑色素瘤**           |
| Denosumab                  | Anti-RANK-L     | 抑制蝕骨細胞；骨質流失                            |
| Ustekinumab                | Anti-IL-12/23   | 乾癬                                              |

- **cytokine 可以標靶 ligand 也可以標靶 receptor**（anti-TNF vs anti-IL-6R 的差別），這是出題常玩的點。

## 6. 樹突細胞療法與 2011 諾貝爾 ⭐

- **2011 諾貝爾生理醫學獎**：Bruce Beutler、Jules Hoffmann（**先天免疫 / PRR**）＋ Ralph M. Steinman（發現 dendritic cell 及其在後天免疫中的角色，獨得一半） ⭐⭐
- 🎙️ **Steinman 本人死於胰臟癌**，並接受過自己開發的 DC vaccination。
- **DC therapy 流程**：抽病人血 → 分離 **monocyte** → 體外分化成 **immature DC** → 用腫瘤抗原（如 WT-1 peptide）教育 → 成熟 DC → **每兩週皮下回輸** → 在淋巴結活化 T 細胞。

## 7. CAR-T 細胞療法 ⭐⭐⭐

**CAR = Chimeric Antigen Receptor**（別名 chimeric immunoreceptor、chimeric T cell receptor、artificial T cell receptor），把**單株抗體的專一性嫁接到 T 細胞上**，屬於 **adoptive cell transfer**。

- **原理**：抽病人 T 細胞 → **病毒載體**送入 CAR 基因 → 表現人工受體 → 回輸。直接辨識表面抗原，不受 MHC restriction。
- **Ectodomain 用的是 scFv（single-chain variable fragment）**：把重鏈與輕鏈可變區接成單鏈 → 只有一個 Fab（IgG 有兩個），親和力相對弱但保有專一性。

### 三代 CAR 的演進（高頻考點）

| 世代   | 胞內構造                                                  | 解決的問題                                                         |
| ------ | --------------------------------------------------------- | ------------------------------------------------------------------ |
| **1G** | **CD3ζ**                                                  | 有**毒殺能力**，但 T 細胞用完就死（activation-induced cell death） |
| **2G** | CD3ζ ＋ **CD28**                                          | 加上共刺激 → **proliferation／cytokine production**                |
| **3G** | CD3ζ ＋ CD28 ＋ **4-1BB、OX40（TNF 受體家族，接 TRAF2）** | 再加 **survival** 訊號，壽命更長                                   |

- **CAR 的三個零件 = scFv（anti-CD19）＋共刺激域（4-1BB／CD28）＋ CD3ζ**。考古最愛把 **CTLA-4** 混進選項當錯誤答案——CTLA-4 是 checkpoint，不是 CAR 的零件。
- **為什麼選 CD19**：B 細胞淋巴瘤／B-ALL 有現成的通用標靶。
- **最大限制** ⭐：① 對 **solid tumor 效果差**（liquid tumor 如血癌、淋巴癌才有既定表面分子）；② **找不到專一的 tumor antigen 就沒有 CAR 可做**；③ **貴**——老師說最早一劑約**台幣 3,500 萬**，目標降到 1,000 萬甚至 200 萬，但還很遠。
- **CRS（cytokine release syndrome，細胞激素釋放症候群）** ：第一代 CAR-T 大量失敗就是因為過度 T 細胞活化 → cytokine storm → 高燒。解法是**雞尾酒療法**：活化的同時監控發炎，用**抗細胞激素中和抗體（IL-6 抗體）**壓下來。

## 8. 癌症的特徵（Hallmarks of Cancer）⭐

**2011 年 Hanahan & Weinberg（Cell 144）八大 hallmark**，老師用「時鐘」來講：

- **早上七點：Genome instability & mutation** —— 萬惡之始（突變＋表觀遺傳不穩定）。
- Sustaining proliferative signaling（oncogene gain of function）
- Evading growth suppressors
- **Resisting cell death**（tumor suppressor gene 突變 → 不死之身 → immortalization）
- Deregulating cellular energetics（**不挑葡萄糖，喜歡乳酸堆積的微酸環境**）
- Enabling replicative immortality
- Tumor-promoting inflammation + Inducing angiogenesis ⭐
- **Avoiding immune destruction**（被放在「下午兩點」）
- Activating invasion & metastasis

🎙️ **老師對這張圖的意見（很可能考觀念題）**：Weinberg 把 avoiding immune destruction 放在下午兩點，老師認為位置不對——「免疫辨識早在早上七點基因變異時就啟動了，不可能到下午兩點才攻擊它」。**免疫脫逃也在很早期就決定了。**

**發炎與血管新生的邏輯** ⭐：腫瘤團塊中心離血管最遠 → 養分最少 → 先死 → 釋放 DAMP（damage-associated molecular pattern）→ 誘發先天免疫活化與發炎 → 免疫細胞浸潤 → 浸潤的免疫細胞「造橋鋪路」促成 angiogenesis → 腫瘤取得氧氣與養分 → 再經血管轉移。第一波被擠進血管的正常腫瘤細胞會被清掉，能成功遠端轉移並 colonize 的，是已經具備免疫脫逃（甚至幹細胞特性）的那一群。

**2022 年 Cancer Discovery 的四個新增 hallmark**（十年一更新）：

| 新增項目                                   | 內容                                                                                                                       |
| ------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------- |
| **Senescent cells（衰老細胞）**            | 衰老細胞失去 DNA 修補能力 → 基因體不穩定↑；同時**免疫衰老** → 監控力↓。老師：免疫力與癌症發生率在 **60–65 歲出現死亡交叉** |
| **Unlocking phenotypic plasticity**        | 分化可塑性解鎖 → **EMT（epithelial-mesenchymal transition）** → 上皮細胞變間質樣、到處亂跑 → 侵襲轉移                      |
| **Nonmutational epigenetic reprogramming** | 不靠突變、靠表觀遺傳做壞；反過來說**也可能被「教化」回來** → reprogramming 是新的治療方向                                  |
| **Polymorphic microbiomes**                | 首度把**微生物菌叢**納入；年輕菌叢移植到老鼠身上 → 老鼠變年輕（菌叢調控抗老化免疫力）                                      |

## 9. 免疫監控與免疫編輯：3E 理論 ⭐⭐⭐

- **Cancer immunosurveillance（免疫監控）**：1957 年 Burnet 與 Thomas 提出，免疫系統持續監控變異細胞。
- **Cancer immunoediting（免疫編輯）**：腫瘤為了存活而改寫免疫，從抑制癌症變成促進癌症 → 3E theory。

| 階段                    | 發生什麼                                                                                                                                                                              |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Elimination（清除）** | **絕大多數腫瘤停在這一期**。腫瘤抗原經 APC 呈現 → 招集 CD4、CD8、γδ T、NKT、NK、macrophage、neutrophil → 形成抗癌環境。老師：「正在讀書的各位，身體都可能正處於這個 phase。」         |
| **Equilibrium（平衡）** | 變異持續累積，**該死的死、不該死的留下**。腫瘤**失去 MHC I 呈現**、生長變慢（**senescence**）→ 不易被發現；NK 仍可辨識無 MHC 的細胞，但腫瘤也發展出保護手段 → 相安無事的 stable stage |
| **Escape（脫逃）**      | 累積出極度 malignant 的 genotype → **MHC I↓、IFN-γ 反應↓**、招募 **Treg、MDSC** → 數百至數千個細胞脫逃 → 大量增生、轉移                                                               |

### 三期對照（考題怎麼分辨）

|  | Elimination（清除） | Equilibrium（平衡） | Escape（脫逃） |
|---|---|---|---|
| 發生什麼 | 免疫細胞殺光變異細胞 | 免疫系統**挑掉敏感的、留下耐打的**；雙方對峙 | 腫瘤長出免疫系統壓不住的特性 |
| 腫瘤狀態 | 被清除（**絕大多數停在這期**） | **休眠（dormancy）**、長得慢（senescence）、**失去 MHC I** → 不易被發現 | 大量增生、轉移 → **臨床上看得到的癌症** |
| 免疫這邊 | CD4、CD8、γδ T、NKT、NK、巨噬細胞、嗜中性球；**IFN-γ、perforin、TRAIL、FasL** | NK 仍可辨識無 MHC 的細胞，但腫瘤也發展出保護手段 | **Treg、MDSC** 大量招募；IFN-γ 反應↓；數百到數千個細胞脫逃 |
| 考題關鍵字 | most tumors eradicated | stable stand-off、lose MHC I、slow growth | Treg／MDSC recruited、disseminate |

- **轉形不屬於 3E**：致癌物、輻射、慢性發炎、HBV／HPV／*H. pylori* 讓正常細胞轉形（p53、Rb↓，Ras↑）是 3E **之前**的步驟。
- 三期不一定照順序走：腫瘤也可能直接進入平衡期或脫逃期。

### 殺手階段用的四種武器（Elimination phase）

**IFN-γ、Perforin、TRAIL、FasL**（FasL 結合 **CD95** 傳遞死亡訊號；TRAIL 屬 TNF superfamily）。

**正常細胞 → transformed cell 的上游**（p.17 左半圖）：
**Carcinogens、radiation、chronic inflammation、遺傳因子、病毒／細菌感染（HBV、HCV、HPV、*H. pylori*）**→ p53、Rb（tumor suppressor）↓、Ras（oncogene）↑ → immortalization / transformation。

- **超過 50% 的惡性癌具有「脫掉 MHC class I」的能力**。老師：「如果要開十六堂課教人怎麼成為腫瘤，**第一堂課就是如何丟掉 MHC**。」

<div data-fig="immunoediting-3e"></div>

## 10. 腫瘤免疫逃脫的五大機制 ⭐⭐⭐

| 機制                                                      | 內容                                                                                                                                                          |
| --------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **① 低免疫原性（low immunogenicity）**                    | 沒有 **MHC I**（失去 **signal 1**，T 細胞根本看不到 → 老師：「叫鬼細胞」）、沒有 **B7**（失去 **signal 2** → T 細胞 **anergy** 甚至 apoptosis）、沒有黏附分子 |
| **② 被當成自身（tumor treated as self）**                 | 腫瘤釋放 self-antigen 營造 tolerance 環境                                                                                                                     |
| **③ 抗原調變 / 高度胞吞（antigenic modulation）**         | 抗體一結合表面蛋白，腫瘤就快速 **endocytosis** 把免疫球蛋白吃掉 → **NK 還沒來、Fc 還沒固定就沒了** → 阻斷 ADCC 與補體固定                                     |
| **④ 腫瘤誘導免疫抑制（tumor-induced immunosuppression）** | 分泌 **IDO、TGF-β、IL-10**；表現 PD-L1 接上 T 細胞的 PD-1 → T 細胞「關機」                                                                                    |
| **⑤ 腫瘤誘導豁免位置（tumor-induced privileged site）**   | 伴隨 **EMT** 與 **fibrosis** 形成 barrier → 免疫細胞無法浸潤                                                                                                  |

🎙️ **為什麼腫瘤明明是硬塊、老師卻說癌細胞很軟？** 癌細胞本身 cytoskeleton 一直在變動、非常軟才好 migrate；硬的是它用**組織纖維化**做出來的保護鞘（sheath），而這層纖維化正好擋住免疫細胞浸潤。

### MHC I 流失的實例與對策 ⭐⭐

- **前列腺癌染色圖**：紫色是細胞核，紅棕色是 MHC class I。大部分癌細胞周圍**完全沒有紅棕色** → 已丟掉 MHC I。
- 🎙️ **這解釋了為什麼免疫療法後會「先消後復發」**：活化的 T 細胞只殺得掉還留著 MHC I 的那一群，沒 MHC 的留下來 → 復發。關鍵詞是腫瘤的異質性（heterogeneity）。
- **植入實驗**（nude mice vs normal mice）

| 植入的腫瘤      | normal mice（有 T）    | nude mice（無胸腺、無 T） | 解讀                                               |
| --------------- | ---------------------- | ------------------------- | -------------------------------------------------- |
| **帶 MHC I**    | 先長後消（T 細胞清掉） | **一路長大**              | **CTL 需要 MHC I**                                 |
| **不帶 MHC I**  | **長得比較快**         | **長得比較慢**            | **NK 不需要 MHC I**；無 T 的宿主 NK 反而更強       |
| 把 MHC I 送回去 | 又回到第一組的情形     | —                         | 可作為**基因療法**（送 mRNA 讓腫瘤重新表現 MHC I） |

- **臨床判讀**：**有 MHC 的腫瘤 → 以 T 細胞為主；沒 MHC 的腫瘤 → 以 NK 為主。** 這是精準醫療「先了解腫瘤特性再對症下藥」的基礎。

## 11. IDO 與 Galectin ⭐⭐

### IDO（indoleamine-pyrrole 2,3-dioxygenase，INDO）

- 催化 **L-tryptophan → N-formylkynurenine**；tryptophan 是免疫細胞增殖的必需胺基酸。
- **最早是在 APC（樹突細胞）上發現的，而且屬於正常的免疫恆定** ⭐：DC 呈現抗原活化 T → 活化的 T 釋放 **IFN-γ** → 回饋 APC 增加 MHC，**同時也誘導 IDO 與 PD-L1** →「我活化了你，也要有辦法讓你 shut down」。
- **腫瘤 gain of function 學會了這一招**：表現 IDO → 抑制 T 細胞增生、誘導 Treg 增殖。
- **正回饋迴路**：活化的 Treg 用 **CTLA-4** 與 APC 的 **B7（CD80／CD86）**作用 → 再活化 IDO 基因表現。
  - ⚠️ 百十二 W15-1 原文誤寫成 **CTLA-2**，W15-2 已自行更正為 CTLA-4，以 **CTLA-4** 為準。
- 腫瘤會**依時期調控 IDO**，需要抗衡免疫系統時才表現。

### Galectins（半乳糖凝集素）

- 是一個 **superfamily**；國內中研院 **劉扶東院士**是此領域代表。
- 許多癌細胞**異常表達 galectin** → 精準攻擊 T 細胞（誘導凋亡）→ 免疫抑制；也能**穩定 oncogene BCL2** 使其過度表現。
- ⚠️ **galectin family 同時有 pro-tumor 與 anti-tumor 成員**（放火的跟滅火的都有）；部分可作為 tumor rejection antigen 與藥物標的。

## 12. 腫瘤微環境（TME）⭐⭐⭐

**TME = tumor microenvironment**。老師：「這個字一定要記起來，TME 決定了癌化的環境。」浸潤進來的免疫細胞會被 TME 影響而為虎作倀。

### 免疫抑制性的細胞（考古最愛考）

| 細胞                                            | 關鍵內容                                                                                           |
| ----------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| **Treg**                                        | **CD3⁺ CD4⁺ CD25⁺ FOXP3⁺、CD127（IL-7R）⁻**；分泌 IL-10、TGF-β。癌症病人高表達；自體免疫病人低表達 |
| **MDSC**（myeloid-derived suppressor cell）     | 骨髓來源的抑制細胞，概念等同胎盤的 small lymphocytic suppressor cell                               |
| **TAM**（tumor-associated macrophage）＝ **M2** | 見下表                                                                                             |
| N2 neutrophil                                   | 嗜中性球也分 **N1（抗腫瘤）／N2（促腫瘤）**                                                        |

- 🎙️ 老師的比喻：毒殺型 T 細胞是**荷槍的霹靂小組**，但 **Treg 就是坐在裡面喝茶的督導**——沒有命令不能攻堅，甚至會下反派命令。「越惡質的腫瘤，越喜歡用自己人打自己人。」
- 🎙️ Treg 的諾貝爾背景：日本學者（坂口志文）發現缺少這群細胞的小鼠**自發性自體免疫**；美國團隊發現轉錄因子 **FOXP3** 的突變。

### 巨噬細胞極化（macrophage polarization）⭐⭐

|      | **M1（Type 1，抗腫瘤）**                       | **M2 ＝ TAM（Type 2，促腫瘤）**                        |
| ---- | ---------------------------------------------- | ------------------------------------------------------ |
| 誘導 | **IFN-γ**、LPS、GM-CSF                         | **IL-10**、IL-4、IL-13、M-CSF、corticosteroid          |
| 分泌 | TNF-α、IL-1、**IL-12、IL-23**、CXCL10、**ROI** | **IL-10**、IL-1ra、IL-1R decoy、CCL17／18／22          |
| 功能 | 抗菌、**腫瘤抑制**、免疫刺激                   | **組織修復與血管新生**、促進腫瘤、下調 M1 與專一性免疫 |

- TME 中較多 **IL-10、TGF-β** → monocyte 偏向分化成 **M2** → 抑制 M1 與專一性免疫 → 促進腫瘤生長。
- ⚠️ **M2 本身不是壞東西**：原本的任務是 tissue repair 與 angiogenesis，只是**發生在腫瘤**就變成幫兇。
- 🎙️ **治療方向：reprogramming**——用 enzyme inhibitor 等手段改造 TME，把 **M2 轉回 M1**。實驗室做法：把癌細胞培養液（含 IL-10）加到 macrophage 上就能做出 M2；加 IFN-γ 則變 M1。
- 同理：**IDO 有抑制劑、IL-10／TGF-β 有中和抗體、Treg 也有抑制劑**，都可以用來逆轉 TME。

## 13. 免疫檢查點（Immune Checkpoint）⭐⭐⭐

**定義**：T 細胞活化的 signal 1 = TCR、signal 2 = 共刺激／共抑制、signal 3 = cytokine。把 signal 2 統稱為 checkpoint——檢查「要不要活化」。活化訊號 > 抑制訊號就活化，反之則否。

**沒有 B7 的腫瘤**（p.27，Janeway 16-18）：即使腫瘤帶著 MHC I 和 tumor rejection antigen，只要不表現 B7，CD28 就空著 → signal 2 傳不出去 → T 細胞 anergy 甚至 apoptosis → 小鼠仍然死掉。把 **B7 基因送回腫瘤細胞**，腫瘤就長不出來了。

> 這正是考古題「把什麼基因 transfect 進腫瘤細胞可刺激抗腫瘤免疫」的答案：**B7 與 GM-CSF**。

### 兩個主角 ⭐⭐⭐

|            | **CTLA-4（CD152）**                                         | **PD-1（CD279）**                                                                       |
| ---------- | ----------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| 發現者     | **James P. Allison**（MD Anderson）                         | **本庶佑 Tasuku Honjo**（京都大學）                                                     |
| 配體       | **B7（CD80／CD86）**，與 CD28 搶同一個位置，親和力高 >20 倍 | **PD-L1**（APC、腫瘤、發炎組織）、PD-L2                                                 |
| naïve T 上 | 不表現                                                      | **不表現**（要抗原刺激後才快速上升）                                                    |
| 作用時機   | 活化**早期**、淋巴結 **priming**；Treg 大量表現             | 作用期（effector）、周邊組織／腫瘤旁                                                    |
| 結果       | 搶走 B7 → **anergy**                                        | 傳遞抑制訊號 → **activation-induced cell death**、exhaustion                            |
| 藥物       | anti-CTLA-4：**ipilimumab（Yervoy）**                       | anti-PD-1：**pembrolizumab（Keytruda）、nivolumab（Opdivo）**；anti-PD-L1：atezolizumab |

- **PD-1 的字面意義**：programmed death-1，**effector T 做完事就該死**，PD-L1 就是來驅動它死的。
- **腫瘤的利用方式**：腫瘤**高度表現 PD-L1** → 抑制活化的 T 細胞 → 免疫脫逃。
- **ICI = immune checkpoint inhibitor / blockade（ICB）/ therapy（ICT）** ⭐：用中和抗體夾擊 receptor 與 ligand → restore / reactivate T cell → T 細胞再釋放 IFN-γ、TNF-α 毒殺腫瘤。
  - ⚠️ 關鍵觀念：**是「解除煞車」，不是直接活化劑**。
- **2018 諾貝爾生理醫學獎**；兩人在得諾貝爾之前先拿了台灣的唐獎（Tang Prize）生技醫藥獎。🎙️ 老師：「唐獎現在是諾貝爾生理醫學獎的前哨站。」
- **副作用**：煞車放掉 → **自體免疫**（irAE）。老師：怎麼解決這個副作用，可能是新療法的啟發點。

### 共刺激 vs 共抑制分子總表⭐

|                  | **共刺激（co-stimulatory，油門）**         | **共抑制（co-inhibitory，煞車）**             |
| ---------------- | ------------------------------------------ | --------------------------------------------- |
| 分子             | **CD28、OX40、GITR、CD137（4-1BB）、CD27** | **CTLA-4、PD-1、TIM-3、VISTA**                |
| 抗腫瘤要用的抗體 | **Agonistic antibody（刺激型）**           | **Blocking／neutralizing antibody（中和型）** |

- **方向要跟著疾病換**：目標是**抗腫瘤 → 活化 T**（刺激共刺激因子 ＋ 中和共抑制因子）；目標是**自體免疫或抑制移植排斥 → 抑制 T**（整組反過來用）。這張圖「有很大很大的商機」。

### 免疫療法的限制 ⭐⭐

- **整體只有約 20%（五分之一）的病人有效**。老師：「再多的飛彈天空飛，壞蛋只要躲得好好的，打哪裡都沒有用。」
- Allison 發表在 Cell 的 anti-CTLA-4 資料：**約三分之二是 non-responder**。基因定序發現 responder 與 non-responder 的差別在 IFN-γ pathway 基因的表現——non-responder 的 IFN-γ 路徑基因低表現，負向抑制基因反而上調。
- 每個腫瘤的脫逃機制都不同 → **治療前必須先檢測是哪一種機制**，而且難治型腫瘤需要多靶向／雞尾酒療法。

<div data-fig="checkpoint-blockade"></div>

## 14. IFN-γ 的抗癌角色 ⭐⭐⭐

- **Type II interferon（又稱 immune interferon）**；對照 Type I = IFN-α（所有有核細胞）／IFN-β（偏好 fibroblast），Type III 存在於某些反芻動物。
- **由誰分泌** ：**活化的 T 細胞（Th1）、NK、NKT、dendritic cell**；作用於帶 **IFNGR** 的細胞。
- **三大功能**：

| 類別                 | 內容                                                                                 |
| -------------------- | ------------------------------------------------------------------------------------ |
| **Immunomodulation** | **Macrophage-activating factor**（monocyte → M1）、增加抗原呈現與 MHC、促進 Th1 分化 |
| **Antimicrobial**    | 抑制病毒複製、**autophagy 殺微生物**（結核、沙門氏菌）                               |
| **Anticancer**       | **抑制腫瘤生長、促進 apoptosis、增加 MHC、抑制移動、增加藥物敏感性**                 |

- ⚠️ **IFN-γ 不是直接毒殺** ⭐：它的角色是**對 priming 中的癌細胞／感染細胞「鋪路」**——上調大量死亡相關基因（蛋白質多半以 **proform** 存在），等真正的執行者（perforin／granzyme B、FasL）下令才動手。老師：「要先鋪好型態，才有辦法砍頭。」
- 文獻指出 IFN-γ 可誘導**兩三百種**基因。抗癌機轉是上調 IRF1、Fas/FasL、p53（講義 p.34）。
- **基因剔除實驗** ：**IFN-γ knockout 小鼠與 perforin knockout 小鼠都會自發性長出腫瘤** → 兩者都是抗癌不可或缺的角色。
- 🎙️ **為什麼臨床不直接用 IFN-γ 治腫瘤**：它會活化全身免疫系統造成迅速高燒，太難控制；真要用也是局部給藥。

## 15. 癌症免疫雷達圖（Cancer immunogram）⭐

做精準免疫療法前，先測病人的免疫狀態，再決定用什麼藥。七個軸：

| 軸                                         | 檢測什麼                                                                          |
| ------------------------------------------ | --------------------------------------------------------------------------------- |
| **Tumor foreignness**                      | 基因定序看突變負荷（單一型 or 複雜型）                                            |
| **General immune status**                  | 抽血看**淋巴球數量**                                                              |
| **Immune cell infiltration**               | T 細胞有沒有浸潤進腫瘤 → **hot tumor（有浸潤、PD-L1 多）vs cold tumor（無浸潤）** |
| **Absence of checkpoint**                  | **有沒有 PD-L1**（沒有靶就別給藥）                                                |
| **Absence of soluble inhibitors**          | **IL-6、CRP** 等發炎指標                                                          |
| **Absence of inhibitory tumor metabolism** | **LDH、glucose** → 腫瘤處於高度增殖還是 silence                                   |
| **Tumor sensitivity to immune effectors**  | **MHC 表現**與 IFN-γ 敏感性                                                       |

- 🎙️ **台灣的實務**：衛福部要求打 anti-PD-1／PD-L1 前**先做 biopsy 做免疫病理染色**，確認有 PD-L1 表現才給健保給付，否則自費。（原本一療程約 25 萬）
- 🎙️ 另一個重點是**兵要在**：化療本身會把淋巴系統殺掉，所以「治療無效的病人多，是因為免疫力已經不全了」→ **確診腫瘤後應越早介入免疫療法**。

## 16. IFN-γ signaling（老師明說：補充，不列入考試範圍）

> 🎙️ 逐字稿 2779–2782 行：「這部分我先講，**不列入考試範圍**，當作額外的，因為這裡已經涉及到分子免疫學的角色。」以下僅供理解，考前可略過。

- **活化路徑**：IFN-γ（dimer）→ **IFNGR1／IFNGR2** → **JAK2 自體磷酸化** → 轉磷酸化 **JAK1** → JAK1 磷酸化 IFNGR1 胞內端 **Tyr440** 形成 **docking site** → **STAT1** 靠港 → JAK2 磷酸化 **STAT1 Y701** → 形成 dimer → **Ser727 磷酸化**穩定 → 入核驅動 immunomodulation／antiviral／anticancer 基因。
- **負回饋**：SOCS1、SOCS3（不是 SOCS2）搶 JAK1／JAK2 的結合位；**SHP2**（Src homology-2 domain-containing phosphatase 2）是**雙重專一性去磷酸酶**，把 JAK2 與 STAT1 的 tyrosine 與 serine 都去磷酸化。
- **腫瘤逃離 IFN-γ 的三條路**：① 微環境中 Treg 的 IL-10 → 癌細胞產生 **SOCS3**；② 癌細胞**自己產生 IL-10** → SOCS3；③ **過度表現 SHP2**（幽門螺旋桿菌的 CagA 會結合並活化 SHP2 → 胃癌）。
- 📌 對照記憶：另一個常考的 phosphatase 是 **calcineurin（PP2B）**，NF-AT 的上游，**cyclosporine／tacrolimus** 就是抑制它來抗移植排斥。

=== slides ===

# 上課重點

## 📑 講義重點（39 頁，逐頁對照）

| 頁                    | 內容                                                                                                                                                                                       |
| --------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 1                     | 標題 **Tumor (+/−) Immunology**                                                                                                                                                            |
| **2**                 | **Immune tolerance in pregnancy**：胎盤九大機制（trophoblast 無 MHC I／II 但有 **HLA-G**、anti-A/B IgM、**IDO**、neurokinin B、Treg/IL-10、small lymphocytic suppressor、syncytium、EFDS） |
| **3–4**               | 16-13 小鼠移植瘤實驗（**memory + specificity**）；Fig 16.17 點突變產生 new peptide / new epitope                                                                                           |
| **5–6**               | 16-15 **Table 16.16 腫瘤抗原總表**（CDK4、β-catenin、caspase 8、MAGE/NY-ESO-1、**tyrosinase**、**HER-2/neu**、MUC-1、GP100/TRP2、**HPV E6/E7**）                                           |
| 7                     | Table 16.19 依**腫瘤組織來源**分類的抗原（CD20、CEA、CA-125、EGFR、VEGF、FAP-α…）                                                                                                          |
| **8**                 | 16-16 **Fig 16.18 單株抗體三種打法**：裸抗體（NK CD16 → ADCC）／接 toxin／接 radionuclide                                                                                                  |
| 9–10                  | **Table 16.7 臨床單株抗體清單**（rituximab、OKT3、infliximab、tocilizumab、omalizumab、ipilimumab…）                                                                                       |
| **11**                | **2011 諾貝爾**：Beutler、Hoffmann（innate／PRR）＋ Steinman（dendritic cell）                                                                                                             |
| 12                    | **DC vaccination** 實驗室製程（monocyte → DC → 教育抗原 → 回輸）                                                                                                                           |
| **13**                | **CAR 構造與 1G／2G／3G**：scFv → CD3ζ → ＋CD28 → ＋4-1BB、OX40（TRAF2）                                                                                                                   |
| 14                    | **Hallmarks of Cancer: The Next Generation**（Cell 144, 2011，Hanahan & Weinberg）八大特徵                                                                                                 |
| 15                    | **Cancer Discov. 2022** 四個新增：senescent cells、phenotypic plasticity、epigenetic reprogramming、polymorphic microbiomes                                                                |
| **16**                | **Fig 16.12 3E**：elimination → equilibrium → escape                                                                                                                                       |
| **17 / 21 / 24 / 36** | **同一張 Immunity 2004 大圖**（Burnet & Thomas 1957）反覆出現當地圖：左半是致癌因子 → p53/Rb↓、Ras↑ → transformed；右半是 3E，殺手武器 **IFN-γ／perforin／TRAIL**                          |
| 18                    | 16-14 腫瘤被 **edited** 的各種脫逃方式（低免疫原性、抗原調變、免疫抑制、privileged site）                                                                                                  |
| **19**                | **前列腺癌 MHC I 染色**：紫＝細胞核，紅棕＝MHC I，癌細胞周圍無紅棕                                                                                                                         |
| **20**                | 失去全部 MHC I 的腫瘤**更容易被 NK 殺死**（nude vs normal mice 生長曲線）                                                                                                                  |
| 22                    | **IDO**：L-tryptophan → N-formylkynurenine（J Clin Invest 2007）                                                                                                                           |
| 23                    | **Galectins** as modulators of tumour progression（Nat Rev Cancer 2005）                                                                                                                   |
| 25                    | Nature 2011 Fig 1 **抗腫瘤免疫的產生與調控**（DC→淋巴結→T 浸潤殺腫瘤；PD-1／PD-L1、Treg 造成 immunosuppression）                                                                           |
| **26**                | **Polarization of macrophage function**：M1 vs M2 完整對照（Solinas, J Leukoc Biol 2009）                                                                                                  |
| **27**                | 16-18 **Checkpoint blockade**；沒有 B7 的腫瘤 → T 細胞不活化                                                                                                                               |
| 28                    | **唐獎**頒給 Allison 與 Honjo                                                                                                                                                              |
| **29**                | Immune checkpoint therapy：**共刺激 vs 共抑制分子總表**＋agonistic／blocking antibody                                                                                                      |
| **30**                | **Limitations of Immune Therapy**：PD-L1 +/−，只有約 20% 有效                                                                                                                              |
| 31–32                 | **Escape from IFN-γ immunosurveillance**（Allison 的 responder／non-responder 基因表現）                                                                                                   |
| **33**                | **Type II Immune IFN-γ**：來源與三大功能（immunomodulation／antimicrobial／anticancer）                                                                                                    |
| **34**                | **Anticancer IFN-γ**：perforin KO 與 IFN-γ KO 小鼠都自發長瘤；IFN-γ 透過 IRF1、Fas/FasL、p53 抗癌                                                                                          |
| 35                    | **Cancer Immunogram**（Science 2016）七軸雷達圖                                                                                                                                            |
| 37–38                 | IFN-γ 的 **JAK/STAT** 訊號與 **SOCS1/3、SHP2** 負回饋　← **老師明說不考**                                                                                                                  |
| 39                    | 總結：Concurrently reversing IFN-γ signaling is crucial for cancer                                                                                                                         |

## 🎙️ 上課錄影重點（林秋烽，12/16）

- **開場定調**：標題的 (+/−) 是全章主軸——腫瘤既被免疫清除，也需要免疫（發炎、血管新生、Treg）來幫它長大。
- **胎盤先講再講腫瘤**是刻意的：胎盤的免疫抑制招式（低 MHC、IDO、IL-10、Treg、suppressor cell）就是腫瘤後來抄的範本。「**回去抱一下你媽媽**。」
- **AFP**：男性 AFP 高 → 懷疑癌症；女性 → 先排除懷孕。懷孕與癌症都在營造免疫制衡環境。
- **免疫辨識的時間點**（老師對 Weinberg 的 hallmark 圖提出異議）：「免疫學不會那麼下午兩點才跑出來」——**七點基因變異、免疫系統就已經在那裡了**，免疫脫逃也在早上七八點就決定了。
- **「如何成為腫瘤的第一堂課：如何丟掉 MHC」**，>50% 惡性癌具此特性。
- **異質性（heterogeneity）**解釋復發：免疫療法只殺掉有 MHC 的那一群，剩下的長回來。
- **Treg 是「在店裡喝茶的督導」**，毒殺 T 細胞是霹靂小組，沒有命令不能攻堅。「越惡質的腫瘤，越喜歡用自己人打自己人。」
- **抗體的方向性**：結合之後可以是抑制（blocking／neutralizing），也可以因為擾動而活化（agonistic）。「以後看到抗體要小心它是 positive 還是 negative。」
- **CAR-T**：第一代用完就丟（activation-induced cell death）→ 二代加 **CD28** 求增殖 → 三代加 **TNF 家族**求存活。第一代臨床大量失敗是因為 **cytokine storm**，現在用**雞尾酒療法**（抗細胞激素中和抗體）補救。對 solid tumor 效果差，一劑最初約**台幣 3,500 萬**。
- **腫瘤很軟**：cytoskeleton 不斷變動才好 migrate；摸到的硬塊是它用**纖維化**做的保護鞘，順便擋住免疫細胞浸潤。
- **IDO／PD-L1 的本質是免疫恆定**：活化的 T 釋放 IFN-γ 回饋 APC，APC 一邊增加 MHC、一邊增加 IDO 與 PD-L1 把 T 關機。腫瘤只是 **gain of function** 把這套偷來用。
- **免疫療法只有 20% 有效**，五分之四的病人是被 select 出來的極度免疫抗性；而且這些腫瘤**對 IFN-γ 不感受**，給藥後有時反而走向更差的 survival。
- **唐獎是諾貝爾生理醫學獎的前哨站**；Honjo 實驗室與北醫有實際交流（學姐赴京都大學）。
- **IFN-γ 不直接毒殺**：它負責「鋪路」把死亡相關基因的 proform 準備好，等執行者下令。「要先鋪好型態，才有辦法砍頭。」
- **IFN-γ signaling（JAK/STAT、SOCS、SHP2）老師當場說不列入考試範圍**（逐字稿 2779–2782 行）。

=== exam ===

# 考點分析

> 本章在期末佔 **8 分**（另有「疫苗和免疫治療」8 分）。考古集中在**三大塊**：免疫檢查點、CAR-T、免疫編輯／TME，幾乎年年重複，題幹常常一字不改。

## 高頻考點

1. **Immune checkpoint 的標靶**：CTLA-4、PD-1、PD-L1、TIM-3 ——題目問「可當抗癌標靶的是哪些」，答案幾乎都是 **All of the above**。（113 w16-34、w16-40；108 期末 35）
2. **CTLA-4 競爭的路徑是 CD28–B7.1** ⭐⭐⭐。CTLA-4 與 CD28 搶同一個 B7（CD80／CD86），**親和力高 >20 倍**。**不是** OX40–OX40L、CD8–MHC I、LFA-1–ICAM-1。
3. **CTLA-4 表現在 T 細胞（活化後）與 Treg 上，不是表現在腫瘤細胞上** ⚠️ ——這是最經典的錯誤選項。腫瘤表現的是 PD-L1。
4. **CAR-T 的構造 = anti-CD19 scFv ＋ 共刺激域（4-1BB／CD28）＋ CD3ζ**。CTLA-4 不是 CAR 的零件（113 w16、111 期中、模擬題都考過）。三代的差別：1G 毒殺 → 2G 增殖／細胞激素 → 3G 存活，問「next generation 的優勢」答 All of the above。
5. **CAR-T 最具代表性的急性副作用 = 細胞激素釋放症候群（CRS）**，用 IL-6 抗體（tocilizumab） 處理。（1141 記題第 62 題）
6. **CAR-T 的抗原專一性來自「抗體的單鏈可變區（scFv）」**，不是 TCRα、不是 CD28、不是 CD3ζ、不是 MHC。（1141 記題第 61 題）
7. **TME 中的免疫抑制細胞 = Treg、MDSC、TAM（M2）** ⭐⭐⭐。CTL 與 IFN-γ 不是（它們促進抗腫瘤）。問「哪個不是免疫抑制細胞」而選項是 Treg／MDSC／TAM → 答 None of the above。
8. **維持免疫抑制的可溶性因子 = IL-10、TGF-β、IDO（＋PD-L1）**，答 All of the above。
9. **Immune editing 的策略 = low immunogenicity、antigenic modulation、immunosuppression**。⚠️ 反向選項：「high IFN-γ, low IL-10」「high MHC expression」「antigenic stimulation」「immunoenhancement」都是錯的——腫瘤要的是低抗原性、低 MHC、高 IL-10、低 IFN-γ。
10. **MHC I 與 NK** ⭐⭐⭐：腫瘤**缺乏 MHC class I** 時，**NK 的毒殺效果更好**（missing self）；CTL 則需要 MHC I。
11. **分泌抗癌 IFN-γ 的細胞 = NK、CTL、NKT（All of the above）**；但 ⚠️ IFN-γ 與 CTL 的「直接毒殺作用」沒有直接關聯——直接執行的是 perforin、granzyme、FasL。這兩題看似矛盾，要看題目問「分泌」還是問「直接毒殺」。
12. **Nude mice（FOXN1 突變）**：無胸腺 → 只缺 T 細胞免疫；macrophage 與 NK 不受影響（NK 反而更發達）。
13. **Transfect 進腫瘤細胞可誘發抗腫瘤免疫的基因 = B7 ＋ GM-CSF**；免疫球蛋白與 TCR 基因不行（給敵人武器，而且非 B/T 細胞無法完成重組）。
14. **2011 諾貝爾 Ralph Steinman = 發現 dendritic cell**；2018 諾貝爾 Allison（CTLA-4）＋ 本庶佑（PD-1）。
15. **B 細胞淋巴癌的靶點 = CD19／CD20**（不是 CD3／CD16／CD56／CD8）；rituximab（anti-CD20）清除的是 B 細胞；trastuzumab（Herceptin）針對 HER-2/neu；CML 標靶藥針對 Bcr-Abl tyrosine kinase。
16. **ADCC 由 NK 細胞介導**（透過 CD16 ＝ FcγRIII）。
17. **Treg 抑制免疫的機制 = 表現 FOXP3、分泌 IL-10／TGF-β**（不是 IFN-γ）。

## 📝 出題模式

- 林秋烽老師的題目**幾乎都是英文、選項固定五個（A–E），而且大量使用 "All of the above"／"None of the above"**。看到這種格式先想「是不是全都對」。
- 題幹常直接抄投影片標題句，例如 _"Cancer cells edit immunity to make microenvironment for tumorigenesis. Please answer which strategy is used for facilitating immune editing"_——**同一句題幹在 113 與 108 期末各出現過，只有選項換掉**。
- 共筆特別註明「**國考題每年這邊都會出至少兩題**」，所以百十二 W15-2 末尾那 13 題國考題值得整套看過。
- 本章也常被拆到其他章節出題（先天免疫的 NK vs CTL、T 細胞發育的 signal 2、移植免疫的 belatacept）。

## ⚠️ 陷阱整理

| ✗ 錯誤敘述                                            | ✓ 正確                                                                                     |
| ----------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| 腫瘤細胞累積突變後會**表現 CTLA-4** 抑制 T 細胞       | CTLA-4 在 **T 細胞／Treg** 上；腫瘤表現的是 **PD-L1**                                      |
| anti-CTLA-4／anti-PD-1 是**活化劑**                   | 是 **blockade（解除煞車）**，讓 T 細胞 reactivate                                          |
| CAR-T 是取**健康人**的 T 細胞改造後打回病人           | 是取**病人自己**的 T 細胞（autologous）                                                    |
| CTLA-4 是 CAR 的組成之一                              | CAR = **scFv ＋ 4-1BB/CD28 ＋ CD3ζ**；CTLA-4 是 checkpoint                                 |
| Tumor immunoediting 會**促進 T 細胞毒殺、使腫瘤縮小** | immunoediting 的結果是**腫瘤脫逃**；會導致突變、抗原消失、細胞特性改變                     |
| NK 細胞**有抗原特異性**                               | **沒有**（靠活化／抑制受體的平衡）；CTL 才有                                               |
| 腫瘤靠**提高 MHC I／增強體液免疫**來逃脫              | 靠**降低 MHC I**（並下調 TAP、LMP2/7、tapasin）                                            |
| **IFN-γ 直接毒殺腫瘤細胞**                            | IFN-γ 是**鋪路（priming）**，上調 IRF1／Fas-FasL／p53；直接毒殺靠 perforin、granzyme、FasL |
| Treg **過度活化**造成自體免疫                         | 是 Treg **功能不足**（FOXP3 突變 → IPEX）；癌症病人反而 Treg 高                            |
| Treg 都在周邊分化而成                                 | 有 **thymus 來的 nTreg** 與周邊誘導的 iTreg 兩種                                           |
| 第二訊號是 CTLA-4                                     | 第二訊號是 **CD28–B7**；CTLA-4 也接 B7 但傳抑制訊號                                        |
| IDO 只出現在腫瘤                                      | 最早在 **APC（DC）**上發現，屬正常免疫恆定；胎盤也有；腫瘤是偷來用                         |
| Galectin 全都促癌                                     | 有 **pro-tumor 也有 anti-tumor** 成員                                                      |
| M2 macrophage 本質上是壞的                            | 本來負責 **tissue repair／angiogenesis**，只是發生在腫瘤就成幫兇                           |

## 百十二共筆對照

- 百十二分成 **W15-1（前言、妊娠免疫、腫瘤抗原、單株抗體、DC、CAR-T、癌細胞特性、3E、脫逃機制）** 與 **W15-2（IDO、galectin、M1/M2、免疫檢查點、IFN-γ、immunogram、IFN-γ signaling、13 題國考題）** 兩份，今年老師一堂課講完，內容與順序大致相同。
- ⚠️ **百十二 W15-1 把 Treg 回饋 IDO 的分子寫成 CTLA-2，W15-2 已自行更正為 CTLA-4**，抄共筆時要注意。
- ⚠️ **百十二 W15-2 第 4 節寫「IFN-γ 藉由提升 IRF1、Fas/FasL、p5 的表現量」**，p5 應為 p53（講義 p.34 原文為 IRF1, Fas/FasL, and p53）。
- 百十二沒有寫到的、今年有講：**2022 Cancer Discovery 的四個新 hallmark**、Tang Prize、CAR 三代的 TRAF2／OX40、台灣健保 PD-L1 給付前須先做 biopsy 染色。
- 百十三期末共筆 **BOOK3 第 28–46 頁**收的是同一份百十二內容；百十四共筆還沒出。

## ❓ 題目存疑

- **113 考古 w16-37（靈芝多醣體）** 標準答案給 **(B) 刺激 B 細胞分泌抗體**，但選項 (A)「活化巨噬細胞分泌 TNF-α 並增強腫瘤抗原呈現」才是教科書上多醣體（β-glucan → dectin-1／TLR）最常見的作用機制。113 詳解的理由是「誘導出結合癌細胞表面醣分子的抗體，再啟動抗體毒殺」。**考試時照官方答案寫 (B)**，但知道爭議在哪。
- **108 期末 Q35（w16 第 16 題）** 選項是 CTLA-4／PD-L1／PD-1，但 113 詳解的 (C) 寫成 TIM-3 的解釋——那是從 113 w16-40 複製過來的，**對答案 (D) 沒有影響**。
