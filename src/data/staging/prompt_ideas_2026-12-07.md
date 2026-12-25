# 🎨 Prompt 創意發想 | 2026-12-07

> 趨勢來源：PhotoGPT《AI Photo Trends 2026》、promptprepare 2026 prompt formula。
> 風格輪替說明：本日刻意避開已連續三輪使用的 Cyber-Industrial / Hyper-Minimalism / Bio-Organic，
> 改選三個經 gap check 驗證的全新方向（prompts.json 共 564 張卡片，Max ID 564）。

---

## 趨勢方向 1：Retro-Analog Revival（'80s 工作室人像，2026 年初爆紅）

**提案 1**：
- **核心主體**：1980s 購物中心攝影棚人像 — 成人坐於仿大理石基座，象牙白墊肩西裝、黃銅腕錶、蓬鬆吹整髮型
- **精確風格描述**：1980s mall-studio glamour 攝影，35mm 彩色負片 ISO 200，石板藍斑駁乙烯背景布
- **光影/材質參數**：3200K 鎢絲營 90cm 柔光傘 45° 左側主光；銀反光板半強度補光；背景比臉部暗 1.5 擋呈現大理石紋；85mm f/2 近攝邊角暗角 + 2 擋柔焦光暈濾鏡 + 高光 halation + 陰影輕微洋紅偏移
- **負面 Prompt**：digital sharpness, HDR clarity, LED colour temperature, modern streetwear, smartphones, ring-light catchlights, plastic skin retouching, 4K crispness, text, watermark, extra fingers, distorted hands

**視覺預期**：重現 2026 年初 ChatGPT 爆紅的復古人像風潮 — 懷舊＋討喜是傳播力最強的組合，適合社群分享與個人化 preset 場景。Gap check：'1980s' 僅 7 hits。

---

## 趨勢方向 2：Collectible Figurine Commerce（Nano Banana 公仔熱潮，50 億→500 億張紀錄現象）

**提案 2**：
- **核心主體**：120mm 設計師 vinyl 收藏公仔（啞光太空人）立於煙燻壓克力底座，旁置 3mm 牛皮紙 blind box 含開窗 — 盔沿 0.2mm 銀漆剝痕、組裝分模線清晰可見
- **精確風格描述**：高端設計師玩具產品攝影，catalogue proof shot，盒面單色靛藍印刷於無塗佈紙
- **光影/材質參數**：90mm macro f/5.6、14 張焦點堆疊、相機於公仔視線高度後退 40cm；1×2ft 柔光箱 30° 左主光、5600K LED 背後右側勾邊、鏡頭下白卡補起底座陰影；背景為灰色辦公 bokeh、比主體暗 2 擋
- **負面 Prompt**：photorealistic human, life-size person, cheap toy flash reflections, blown highlights, glossy blobby rendering, melted plastic look, gibberish text on packaging, brand logos, watermark, dust specks, blurry product edges

**視覺預期**：把「公仔化」這個 2025→2026 最大現象執行成電商級產品攝影 — 兼作設計師玩具 hero shot 與「把自己變成公仔」個人化機制的實體結果圖。Gap check：'figurine' 31 / 'blind-box' 22 hits，均非工業級產品卡。

---

## 趨勢方向 3：Y2K Analog Horror（Ghostface 錄影帶風潮，每年萬聖節週期性回歸）

**提案 3**：
- **核心主體**：1990s Hi8 攝影機截幀 — 夜間郊區走廊，遠端門旁立著一動不動的蒼白人影
- **精確風格描述**：Y2K analog horror found-footage，480i 交錯掃描線、macroblock 壓縮塊、色度溢出、VCR OSD 時間戳「23:47 SEP 14 1996」、自動對焦拉風箱柔焦、音量條殘影
- **光影/材質參數**：僅機身變焦燈 3200K 衰減 — 近處門框過曝燒白、走廊末端沒入綠黑噪點；輕微手持晃動、上三分之一磁帶皺摺刮痕、畫面底部 tracking 噪帶
- **負面 Prompt**：4K clarity, cinematic colour grade, teal-orange, anamorphic flare, modern interiors, LED lighting, film-grain aesthetic, dolly-smooth camera, HDR, clean skin tones, watermark, cartoon, gore, jump-scare face

**視覺預期**：填補全站最乾淨的風格缺口（'horror' 0 hits）— Y2K 類比恐怖是短影音主導格式且每年萬聖節週期性爆發，可用於恐怖行銷、專輯封面、季節性活動，全程零血腥。與既有 Case #9 暗黑幻想（概念藝術）完全區隔。

---

## Staging 交付物

| 檔案 | 內容 |
|:--|:--|
| `staging/curation-2026-12-07.json` | 3 張工業級卡片（full_prompt / negative_prompt / suggested_image_description / anatomy / source_trend 含 gap check），asset_status = `pending_generation` |
| `staging/prompt_ideas_2026-12-07.md` | 本報告 |

**下一步**：建議執行 `prompt-gallery-industrial-addition` 進行物理部署（圖片生成 → accumulation 累加寫入 prompts.json → build → deploy → `?v=N` 線上驗證）。
