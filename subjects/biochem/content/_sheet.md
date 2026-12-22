# 考前速記表
<!-- 每張卡片以「## 標題」開頭；「@ch 章節id」加章節連結、「@fig 圖id」加觀念圖按鈕。內容全部整理自各章重點。 -->

## 期末｜原核 vs 真核總表
@ch ch25,ch26,ch27,ch28
| | 原核（*E. coli*） | 真核 |
|---|---|---|
| **複製** origin | **一個** oriC | **很多個** |
| 複製主力 | **Pol III**（Pol I 去 primer） | **Pol ε** leading、**Pol δ** lagging、Pol α 做 primer |
| 單股結合蛋白／clamp | SSB／β clamp | **RPA**／**PCNA** |
| 末端 | 環狀，沒有問題 | 線狀 → **telomerase** |
| **轉錄** RNA Pol | 一種，靠 **σ** 認 promoter | 三種，靠 **TBP／TFII** |
| Promoter | −10、−35 | TATA box（約 −30） |
| 起始 → 延長的開關 | σ 離開 | **CTD 磷酸化** |
| mRNA 加工 | 幾乎沒有 | cap、splicing、poly(A) |
| **轉譯** 核糖體 | **70S**（30S＋50S） | **80S**（40S＋60S） |
| 找起始點 | **SD ↔ 16S rRNA** | **5′ cap → 掃描 → 第一個 AUG** |
| 第一個胺基酸 | **fMet** | Met |
| mRNA | **polycistronic** | monocistronic |
| **調控** | **operon**；attenuation（轉錄轉譯同時） | enhancer、histone、DNA 甲基化、RNAi |

## 期末｜染色體、超螺旋與 apoptosis
@ch ch24
@fig chromatin-levels, supercoil-lk, dna-ladder
- **Histone 八聚體＝(H2A、H2B、H3、H4) × 2**；**H1 在外面**，接 linker DNA。富含 **Lys、Arg**。
- **Lk₀ = bp ÷ 10.5**；**σ = (Lk − Lk₀) ÷ Lk₀**。2,100 bp 少轉 2 圈 → **−0.01**。細胞內是**負超螺旋**。
- 聚合酶**前方正超螺旋、後方負超螺旋**。
- 互補股：先配對、再倒過來寫成 5′ → 3′。

| | Apoptosis | Necrosis |
|---|---|---|
| ATP | **要** | 不要 |
| 細胞 | **縮小**、apoptotic body | 腫脹、破裂 |
| 發炎 | **沒有** | 有 |
| DNA 膠 | **ladder（180 bp 倍數）** | smear |

## 期末｜DNA 複製
@ch ch25
@fig replication-fork, dna-pol-klenow, telomerase
| 蛋白 | 工作 |
|---|---|
| **DnaA** | 認 oriC、打開 AT-rich 的 DUE |
| DnaC → **DnaB** | 送 **helicase** 上去 |
| SSB | 防止重新配對 |
| **DnaG primase** | 做 **RNA primer** |
| **Pol III** | 主力；β clamp 給 processivity |
| **Pol I** | **5′→3′ exo 去 primer**，補 DNA |
| Ligase | 接 nick；*E. coli* 用 **NAD⁺**、真核用 **ATP** |
| **Gyrase** | Topo II：切兩股、用 ATP、引入負超螺旋 |

- Lagging 順序：**primase → Pol III → Pol I → ligase**。兩股速度一樣（trombone model）。
- **3′→5′ exo＝校正**（Pol I、II、III 都有）；**5′→3′ exo 只有 Pol I**。**Klenow＝Pol I 去掉 5′→3′ exo**。
- 標記新 DNA 用 **[α-³²P]dNTP**。**Pol γ＝粒線體**。
- Telomerase：自帶 RNA、反轉錄酶，延長 **3′ 端**（人 TTAGGG）。

## 期末｜DNA 修復
@ch ch25
@fig dna-repair-four
| 修復 | 關鍵 | Polymerase |
|---|---|---|
| **Mismatch** | MutS、MutL、MutH；**沒甲基化的是新股** | **Pol III** |
| **Base excision** | **DNA glycosylase** → AP site → AP endonuclease | Pol I |
| **Nucleotide excision** | UvrA、B、C 切一段 | Pol I |
| **Direct** | **Photolyase** 修 UV dimer；**人沒有** | 不用，也**不用 ligase** |

## 期末｜轉錄與 RNA 加工
@ch ch26
@fig prok-transcription, pol2-ctd, splicing-types, mrna-processing
- **RNA 和 coding（sense）股一樣**，T 換成 U；和 template（antisense）股互補。
- 原核：holoenzyme（有 σ）起始、core 延長。終止：**GC-rich 髮夾＋一串 U**，或 **ρ（ATP 依賴的 helicase）**。

| 真核 | 做什麼 |
|---|---|
| **Pol I** | 28S、18S、5.8S rRNA |
| **Pol II** | **mRNA**、多數 snRNA |
| **Pol III** | **tRNA、5S rRNA** |

| 抑制劑 | 擋誰 |
|---|---|
| **Rifampin** | 原核（β subunit） |
| **α-amanitin** | 真核 Pol II |
| Actinomycin D | 兩者 |

- **CTD 沒磷酸化 → 起始；磷酸化 → 延長**。
- **5′ cap**：m⁷G、5′-5′ 三磷酸。**Poly(A)**：AAUAAA 下游切斷、**不需模板**。**Histone mRNA 沒有 poly(A)**。
- Spliceosome：**U1、U2、U4、U5、U6（沒有 U3）**；intron **5′ GU…A…AG 3′**；2′-OH 攻擊 → **lariat**。
- 反轉錄酶三活性：RNA → DNA、**RNase H**、DNA → DNA；**沒有校正**；**tRNA 當 primer**。AZT、DDI 沒有 3′-OH。

## 期末｜密碼與 tRNA
@ch ch27
@fig codon-anticodon
- 64 個 codon＝61＋3 個 stop（**UAA、UAG、UGA**）。只有一個 codon 的：**Met、Trp**；六個：**Leu、Ser、Arg**。
- **Anticodon 第 1 位（5′）對 codon 第 3 位（3′）**，wobble 在這裡；**I 配 U、C、A**。
- Codon 5′-AUC-3′ → anticodon **5′-GAU-3′**。
- tRNA **3′ 端 CCA** 接胺基酸。活化：ATP → **AMP＋PPi，用 2 個高能鍵**，酵素是 aminoacyl-tRNA synthetase。
- RNA editing：**apoB-100（肝）→ C 變 U → apoB-48（小腸）**。
- 粒線體的密碼表有例外。

## 期末｜轉譯步驟、因子與能量
@ch ch27
@fig translation-initiation, translation-elongation
| 階段 | 因子 | 做什麼 | 高能鍵 |
|---|---|---|---|
| 活化 | synthetase | 胺基酸接上 tRNA | 每個 aa **2** |
| 起始 | **IF1** 擋 A site、**IF2–GTP** 帶 fMet-tRNA **進 P site**、IF3 擋 50S | 70S 組好 | **1** |
| 延長 | **EF-Tu** 送進 A site、EF-Ts 換 GTP | 進貨 | 每鍵 1 |
| | **23S rRNA**（ribozyme） | 形成肽鍵 | 0 |
| | **EF-G** | 往 3′ 端移位 | 每鍵 1 |
| 終止 | **RF** 認 stop codon | 放出多肽 | **1** |

- A 進貨 → P 放胜肽鏈 → **E 離開**。
- 大小算法：**900 bp → 300 aa → 約 30,000**（每個 aa 約 110）。
- Targeting：**signal sequence＋SRP → ER**；**NLS＋importin → 細胞核**。降解：E1 → E2 → E3 → proteasome。

## 期末｜基因調控
@ch ch28
@fig lac-operon-states, trp-attenuation, mirna-sirna
| Lac operon | 沒 lactose | 有 lactose |
|---|---|---|
| **Glucose 高** | 不轉錄 | 低量 |
| **Glucose 低**（cAMP 高、CRP 接上） | **不轉錄** | **大量** |

- 真正的 inducer 是 **allolactose**；IPTG 不會被分解。lacI 或 operator 壞掉 → **constitutive**。
- **Trp 多 → 3:4 髮夾 → 終止**；Trp 少 → 2:3 → 繼續。停的是**轉錄**。
- **SOS**：RecA 活化 → **LexA 自己切自己**。**Stringent**：缺胺基酸 → RelA → **ppGpp** → rRNA ↓。
- **Enhancer**：和距離、方向都無關；**activator 直接接上去**，coactivator／mediator 是橋。
- **HAT 加乙醯基 → 開；HDAC → 關；CpG 甲基化 → 關**。
- **σ⁷⁰** housekeeping、**σ³²** heat shock。Zinc finger：2 Cys＋2 His 抓 Zn²⁺。

## 期末比較｜DNA 代謝：原核 vs 真核
@ch ch25
@fig replication-fork
|  | 原核（_E. coli_） | 真核 |
| --------------------- | ------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------- |
| 染色體 | **環狀**、一條 | **線狀**、多條，包成 chromatin（nucleosome） |
| **Origin** | **一個 oriC**（11 個 GATC、DUE） | **很多個**（基因體大、複製慢） |
| 起始／裝 helicase | **DnaA** 結合 oriC → **DnaC** 把 **DnaB** 裝上 | **ORC＋CDC6＋CDT1** 耗 ATP 裝兩組 **MCM2–7**（pre-RC）→ CDC45＋GINS → **CMG helicase** |
| Helicase | **DnaB** | **MCM2–7**（CMG） |
| 單股結合蛋白 | **SSB** | **RPA** |
| Primer 由誰做 | **Primase（DnaG）**，RNA primer | **Pol α**（帶 primase 活性） |
| 主要聚合酶 | **Pol III** 同時做 leading＋lagging | **Pol ε → leading**、**Pol δ → lagging** |
| Sliding clamp／loader | **β clamp**（同二聚體）／γ complex | **PCNA**（同三聚體）／**RFC** |
| 去除 RNA primer | **Pol I** 的 **5′→3′ exo**（nick translation） | RNase H＋**FEN1**（課外補充） |
| Okazaki fragment | 約 1000–2000 nt | 約 100–200 nt（和 nucleosome 間距有關；課外補充） |
| **Ligase 能量** | **NAD⁺**（放出 NMN） | **ATP**（放出 PPi）；噬菌體也用 ATP |
| 終止 | **Ter**（fork trap）相遇 → 套在一起的兩個環由 **topoisomerase IV** 分開 | 線狀末端有 **end-replication problem** → **telomerase**（RNA 模板＋TERT 反轉錄酶）延長 3′ 端（**telomerase 只有真核**） |
| Chromatin | 無 | nucleosome 先解離；新 DNA 成 immature nucleosome，fork 後 5–40 kb 接上 **H1** 成熟 |
| 其他聚合酶 | Pol II（修復） | **Pol γ → 粒線體**；Pol β → 修補 |
| Mismatch repair | **MutS、MutL、MutH**，靠 GATC 甲基化分新舊股 | 同源蛋白 **MSH、MLH** |
| Nucleotide-excision | UvrABC 切 **12–13 nt** | 切 **27–29 nt** |
| Direct repair | **Photolyase**（FADH⁻、folate）修 pyrimidine dimer | **人類沒有 photolyase** |

**記法**：真核＝多 origin、線狀要 **telomerase**、名字全換（SSB→**RPA**、β clamp→**PCNA**、primase→**Pol α**、Pol III→**Pol ε／δ**）、ligase 用 **ATP**。

## 期末比較｜聚合 vs 逆聚合 vs 校正
@ch ch25
@fig dna-pol-klenow
|  | 聚合反應 | 聚合的**逆反應**（pyrophosphorolysis） | **校正**（3′→5′ exo） |
| --- | --- | --- | --- |
| 誰攻擊誰 | 3′-OH 攻擊 dNTP 的 **α-P** | **PPi** 攻擊磷酸二酯鍵 | **H₂O** 攻擊磷酸二酯鍵 |
| 放出 | **PPi** | **dNTP** | **dNMP** |
| 反應類型 | 聚合 | 焦磷酸解 | **水解** |
| 活性部位 | polymerase | polymerase | **exo domain**（另一個位置） |

**記法**：聚合放 **PPi**；校正是**水解**放 **dNMP**；逆聚合加回 PPi 得 **dNTP**。校正 ≠ 逆聚合（ch25-40）。

## 期末比較｜複製叉上誰動到 DNA 的哪個鍵
@ch ch25
@fig replication-fork
| 酵素 | 作用的鍵 | 會切斷 DNA 嗎？ | 備註 |
| --- | --- | --- | --- |
| **Helicase（DnaB）** | 鹼基間的**氫鍵** | **不切** | 耗 ATP 解開雙股 |
| **SSB** | — | 不切 | 只結合、保護已打開的單股 |
| **Topoisomerase I** | 磷酸二酯鍵 | **暫時切一股**再原樣接回 | **不需 ATP** |
| **Topoisomerase II（gyrase、topo IV）** | 磷酸二酯鍵 | **暫時切兩股**再原樣接回 | **需 ATP**；gyrase 引入負超螺旋；topo IV 分開終止時套在一起的兩個環 |
| **Primase（DnaG）** | 形成 RNA 的磷酸二酯鍵 | 不切 | 合成 RNA primer（不是轉錄用的 RNA polymerase） |
| **Pol I 5′→3′ exo** | **水解**磷酸二酯鍵 | **切**（exonuclease） | 去除 RNA primer（nick translation） |
| **DNA ligase** | **形成**磷酸二酯鍵 | 不切，**接** | _E. coli_ 用 NAD⁺ |

**記法**：helicase 拆**氫鍵**不切；topoisomerase **暫時切、原樣接回**（tyrosine 共價中間物，不算 nuclease）；真正水解切 DNA 的是 Pol I 的 exo；ligase 負責**接**。

## 期末比較｜AT-rich vs GC-rich
@ch ch25
| AT-rich（A＝T 兩個氫鍵，好打開） | GC-rich（G≡C 三個氫鍵，結合緊） |
| --- | --- |
| 複製原點 **DUE**（13 bp × 3） | ρ-independent terminator 的 **hairpin 莖部** |
| Promoter 的 **−10（Pribnow box）**、真核 **TATA box** | 熔點 **Tm 高**（GC 越多越耐熱） |

**記法**：要被**打開**的都是 AT-rich，要**緊密結合**的都是 GC-rich（老師：用理解的，不要背）。

## 期末比較｜Leading vs Lagging strand
@ch ch25
@fig replication-fork
| | Leading strand（領導股） | Lagging strand（落後股） |
|---|---|---|
| 和 fork 方向 | **相同** | **相反** |
| 合成 | **連續** | 不連續，一段段 **Okazaki fragment（DNA）** |
| Primer | 起始時一個 | **每一段都要一個** |
| 聚合酶（*E. coli*） | Pol III | Pol III |
| 聚合酶（真核） | **Pol ε** | **Pol δ** |
| Ligase | 幾乎不用 | **每段都要接** |
| 速度 | **一樣**（trombone model） | 一樣 |

## 期末比較｜Pol I、II、III 與兩種 exonuclease
@ch ch25
@fig dna-pol-klenow
|  | Pol I | Pol II | Pol III |
| --- | --- | --- | --- |
| 基因 | *polA* | *polB* | *polC* |
| 每細胞分子數 | **約 400**（要去除很多 primer） | 約 100 | **約 10**（只有一個 oriC，理論上兩個 fork 就夠） |
| 速度（nt/s） | 16–20 | 2–5 | **250–1,000** |
| Processivity | 3–200 | 10,000 | **500,000** |
| **3'→5' exonuclease（校正）** | ＋ | ＋ | ＋（ε subunit／DnaQ） |
| **5'→3' exonuclease（去 primer）** | **＋（只有 Pol I）** | − | − |
| 主要功能 | **去除 RNA primer**、修補 | 修補 | **複製（leading＋lagging）** |

| | 3′→5′ exonuclease | 5′→3′ exonuclease |
|---|---|---|
| 用途 | **校正**（proofreading） | **去除 RNA primer** |
| 誰有 | Pol I、II、III **都有** | **只有 Pol I** |
| Klenow fragment | **保留** | **沒有** → 不能 nick translation |

## 期末比較｜模板股 vs 編碼股
@ch ch26
| 用來當模板的那股 | 沒有當模板的那股 |
| --- | --- |
| **template strand**（模板股） | **non-template strand** |
| **antisense strand**（反義股，不要翻成「沒有意義」） | **sense strand**（有義股） |
| **non-coding strand** | **coding strand**（編碼股） |

- mRNA 和**編碼股**序列一樣（T 換 U），和**模板股**互補。

## 期末比較｜真核三種 RNA 聚合酶與 promoter
@ch ch26
@fig pol2-ctd
|  | Pol I | Pol II | Pol III |
| --- | --- | --- | --- |
| 轉錄什麼 | **rRNA**（28S、18S、5.8S） | **mRNA**、多數 snRNA | **tRNA、5S rRNA**、U6 |
| Promoter 位置 | 上游，GC-rich（core＋UCE） | 上游，**TATA box（約 −30）**、Inr | **在基因內部**（box A、box B／C） |
| 轉錄因子 | SL1、UBF | **TFII**（TBP／TFIID、B、E、F、H） | **TFIIIA、B、C**（5S：A → C → B） |
| α-amanitin | 不受抑制 | **非常敏感** | 高濃度才抑制 |

**記法**：r、s、t → 把 s 換 m → **rRNA、mRNA、tRNA = Pol I、II、III**；Pol III 的 promoter 在**基因內部**；真核聚合酶**都不認原核 promoter**（要靠轉錄因子，不用 σ）。

## 期末比較｜RNA 聚合酶：core enzyme vs holoenzyme
@ch ch26
@fig prok-transcription
|  | Core enzyme（α₂ββ′ω） | Holoenzyme（core＋σ） |
| --- | --- | --- |
| 催化合成 RNA | **有** | 有 |
| 認 promoter | **不行** | **可以**（σ 認 −10、−35） |
| 負責階段 | **elongation**（σ 離開、NusA 取代） | **initiation** |
| 需要 primer？ | 不需要（RNA 聚合酶都不用） | 不需要 |
| 受質 | **NTP**（ATP、GTP、CTP、UTP） | NTP |
| Rifampicin | 結合 **β subunit** → 抑制（原核） | 同左 |

**記法**：core **有催化活性**（延長靠它）、**不認 promoter**；σ 只負責認 promoter；RNA 聚合酶**不需要 primer**；rifampicin 卡 **β subunit**。

## 期末比較｜轉錄起始：原核 vs 真核
@ch ch26
@fig pol2-ctd
|  | _E. coli_ | 真核（Pol II） |
| --- | --- | --- |
| RNA Pol | **一種**（α₂ββ′ωσ） | **三種**（I：rRNA、II：mRNA、III：tRNA、5S） |
| 辨識 promoter | **σ factor**（σ70 housekeeping、σ32 heat shock） | **TBP**（TFIID）→ 召集 TFIIA、B、E、F、H |
| Promoter | **−10（Pribnow box）、−35** | **TATA box（約 −30）**、Inr |
| 打開雙股 | RNA 聚合酶自己打開（bending） | **TFIIH 的 helicase** |
| 起始 → 延長的開關 | **σ 離開**，NusA 取代 | **CTD 磷酸化**（TFIIH 的 CTD kinase） |
| 正向調控 | **CAP**（cAMP–CRP，activator） | activator、enhancer |
| 負向調控 | **lac I**（repressor 結合 operator） | repressor、silencer |
| 終止 | ρ-independent（GC-rich hairpin＋U）、**ρ-dependent**（ATP helicase） | 和 3′ 端 endonuclease 切斷、poly(A) 偶聯 |
| 轉錄與轉譯 | **同時**（細胞質） | 分開（核內轉錄 → 加工 → 送出） |

**記法**：**σ ≈ TBP**（辨識 promoter）；σ 離開 ≈ **CTD 磷酸化**（起始 → 延長）；CAP＝activator、lac I＝repressor、ρ＝終止。

## 期末比較｜轉錄終止：ρ-independent vs ρ-dependent
@ch ch26
@fig prok-transcription
|  | **ρ-independent** | **ρ-dependent** |
| --- | --- | --- |
| 機制 | RNA 自己形成 **hairpin loop（stem-loop）**，造成立體障礙，聚合酶結合不穩而脫離 | **ρ protein** 結合在 RNA 上往 3' 端移動，把 RNA-DNA 雜交解開，RNA 掉下來 |
| 序列特徵 | hairpin 是 **GC-rich**（要夠緊密才不會被破壞），後面接 **U-rich tract**；U 來自 **模板股上的 A-rich terminator sequence** | **rut（rho utilization）element = CA-rich**，在 **RNA** 上（不是 DNA） |
| ρ protein | 不需要 | **ATP-dependent RNA-DNA helicase** |

## 期末比較｜5′ cap vs 3′ poly(A)
@ch ch26
@fig mrna-ends
|  | 5′ cap | 3′ poly(A) |
| --- | --- | --- |
| 結構 | **m⁷G**，以 **5′–5′ 三磷酸**連到第一個核苷酸 | 約 80–250 個 A |
| 怎麼做 | triphosphatase → **guanylyltransferase**（GTP）→ methyltransferase（**SAM**） | **AAUAAA** 下游 11–30 nt **endonuclease 切斷** → **poly(A) polymerase**（**ATP**） |
| 需要模板？ | 不需要 | **不需要**（不是 poly(T) 轉錄來的） |
| 保護對抗 | **5′→3′** exonuclease | **3′→5′** exonuclease（主要降解方向） |
| 其他功能 | 參與**轉譯 initiation** | 穩定 mRNA |
| 例外 | histone mRNA 沒有 cap（老師說法） | **histone mRNA 沒有 poly(A)**（國考） |

**記法**：cap 防 **5′→3′**、poly(A) 防 **3′→5′**；兩者都**不需模板**；3′ 端是 **endonuclease 先切**再加尾。

## 期末比較｜mRNA vs tRNA vs rRNA 加工
@ch ch26
|  | mRNA | tRNA | rRNA |
| --- | --- | --- | --- |
| 真核 RNA Pol | **Pol II** | **Pol III** | **Pol I**（28S、18S、5.8S）；**5S 是 Pol III** |
| 5′ 端 | **cap**（m⁷G） | **RNase P**（ribozyme）切掉 5′ leader | 長前驅物切開 |
| 3′ 端 | **endonuclease 切斷 → poly(A)** | 切掉後接上 **CCA**（胺基酸接在 A） | 長前驅物切開 |
| 中間 | **splicing**（spliceosome） | 少數有 intron；**鹼基修飾**（inosine、pseudouridine 等） | 一段段切開、修飾（snoRNA 引導） |
| cap／poly(A) | 有（histone 例外沒有 poly(A)） | **沒有** | **沒有** |

**記法**：cap、poly(A)、splicing 是 **mRNA** 的；**RNase P、CCA、鹼基修飾**是 **tRNA** 的。

## 期末比較｜snRNA vs snoRNA
@ch ch26
@fig splicing-types
| | **snRNA**（spliceosome） | **snoRNA** |
| --- | --- | --- |
| 例子 | **U1、U2、U4、U5、U6** | **U3**（等） |
| 位置 | 細胞核（nucleoplasm） | **核仁**（nucleolus） |
| 功能 | **pre-mRNA 剪接** | **rRNA 加工**與修飾 |

**記法**：spliceosome **沒有 U3**（U3 在核仁做 rRNA）；U6 由 **Pol III** 合成。

## 期末比較｜rRNA 合成：原核 vs 真核
@ch ch26
@fig ecoli-rrn-operon
|  | _E. coli_ | 真核 |
| --- | --- | --- |
| RNA Pol | **一種** RNA polymerase | 28S、18S、5.8S 由 **Pol I**；**5S 由 Pol III** 另外轉錄 |
| 前驅物 | **30S pre-rRNA**：**16S、spacer tRNA、23S、5S**（部分 3′ 端還有 tRNA） | **45S pre-rRNA**：18S、5.8S、28S（**不含 5S、不含 tRNA**） |
| 基因份數 | **7 個 rrn operon** | 數百份，串連重複 |
| 第一刀 | **RNase III** | 多種 nuclease＋**snoRNA（如 U3）**引導 |
| 修飾 | rRNA、tRNA **都會甲基化**、pseudouridine | 同樣有甲基化、pseudouridine（snoRNA 引導） |
| 核糖體 | **70S**（30S＋50S） | **80S**（40S＋60S） |

**記法**：_E. coli_ 是 **16S–tRNA–23S–5S 一條轉錄本**（7 份），RNase III 先切；真核 **5S 另外由 Pol III** 轉錄、45S 不含 tRNA。

## 期末比較｜反轉錄酶 vs ribozyme
@ch ch26
@fig telomerase
| 類別 | 例子 | 重點 |
| --- | --- | --- |
| **反轉錄酶**（RNA 模板 → DNA） | **Retrovirus RT**（HIV） | 一條 polypeptide、三種活性（RNA-dependent DNA pol、**RNase H**、DNA-dependent DNA pol）；**tRNA 當 primer** |
| | **Telomerase（TERT）** | 自帶 RNA 模板，延長染色體 3′ 端 |
| | Retrotransposon | 和 retrovirus 類似 |
| **Ribozyme**（RNA 當催化劑） | **Group I／II self-splicing intron** | Cech 1982（四膜蟲），1989 諾貝爾 |
| | **RNase P** | 切掉 pre-tRNA 的 5′ leader |
| | **Hammerhead ribozyme** | RNA **自我切割**（類病毒、植物病毒 RNA），產生 2′,3′-環磷酸 |
| | **23S／28S rRNA** | **peptidyl transferase**（Ch27） |
| 都不是 | **RNA polymerase I／II／III** | **DNA → RNA**（轉錄），是蛋白質酵素 |

**記法**：端粒酶的 RNA 是**模板**、催化的是蛋白質 TERT → 反轉錄酶；ribozyme 是 **RNA 自己催化**（self-splicing、RNase P、hammerhead、peptidyl transferase）。

## 期末比較｜Hairpin 怎麼找
@ch ch26
@fig hairpin-find
**三步**：① 找**反向互補**的兩段（inverted repeat，不是回文）② 中間至少留 **3–4 nt loop** ③ stem 越長、**GC 越多**越穩定。

例：5′-**ACAGACAGA** CAG **UCUGUCUGU** C-3′ → 9 bp stem＋CAG loop。陷阱：互補段**緊貼沒有 loop** 彎不過來；序列混 **T** 不是 RNA。

## 期末比較｜三種 splicing
@ch ch26
@fig splicing-types
| 種類 | 催化 | 攻擊者 | 產物 |
| --- | --- | --- | --- |
| **Group I** | **self-splicing（ribozyme）** | 外來游離 **guanosine 的 3'-OH** | **線狀**（linear） intron（不形成 lariat） |
| **Group II** | **self-splicing（ribozyme）** | intron 內部 **adenosine 的 2'-OH** | **lariat（套索）** |
| **Spliceosome** | snRNA＋蛋白質 | 同 group II 的 lariat 機制 | **lariat** |

## 期末比較｜Ubiquitin 接力：E1、E2、E3、proteasome
@ch ch27
| 步驟 | 酵素 | 做什麼 | 人類約幾種 |
| --- | --- | --- | --- |
| 1 | **E1** activating | 用 **ATP** 活化 ubiquitin，接到自己的 Cys（thioester） | **2** |
| 2 | **E2** conjugating | 從 E1 接手 ubiquitin | 約 **40** |
| 3 | **E3** ligase | 同時抓 E2～Ub 和**受質**，把 Ub 接到受質的 **Lys** → 重複形成 **polyubiquitin（K48）** | **> 600** |
| 4 | **26S proteasome** | 認 polyubiquitin、**耗 ATP** 切成小胜肽；ubiquitin 回收 | — |

**記法**：數量 **2 → 40 → 600**，決定「切誰」的是最多種的 **E3**；E1 和 proteasome 都**耗 ATP**；ubiquitin 76 aa。

## 期末比較｜分泌蛋白：signal vs leader sequence
@ch ch27
|  | **真核** | **原核** |
| --- | --- | --- |
| 名稱 | signal sequence | leader sequence |
| 序列 | N 端 Arg、Lys＋疏水段 | 同（鹼性＋疏水） |
| 誰辨識 | **SRP** → SRP receptor（ER） | **SecB**（chaperone）→ SecA／SecY |
| 切掉 | signal peptidase | leader peptidase |
| 能量 | **GTP** | **ATP** |

## 期末比較｜Pyrimidine 調控：人 vs 細菌
@ch ch22n
@fig pyrimidine-regulation
|  | **人** | **細菌（E. coli）** |
| --- | --- | --- |
| 調控點 | **CPS II**（細胞質） | **ATCase** |
| 抑制 | **UTP** | **CTP** |
| 活化 | PRPP、ATP | ATP（解除） |
| 排列 | CAD 三功能蛋白 | 各自獨立 |

## 期末比較｜Negative vs Positive regulation
@ch ch28
@fig lac-operon-states
|  | 訊號分子讓它**離開** DNA | 訊號分子讓它**接上** DNA |
| --- | --- | --- |
| **Negative**（repressor） | 基因**打開**（例：lactose 與 lac repressor） | 基因**關掉**（例：Trp 與 trp repressor） |
| **Positive**（activator） | 基因**關掉** | 基因**打開**（例：cAMP 與 CRP） |

## 期末比較｜Trp operon：Repression vs Attenuation
@ch ch28
@fig trp-attenuation
|  | **Repression**（抑制） | **Attenuation**（衰減作用） |
| --- | --- | --- |
| 誰在作用 | **Trp repressor**（trpR 的產物） | leader（trpL）mRNA 的**二級結構** |
| 感應什麼 | Trp 本身：Trp 是 **corepressor**，接上去 repressor 才能抓 operator | **Trp-tRNA** 夠不夠 |
| 影響哪一步 | 轉錄**起始** | 轉錄已經開始，**提早終止** |
| 比喻 | 總開關 | 微調 |

|  | **Trp 多** | **Trp 少** |
| --- | --- | --- |
| Trp-tRNA | 夠 | 不夠 |
| 核糖體 | 很快通過第 1 段，停在 stop codon、**蓋住第 2 段** | **卡在第 1 段的 Trp codon** |
| 配對 | **3:4** | **2:3** |
| 結果 | **轉錄提早終止**，只剩短的 leader mRNA | 轉錄繼續，做出完整 trp mRNA |

## 期末比較｜Histone 乙醯化 vs DNA 甲基化
@ch ch28
|  | **Histone acetylation** | **DNA methylation** |
| --- | --- | --- |
| 加在哪裡 | histone 尾端的 **Lys** | **CpG island** 的 **cytosine**（→ 5-methylcytosine） |
| 酵素 | **HAT** 加上；**HDAC** 移除 | **DNA methyltransferase** |
| 染色質 | 加上 → **open chromatin** | 甲基化 → 更緊密，並招來 HDAC 與 methyl-binding protein |
| 基因表現 | **↑ 活化**；HDAC 去掉乙醯基 → ↓ | **↓ gene silencing**（基因靜默） |

## 期末比較｜HAT vs HDAC
@ch ch28
@fig hat-hdac
|  | **HAT** | **HDAC** |
| --- | --- | --- |
| 做什麼 | 加乙醯基到 histone Lys | 移除乙醯基 |
| Lys 電荷 | 正電中和 → 鬆開 DNA | 恢復正電 → 緊抓 DNA |
| 染色質 | euchromatin（open） | heterochromatin（closed） |
| 轉錄 | **活化** | **抑制**；主要功能＝調控轉錄 |
| 分類 | | I、II、IV：Zn²⁺；III sirtuin：**NAD⁺** |

## 期末比較｜Catabolite repression 兩條路
@ch ch28
@fig catabolite-repression
| 機制 | 怎麼發生 | 結果 |
| --- | --- | --- |
| CRP–cAMP 消失 | 葡萄糖高 → EIIAᴳˡᶜ 去磷酸化 → cAMP ↓ → CRP 接不上 | 正調控沒有，轉錄弱 |
| Inducer exclusion | 去磷酸化 EIIAᴳˡᶜ 抑制 LacY | 乳糖進不來，repressor 放不掉 |

## 期末比較｜miRNA vs siRNA
@ch ch28
@fig mirna-sirna
|  | **miRNA**（含 stRNA） | **siRNA** |
| --- | --- | --- |
| 來源 | 自己基因轉錄的 **hairpin precursor** | 長的**雙股 RNA**，或人工合成 |
| 和目標 mRNA 配對 | 通常**不完全** | **完全互補** |
| 主要結果 | **抑制轉譯**，也會促進分解 | **切斷 mRNA** |

## β-oxidation 與 ATP 計算
@ch ch17
@fig beta-oxidation
| 步驟 | 酵素 | 產物 |
|---|---|---|
| ① 去氫 | acyl-CoA dehydrogenase | **FADH₂**、trans-Δ² |
| ② 水合 | enoyl-CoA hydratase | **L**-β-hydroxy |
| ③ 去氫 | β-hydroxyacyl-CoA DH | **NADH** |
| ④ 硫解 | thiolase | acetyl-CoA |

- 偶數 n 碳：循環 **n/2 − 1** 次、acetyl-CoA **n/2** 個；活化扣 **2 ATP**（ATP → AMP）。
- **Palmitate（16:0）= 106 ATP**；stearate（18:0）= 120 ATP。
- 每輪（不含 acetyl-CoA）= 4 ATP；1 acetyl-CoA 進 TCA = 10 ATP。

## Carnitine shuttle 與脂肪酸運輸
@ch ch17
@fig carnitine-shuttle
- 活化在粒線體**外膜**（acyl-CoA synthetase，PPi 水解）。
- **CPT I（外膜）＝ 限速、被 malonyl-CoA 抑制** → translocase → CPT II（內膜基質側）。
- 能穿內膜：acyl-carnitine、citrate、malate、pyruvate；**不能**：acyl-CoA、acetyl-CoA、malonyl-CoA。
- 脂肪動員：glucagon／epinephrine → PKA → **HSL、perilipin 磷酸化**；FA 由 **albumin** 運送。

## 奇數碳與酮體
@ch ch17
@fig ketogenesis
- 奇數碳 → **propionyl-CoA** →（carboxylase，**biotin**）→ methylmalonyl-CoA →（mutase，**B₁₂**）→ **succinyl-CoA**。
- 酮體：**肝粒線體**合成（HMG-CoA synthase → lyase）→ acetoacetate、**β-hydroxybutyrate（血中最多）**、acetone（呼氣）。
- **肝臟不能用酮體**（缺 thiophorase）；腦飢餓時改用。
- HMG-CoA **synthase／lyase 在粒線體（生酮）**；**reductase 在細胞質／ER（膽固醇）**。

## 脂肪酸合成 vs 分解
@ch ch21
@fig fa-synthesis
| | β-oxidation | 合成 |
|---|---|---|
| 位置 | 粒線體 | **細胞質**（cytosol） |
| 載體 | CoA | **ACP** |
| 電子 | FAD、NAD⁺ | **NADPH** |
| 中間物 | **L** | **D** |
| 兩碳單位 | 放出 acetyl-CoA | 加入 **malonyl-CoA** |
| 運輸 | carnitine shuttle | **citrate shuttle** |

- **ACC 限速**（biotin）：citrate、insulin（去磷酸化）活化；glucagon、AMPK、palmitoyl-CoA 抑制。
- Citrate shuttle 酵素順序：citrate synthase → **citrate lyase** → **malate DH**（→ malic enzyme 產 NADPH）。
- 1 palmitate = 8 acetyl-CoA + 7 ATP + **14 NADPH**。必需脂肪酸：linoleate、α-linolenate。

## Eicosanoids、磷脂、鞘脂
@ch ch21
@fig eicosanoids
- 膜磷脂 →（**PLA₂**）→ arachidonate → **COX**（PG、TX；**NSAIDs／aspirin 抑制**）或 **lipoxygenase**（leukotrienes → 氣喘）。
- 磷脂起點 **PA**：CDP-DAG 策略（PI、PG、cardiolipin；細菌 PS → PE）；CDP-choline 策略（PC，cytidylyltransferase 限速）。
- **PE → PC：3 個 SAM**；PI 只在真核。
- **Tay-Sachs** = hexosaminidase A → GM2；**Niemann-Pick** = sphingomyelinase；Gaucher = β-glucosidase。

## 膽固醇合成與 statins
@ch ch21
@fig cholesterol-synthesis
- Acetyl-CoA（2C）→ HMG-CoA（6C）→ **mevalonate（6C）** → **IPP（5C）** → geranyl（10C）→ farnesyl（15C）→ **squalene（30C）** → lanosterol → **cholesterol（27C）**。
- **HMG-CoA reductase** 調控：① 荷爾蒙（insulin＋、glucagon／AMPK－）② sterol 誘導泛素化降解 ③ **SREBP** 轉錄 ④ **statins 競爭性抑制 → LDLR ↑**。
- 衍生物：膽鹽、vitamin D、類固醇荷爾蒙（**prostacyclin 不是**）。

## 四大類受體與第二傳訊者
@ch ch12
@fig second-messengers
| 類型 | 例子 |
|---|---|
| GPCR | β-adrenergic、glucagon、rhodopsin、嗅覺 |
| 受體酵素 | **insulin receptor（RTK）**、ANF（受體 GC） |
| 門控通道 | **nicotinic ACh**、電壓門控 Na⁺ |
| 核受體 | steroid、thyroid（結合 HRE、zinc finger） |

- **G<sub>s</sub> → AC → cAMP → PKA（R₂C₂ + 4 cAMP）**；關閉：GTPase、PDE、βARK + β-arrestin。
- **G<sub>q</sub> → PLC → PIP₂ → IP₃（ER Ca²⁺ 通道）＋ DAG（＋Ca²⁺ → PKC）**。
- NO → 可溶性 GC（heme）→ cGMP → PKG；**sildenafil 抑制 PDE5**。視覺：光 → **cGMP ↓**。
- Insulin：IRS-1 → **Grb2 → Sos → Ras → Raf → MEK → ERK**；**PI3K → PIP₃ → Akt → GSK3 失活**、GLUT4 移位。

## 各器官燃料
@ch ch23
@fig organ-fuel, rbc-glycolysis, cori-cycle, glucose-alanine
| 器官 | 重點 |
|---|---|
| 腦 | 葡萄糖（120 g／天、20% O₂）；飢餓用**酮體**（ketone bodies）；脂肪酸過不了 BBB |
| 骨骼肌 | 休息用 FA；3/4 肝醣；**無 G6Pase**；phosphocreatine |
| 心肌 | 脂肪酸、高度有氧 |
| 肝 | 輸出葡萄糖、酮體、VLDL；glucokinase + GLUT2 |
| 紅血球 | **無粒線體** → 只糖解 → lactate |

- **LDH 的意義是還 NAD⁺ 給 GAPDH**（糖解唯一的氧化還原步驟）；抑制 LDH → 先卡 **GAPDH**，不是 PFK-1。缺氧時 malate–aspartate／glycerol-3-P shuttle 也沒用（ETC 停了）。
- **Cori cycle**：肌肉 2 ATP、肝 6 ATP；glucose-alanine cycle 同時運 C 和 N。
- Creatine：Arg + Gly（腎）→ SAM 甲基化（肝）；creatinine 是**非酵素**脫水環化。

## Insulin、glucagon 與磷酸化規則
@ch ch23
@fig insulin-secretion
- 分泌：血糖 → GLUT2 → ATP/ADP ↑ → **K-ATP 關（sulfonylurea）** → 去極化 → **Ca²⁺ 流入** → 胞吐；incretin（GLP-1、GIP）。
- GLUT：1 紅血球／BBB、**2 肝與 β 細胞**、3 神經元、**4 肌肉脂肪（insulin）**、5 果糖。
- Glucagon／epinephrine → cAMP → PKA：肝醣分解 ↑、糖質新生 ↑、糖解 ↓、脂解 ↑。
- **磷酸化 → 分解**（phosphorylation → catabolism）：glycogen synthase 磷酸化失活；phosphorylase 磷酸化活化。
- **AMPK**：抑制 ACC、HMG-CoA reductase；**mTORC1**：營養充足才活化（rapamycin 抑制）。

## Leptin 與飢餓、糖尿病
@ch ch23
@fig slide-ch23-leptin
- **Leptin**：脂肪細胞、**OB gene**、16 kD → 下視丘 **JAK-STAT → POMC ↑、NPY ↓** → 吃少；NE → β3 → **UCP1** 產熱；多數肥胖是 **leptin resistance**。
- Adiponectin ↑ insulin 敏感度；**ghrelin（胃）促進食慾**（Prader-Willi 高）；PYY₃₋₃₆ 抑制食慾。
- 長期飢餓：肝醣 → TG → 蛋白質；**酮體上升最多**；腦用酮體。
- **T1DM**：β 細胞自體免疫破壞、年輕、瘦、**酮酸中毒**；**T2DM**：insulin resistance、肥胖、中年。

## 胺基酸氮的去路
@ch ch18
@fig urea-cycle
- 轉胺（**PLP**）→ glutamate →（**glutamate DH**）→ NH₄⁺；肝外用 **glutamine**、肌肉用 **alanine** 運氮。
- 尿素循環：**CPS I（粒線體，NAG 必需）** → citrulline → ＋**aspartate** → argininosuccinate → arginine + **fumarate** → urea + ornithine。
- 尿素的 2 個 N：NH₄⁺ + **aspartate**；4 個高能鍵；與 TCA 的連結是 **fumarate、aspartate**。
- 純生酮：**Leu、Lys**；IMTV → propionyl-CoA → succinyl-CoA。

## 輔酶與先天疾病
@ch ch18
@fig phe-tyr-diseases
| 輔酶 | 用在 |
|---|---|
| **PLP** | 轉胺、脫羧、ALA synthase、轉硫 |
| **BH₄** | Phe／Tyr／Trp hydroxylase、NO synthase |
| **SAM** | 甲基化（NE → Epi、PE → PC、creatine） |
| **THF** | 一碳；methylene-THF → dTMP |
| **B₁₂** | methionine synthase、methylmalonyl-CoA mutase |

- **PKU**（PAH 或 BH₄ 再生）、**albinism**（tyrosinase）、**alkaptonuria**（homogentisate dioxygenase）、**MSUD**（BCKA DH）、**homocystinuria**（cystathionine β-synthase）。
- Heme：Gly + succinyl-CoA（ALA synthase）；分解產生 **CO**、bilirubin 由 **albumin** 運送。

## 胺基酸生合成與 heme
@ch ch22
@fig heme-synthesis-map
@fig slide-ch18-heme-degradation
- 必需 9：**3TLIPHMV**，但 **Tyr 是條件式必需**（Phe 轉來）；兒童要補 **Arg**；必需 + 生酮 = **Leu**。
- 前驅物：**α-KG → Glu、Gln、Pro、Arg**；**3-PG → Ser → Gly、Cys**；OAA → Asp、Asn；pyruvate → Ala。
- Cys：硫來自 **Met**、骨架來自 **Ser**（cystathionine β-synthase，PLP）；**creatine = Gly + Arg + SAM**；**taurine → 膽鹽**。
- Heme：**Gly + succinyl-CoA**（ALA synthase，**PLP**），**粒線體完成**；分解**先脾後肝**：heme oxygenase（**CO**）→ biliverdin → bilirubin（**albumin**）→ 肝 **UDP-glucuronyltransferase**。
- B₁₂ 中間是**鈷**（cobalt）、heme 是**鐵**。

## 核苷酸代謝與藥物
@ch ch22n
@fig dtmp-cycle
- Purine：在 **PRPP** 上蓋環 → **IMP**；原料 Gly、Gln、Asp、formyl-THF、CO₂（**不用 Asn**）。
- Pyrimidine：先做環（**CPS II 細胞質**、ATCase：CTP 抑制、ATP 活化）再接 PRPP。
- **RNR**：一酵素還原四種 NDP；**dATP 抑制**。dTMP：thymidylate synthase + methylene-THF → DHF →（**DHFR**）→ THF。
- 藥物：**5-FU → TS**；**methotrexate／aminopterin（人）、trimethoprim（菌）→ DHFR**；AZT → 反轉錄酶；acyclovir → HSV TK；**allopurinol → xanthine oxidase**。
- **Lesch-Nyhan** = HGPRT 完全缺乏（X-linked）；**SCID** = ADA 缺乏 → dATP ↑ → 抑制 RNR；**ADA 缺乏不造成痛風**。
