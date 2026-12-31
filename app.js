/* V16: ella 16 strategy-um NIFTY 50 index paper (1 lot=65 units, SL max 15 pts / Rs 975, P/L points x 65). ST4-ST6 NIFTY 50 weekly ATM CE/PE, underlying NIFTY 50. */
const REAL_STRATEGIES=[
 {
  "id": 1,
  "name": "Ajai Algo",
  "version": "V1",
  "type": "NIFTY 50 Index Confirmation",
  "instruments": "NIFTY 50 index (paper, 1 lot = 65 units)",
  "timeframe": "Daily check 9:45 AM apram",
  "capital": 50000,
  "maxRisk": 1000,
  "targetR": 1.5,
  "maxQty": "1 lot = 65 units, SL max 15 pts (Rs 975), 1 trade/day",
  "testGoalDays": 40,
  "status": "testing",
  "source": "mine",
  "parentId": null,
  "entryRule": "Paper only. NIFTY 50 index level-ku mela hold + direction confirm aana dhaan paper entry. Entry-ku munnadi stop loss (index points), target, 1 lot (65 units), risk ezhudhanum. Level-ku keela irundha NO TRADE. NIFTY 50 index points-la dhaan level/entry paakanum. No-chase: level +0.3% mela entry illa, retest varattum.",
  "exitRule": "Target minimum 1.5R. Stop loss illa target, edhu first varudho adhu exit. Naduvula emotion-la rule maatha koodadhu. Loss apram revenge trade venaam. SL max 15 index points (1 lot 65 units = max Rs 975); P/L = points x 65. SL 15 pts vida perusu-na NO TRADE (1 lot fixed, qty adjust illa).",
  "notes": "29 Dec 2026 Ajai paper capital Rs 50,000 aakinaaru (paper only). Max risk Rs 1,000 (2%), 1 lot 65 units, SL max 15 pts. First 40 trading days rules maatha koodadhu. 29 Dec 2026 Ajai instruction: ella strategy-um NIFTY 50 index paper-ku maathiyachu (1 lot=65 units, SL max 15 pts / Rs 975, P/L points x 65). Paper only, live order illa."
 },
 {
  "id": 2,
  "name": "Ajai Algo",
  "version": "V2",
  "type": "3 Filter Confirmation",
  "instruments": "NIFTY 50 index (paper, 1 lot = 65 units)",
  "timeframe": "15m structure, 5m trigger, 9:45-11:30",
  "capital": 50000,
  "maxRisk": 1000,
  "targetR": 2,
  "maxQty": "1 lot = 65 units, SL max 15 pts (Rs 975), 1 trade/day",
  "testGoalDays": 40,
  "status": "testing",
  "source": "mine",
  "parentId": null,
  "entryRule": "Filter 1 Direction: level-ku mela price + Nifty confirm. Filter 2: 15 min higher high + higher low, level hold; 30 nimishathula level 2 time cross panna sideways chop, no trade. Filter 3: 5 min candle level-ku mela close, adutha candle hold; chase panna koodadhu, retest varattum. Score 6-la 5 illa 6 vandha dhaan paper entry (direction, level hold, 15m structure, 5m trigger, time, 2R). NIFTY 50 index points-la dhaan level/entry paakanum. No-chase: level +0.3% mela entry illa, retest varattum.",
  "exitRule": "Stop loss breakout candle low-ku keela illa level-ku keela chinna buffer. Target 2R. 1R profit vandha SL entry price-ku maathu (breakeven). Exit: target / SL / 3:15 PM. Kill switch: 2 naal continuous SL-na adutha naal observation mattum; week loss Rs 3,000-na andha week stop. SL max 15 index points (1 lot 65 units = max Rs 975); P/L = points x 65. SL 15 pts vida perusu-na NO TRADE (1 lot fixed, qty adjust illa).",
  "notes": "29 Dec 2026 paper capital Rs 50,000 (Ajai instruction, paper only), max risk Rs 1,000 (2%), 1 lot 65 units, SL max 15 pts. Daily level = previous trading day high. Filters, score, 2R same. V1/V2/V3 separate test. 29 Dec 2026 Ajai instruction: ella strategy-um NIFTY 50 index paper-ku maathiyachu (1 lot=65 units, SL max 15 pts / Rs 975, P/L points x 65). Paper only, live order illa."
 },
 {
  "id": 3,
  "name": "Ajai Algo V3 – Daily Opportunity",
  "version": "V3",
  "type": "Breakout + Pullback",
  "instruments": "NIFTY 50 index (paper, 1 lot = 65 units)",
  "timeframe": "15m structure, 5m trigger",
  "capital": 50000,
  "maxRisk": 1000,
  "targetR": 1.5,
  "maxQty": "1 lot = 65 units, SL max 15 pts (Rs 975), 1 trade/day",
  "testGoalDays": 40,
  "status": "testing",
  "source": "mine",
  "parentId": null,
  "entryRule": "Paper only. Daily one trade target, forced trade illa. Moonu check window: 9:45, 11:30, 1:30 IST. Setup A Breakout: price previous day high cross panni 5m candle close above + next candle hold (NIFTY 50 index previous day high mela). Setup B Pullback: day trend up (price previous day close mela, higher high higher low), price support/VWAP kitta pullback vandhu 5m bullish close confirm aana entry. Rendu setup-la edhu first confirm aagudho adhu mattum, oru naal oru trade. Rendum confirm aagala-na NO TRADE, force panna koodadhu. No-chase level +0.3% mela entry illa. NIFTY 50 index points-la dhaan level/entry paakanum. No-chase: level +0.3% mela entry illa, retest varattum.",
  "exitRule": "Stop loss entry candle low keela illa support keela, max risk Rs 1,000. Target 1.5R. 1R profit vandha stop entry-ku move. Exit target / stop / 3:15 PM edhu first. 2 stop-loss day continuous-na next day observation only. Week loss Rs 3,000 vandha week stop. SL max 15 index points (1 lot 65 units = max Rs 975); P/L = points x 65. SL 15 pts vida perusu-na NO TRADE (1 lot fixed, qty adjust illa).",
  "notes": "29 Dec 2026 paper capital Rs 50,000 (Ajai instruction, paper only), max risk Rs 1,000 (2%), 1 lot 65 units, SL max 15 pts. Confirm illana NO TRADE. 40 trading days paper test apram dhaan work aagudha theriyum. 29 Dec 2026 Ajai instruction: ella strategy-um NIFTY 50 index paper-ku maathiyachu (1 lot=65 units, SL max 15 pts / Rs 975, P/L points x 65). Paper only, live order illa."
 },
 {
  "id": 4,
  "name": "MrCandle Day Open + First 5m Candle",
  "version": "MC1",
  "type": "Opening Candle Trend",
  "instruments": "NIFTY 50 index (paper, 1 lot = 65 units)",
  "timeframe": "5m opening candle, 9:45 check",
  "capital": 50000,
  "maxRisk": 1000,
  "targetR": 2,
  "maxQty": "1 lot = 65 units, SL max 15 pts (Rs 975), 1 trade/day",
  "testGoalDays": 40,
  "status": "testing",
  "source": "mine",
  "parentId": null,
  "entryRule": "Paper only. Day open + first 5m candle (9:15-9:20) high/low mark pannu. Price day open mela, first 5m candle bullish close, apram 5m candle opening high mela close + next candle hold aana entry. Opening range romba perusu (SL 15 index points vida perusu) illa price day open keela-na NO TRADE. NIFTY 50 index points-la dhaan level/entry paakanum. No-chase: level +0.3% mela entry illa, retest varattum.",
  "exitRule": "SL opening candle low keela illa entry candle low keela, edhu kitta. Target 2R. 1R vandha SL entry-ku. Exit target/SL/3:15PM. Week loss Rs3,000-na week stop. SL max 15 index points (1 lot 65 units = max Rs 975); P/L = points x 65. SL 15 pts vida perusu-na NO TRADE (1 lot fixed, qty adjust illa).",
  "notes": "Source: Mr Candle Academy video 'How to Identify Stock Market Trends Using Day Open and the First 5-Minute Opening Candle?' youtube DfCb0rs19uU. Description evidence: day open, opening candle high/low, ORB, confirmation. Rules Ajai paper test-ku adapt panniyadhu, channel exact rules transcript-la verify pannala. 29 Dec 2026 Ajai instruction: ella strategy-um NIFTY 50 index paper-ku maathiyachu (1 lot=65 units, SL max 15 pts / Rs 975, P/L points x 65). Paper only, live order illa."
 },
 {
  "id": 5,
  "name": "MrCandle Level Forwarding",
  "version": "MC2",
  "type": "Level Forwarding",
  "instruments": "NIFTY 50 index (paper, 1 lot = 65 units)",
  "timeframe": "15m level, 5m trigger",
  "capital": 50000,
  "maxRisk": 1000,
  "targetR": 2,
  "maxQty": "1 lot = 65 units, SL max 15 pts (Rs 975), 1 trade/day",
  "testGoalDays": 40,
  "status": "testing",
  "source": "mine",
  "parentId": null,
  "entryRule": "Paper only. Previous important level (prev day high / swing high) mark pannu, adha inniki chart-ku forward pannu. Price forwarded level mela 5m close + retest-la level support-aa hold + bullish candle close aana entry. Level keela close aana illa retest fail-na NO TRADE. No-chase level+0.3% mela entry illa. NIFTY 50 index points-la dhaan level/entry paakanum. No-chase: level +0.3% mela entry illa, retest varattum.",
  "exitRule": "SL forwarded level keela chinna buffer. Target 2R illa next forwarded level. 1R vandha SL entry-ku. Exit target/SL/3:15PM. Week loss Rs3,000-na stop. SL max 15 index points (1 lot 65 units = max Rs 975); P/L = points x 65. SL 15 pts vida perusu-na NO TRADE (1 lot fixed, qty adjust illa).",
  "notes": "Source: 'Level Forwarding Strategy' youtube erYc3KCvaaY. Description: important levels, candlestick movements, market structure, previous level to forwarded level. Paper adapt, transcript verify pannala. 29 Dec 2026 Ajai instruction: ella strategy-um NIFTY 50 index paper-ku maathiyachu (1 lot=65 units, SL max 15 pts / Rs 975, P/L points x 65). Paper only, live order illa."
 },
 {
  "id": 6,
  "name": "MrCandle Swing Block",
  "version": "MC3",
  "type": "Swing Block Structure",
  "instruments": "NIFTY 50 index (paper, 1 lot = 65 units)",
  "timeframe": "15m swing, 5m trigger",
  "capital": 50000,
  "maxRisk": 1000,
  "targetR": 2,
  "maxQty": "1 lot = 65 units, SL max 15 pts (Rs 975), 1 trade/day",
  "testGoalDays": 40,
  "status": "testing",
  "source": "mine",
  "parentId": null,
  "entryRule": "Paper only, over-trading venaam: oru naal oru quality setup mattum. 15m swing high/low mark pannu. Price swing high mela 5m close, pullback swing block zone-la hold, bullish confirmation candle close aana entry. Swing structure sideways/unclear-na NO TRADE. NIFTY 50 index points-la dhaan level/entry paakanum. No-chase: level +0.3% mela entry illa, retest varattum.",
  "exitRule": "SL swing low / block zone keela. Target 2R. 1R vandha SL entry-ku. Exit target/SL/3:15PM. 2 SL continuous-na next day observation. Week loss Rs3,000-na stop. SL max 15 index points (1 lot 65 units = max Rs 975); P/L = points x 65. SL 15 pts vida perusu-na NO TRADE (1 lot fixed, qty adjust illa).",
  "notes": "Source: 'STOP Over-Trading | SWING BLOCK Technique' youtube VCVU-inPVbE + short 'First 5 minutes 3 Swing Blocks'. Description: swing high/low, market structure, quality setups, trade less. Paper adapt, transcript verify pannala. 29 Dec 2026 Ajai instruction: ella strategy-um NIFTY 50 index paper-ku maathiyachu (1 lot=65 units, SL max 15 pts / Rs 975, P/L points x 65). Paper only, live order illa."
 },
 {
  "id": 7,
  "name": "MrCandle Clean Breakout (Open Candle)",
  "version": "MC4",
  "type": "Clean vs Rejection Breakout",
  "instruments": "NIFTY 50 index (paper, 1 lot = 65 units)",
  "timeframe": "5m candle close",
  "capital": 50000,
  "maxRisk": 1000,
  "targetR": 2,
  "maxQty": "1 lot = 65 units, SL max 15 pts (Rs 975), 1 trade/day",
  "testGoalDays": 40,
  "status": "testing",
  "source": "mine",
  "parentId": null,
  "entryRule": "Paper only. Open candle / level breakout clean-aa irukkanum: 5m candle body level mela close, upper wick chinna, next candle hold. Wick mattum mela poi close level keela-na rejection breakout = NO TRADE. Clean close + hold illana entry illa. NIFTY 50 index points-la dhaan level/entry paakanum. No-chase: level +0.3% mela entry illa, retest varattum.",
  "exitRule": "SL breakout candle low keela. Target 2R. 1R vandha SL entry-ku. Candle close thirumba level keela-na exit. Exit target/SL/3:15PM. SL max 15 index points (1 lot 65 units = max Rs 975); P/L = points x 65. SL 15 pts vida perusu-na NO TRADE (1 lot fixed, qty adjust illa).",
  "notes": "Source: 'OPEN CANDLE: CLEAN BREAKOUT vs REJECTION BREAKOUT' channel video (title/thumbnail evidence). Paper adapt: clean close only, rejection no-trade. Transcript verify pannala. 29 Dec 2026 Ajai instruction: ella strategy-um NIFTY 50 index paper-ku maathiyachu (1 lot=65 units, SL max 15 pts / Rs 975, P/L points x 65). Paper only, live order illa."
 },
 {
  "id": 8,
  "name": "MrCandle First Swing Structure",
  "version": "MC5",
  "type": "Swing Structure Direction",
  "instruments": "NIFTY 50 index (paper, 1 lot = 65 units)",
  "timeframe": "15m structure, 5m trigger",
  "capital": 50000,
  "maxRisk": 1000,
  "targetR": 2,
  "maxQty": "1 lot = 65 units, SL max 15 pts (Rs 975), 1 trade/day",
  "testGoalDays": 40,
  "status": "testing",
  "source": "mine",
  "parentId": null,
  "entryRule": "Paper only. First swing vachu direction: 15m higher high + higher low = up direction mattum long. Pullback higher low kitta vandhu 5m bullish close confirm aana entry. Lower high/lower low illa structure unclear-na NO TRADE (short illa). NIFTY 50 index points-la dhaan level/entry paakanum. No-chase: level +0.3% mela entry illa, retest varattum.",
  "exitRule": "SL higher low keela. Target 2R illa previous swing high. 1R vandha SL entry-ku. Exit target/SL/3:15PM. Week loss Rs3,000-na stop. SL max 15 index points (1 lot 65 units = max Rs 975); P/L = points x 65. SL 15 pts vida perusu-na NO TRADE (1 lot fixed, qty adjust illa).",
  "notes": "Source: 'First Swing / SwingStructure Explained' channel video title evidence. Paper adapt HH/HL long only. Transcript verify pannala. 29 Dec 2026 Ajai instruction: ella strategy-um NIFTY 50 index paper-ku maathiyachu (1 lot=65 units, SL max 15 pts / Rs 975, P/L points x 65). Paper only, live order illa."
 },
 {
  "id": 9,
  "name": "MrCandle Combo Candle Above Open",
  "version": "MC6",
  "type": "Combo Candle / Candle Reading",
  "instruments": "NIFTY 50 index (paper, 1 lot = 65 units)",
  "timeframe": "15m combo, 5m confirm",
  "capital": 50000,
  "maxRisk": 1000,
  "targetR": 1.5,
  "maxQty": "1 lot = 65 units, SL max 15 pts (Rs 975), 1 trade/day",
  "testGoalDays": 40,
  "status": "testing",
  "source": "mine",
  "parentId": null,
  "entryRule": "Paper only. Candle position ABOVE OPEN: price day open mela, 15m combo (2-3 candle serthu) bullish body, wick rejection keela, momentum up. Apram 5m candle combo high mela close aana entry. Inside/equal/below open-na NO TRADE. NIFTY 50 index points-la dhaan level/entry paakanum. No-chase: level +0.3% mela entry illa, retest varattum.",
  "exitRule": "SL combo candle low keela. Target 1.5R. 1R vandha SL entry-ku. Exit target/SL/3:15PM. Week loss Rs3,000-na stop. SL max 15 index points (1 lot 65 units = max Rs 975); P/L = points x 65. SL 15 pts vida perusu-na NO TRADE (1 lot fixed, qty adjust illa).",
  "notes": "Sources: 'Candlestick Reading Process' youtube TldAIUndY58 description (above/inside/equal/below open, body strength, wick rejection) + 'Combo Candles / Candle Tricks' title. Paper adapt, transcript verify pannala. 29 Dec 2026 Ajai instruction: ella strategy-um NIFTY 50 index paper-ku maathiyachu (1 lot=65 units, SL max 15 pts / Rs 975, P/L points x 65). Paper only, live order illa."
 },
 {
  "id": 10,
  "name": "MrCandle Level Mark + Candle Apply",
  "version": "MC7",
  "type": "Level + Candle Confirmation",
  "instruments": "NIFTY 50 index (paper, 1 lot = 65 units)",
  "timeframe": "15m level, 5m candle",
  "capital": 50000,
  "maxRisk": 1000,
  "targetR": 2,
  "maxQty": "1 lot = 65 units, SL max 15 pts (Rs 975), 1 trade/day",
  "testGoalDays": 40,
  "status": "testing",
  "source": "mine",
  "parentId": null,
  "entryRule": "Paper only. Support/resistance level mark pannu (prev day high/low, swing level). Price support level kitta vandhu bullish rejection candle (long lower wick, close level mela) + next 5m candle high break close aana entry. Level-la candle confirmation illana NO TRADE. NIFTY 50 index points-la dhaan level/entry paakanum. No-chase: level +0.3% mela entry illa, retest varattum.",
  "exitRule": "SL rejection candle low keela. Target 2R illa resistance level. 1R vandha SL entry-ku. Exit target/SL/3:15PM. Week loss Rs3,000-na stop. SL max 15 index points (1 lot 65 units = max Rs 975); P/L = points x 65. SL 15 pts vida perusu-na NO TRADE (1 lot fixed, qty adjust illa).",
  "notes": "Source: 'LEVEL eppadi MARK pannanum? CANDLE eppadi APPLY pannanum? Price Action Tamil' channel title evidence (123K views). Paper adapt level+candle confirmation. Transcript verify pannala. 29 Dec 2026 Ajai instruction: ella strategy-um NIFTY 50 index paper-ku maathiyachu (1 lot=65 units, SL max 15 pts / Rs 975, P/L points x 65). Paper only, live order illa."
 },
 {
  "id": 11,
  "name": "Stonkzz Trend Pullback Candle-Close SL (Adapted)",
  "version": "ST1",
  "type": "Trend Pullback Adapted",
  "instruments": "NIFTY 50 index (paper, 1 lot = 65 units)",
  "timeframe": "15m trend, 5m pullback, 9:45-13:00",
  "capital": 50000,
  "maxRisk": 1000,
  "targetR": 2,
  "maxQty": "1 lot = 65 units, SL max 15 pts (Rs 975), 1 trade/day",
  "testGoalDays": 40,
  "status": "testing",
  "source": "mine",
  "parentId": null,
  "entryRule": "Paper only, adapted (options system illa). 15m trend up: higher high + higher low, price prev day close mela. Pullback support/VWAP kitta vandhu 5m bullish candle close confirm aana entry, 13:00-ku apram pudhu entry illa (afternoon losses filter). Sideways (level 30 min-la 2 time cross) illa trend unclear-na NO TRADE. NIFTY 50 index points-la dhaan level/entry paakanum. No-chase: level +0.3% mela entry illa, retest varattum.",
  "exitRule": "SL candle-close basis: 5m candle SL level keela CLOSE aana dhaan exit (wick touch mattum exit illa), aana max loss Rs1,000 cross aana immediate exit. Target 2R, 1R vandha SL entry-ku. Exit target/SL-close/3:15PM. Week loss Rs3,000-na stop. SL max 15 index points (1 lot 65 units = max Rs 975); P/L = points x 65. SL 15 pts vida perusu-na NO TRADE (1 lot fixed, qty adjust illa).",
  "notes": "Source: Stonkzz 'The Brutal Truth About Algo Trading in 2026!' youtube GNU-6_8Mk8A, transcript notes padichadhu. Original index options-buying lakh-capital system Ajai-ku suitable illa, install pannala. Core rules mattum adapt: trend+pullback, sideways avoid, candle-close SL, afternoon entry block. Paper test dhaan, profit claim illa. 29 Dec 2026 Ajai instruction: ella strategy-um NIFTY 50 index paper-ku maathiyachu (1 lot=65 units, SL max 15 pts / Rs 975, P/L points x 65). Paper only, live order illa."
 },
 {
  "id": 12,
  "name": "Stonkzz Momentum Selection Nifty 50 (Adapted)",
  "version": "ST2",
  "type": "Momentum Selection Nifty 50 Adapted",
  "instruments": "NIFTY 50 index (paper, 1 lot = 65 units)",
  "timeframe": "9:45 selection, 5m trigger",
  "capital": 50000,
  "maxRisk": 1000,
  "targetR": 1.5,
  "maxQty": "1 lot = 65 units, SL max 15 pts (Rs 975), 1 trade/day",
  "testGoalDays": 40,
  "status": "testing",
  "source": "mine",
  "parentId": null,
  "entryRule": "Paper only, adapted. 9:45-la NIFTY 50 index momentum paaru: prev close-la irundhu % strong up, day open mela, higher high structure. Momentum strong-na prev day high mela 5m close + hold aana entry. NIFTY 50 weak (prev close keela) illa momentum clear illana NO TRADE. No-chase +0.3% mela entry illa. NIFTY 50 index points-la dhaan level/entry paakanum. No-chase: level +0.3% mela entry illa, retest varattum.",
  "exitRule": "SL entry candle low keela, max risk Rs1,000. Target 1.5R, 1R vandha SL entry-ku. Exit target/SL/3:15PM. Week loss Rs3,000-na stop. SL max 15 index points (1 lot 65 units = max Rs 975); P/L = points x 65. SL 15 pts vida perusu-na NO TRADE (1 lot fixed, qty adjust illa).",
  "notes": "Source: Stonkzz 'Intraday Trading A to Z in Tamil | Stock Selection, Entry & Stop Loss' youtube 25YYLfgI0Kk description evidence (high-momentum stock selection framework). Stock selection momentum framework-a NIFTY 50 index momentum-ku adapt panniyadhu. Transcript verify pannala, paper test dhaan. 29 Dec 2026 Ajai instruction: ella strategy-um NIFTY 50 index paper-ku maathiyachu (1 lot=65 units, SL max 15 pts / Rs 975, P/L points x 65). Paper only, live order illa."
 },
 {
  "id": 13,
  "name": "Stonkzz Trend-Day Regime Filter (Adapted)",
  "version": "ST3",
  "type": "Market Regime Filter Adapted",
  "instruments": "NIFTY 50 index (paper, 1 lot = 65 units)",
  "timeframe": "15m regime, 5m trigger",
  "capital": 50000,
  "maxRisk": 1000,
  "targetR": 2,
  "maxQty": "1 lot = 65 units, SL max 15 pts (Rs 975), 1 trade/day",
  "testGoalDays": 40,
  "status": "testing",
  "source": "mine",
  "parentId": null,
  "entryRule": "Paper only, adapted. Market condition first: trend day confirm aana mattum trade (15m HH/HL, price day open + prev close rendu mela, range expand aagudhu). Sideways/flat/wild chop-na NO TRADE full day. Trend day-la prev day high breakout 5m close + hold entry. NIFTY 50 index points-la dhaan level/entry paakanum. No-chase: level +0.3% mela entry illa, retest varattum.",
  "exitRule": "SL breakout candle low keela, max risk Rs1,000. Target 2R, 1R vandha SL entry-ku. 15m candle thirumba day open keela close-na exit. Exit target/SL/3:15PM. SL max 15 index points (1 lot 65 units = max Rs 975); P/L = points x 65. SL 15 pts vida perusu-na NO TRADE (1 lot fixed, qty adjust illa).",
  "notes": "Sources: Stonkzz algo video GNU-6_8Mk8A market-condition analysis (sideways red, trend vs sideways filter) + 'Algo Investing for Beginners' regime filter description. Options/regime original adapt panniyadhu NIFTY 50 index-ku. Paper test dhaan, guarantee illa. 29 Dec 2026 Ajai instruction: ella strategy-um NIFTY 50 index paper-ku maathiyachu (1 lot=65 units, SL max 15 pts / Rs 975, P/L points x 65). Paper only, live order illa."
 },
 {
  "id": 14,
  "name": "Stonkzz Index Option Buying (Paper Adapted)",
  "version": "ST4",
  "type": "Index Options Buying Paper",
  "instruments": "NIFTY 50 weekly ATM CE/PE paper (underlying NIFTY 50, 1 lot=65)",
  "timeframe": "15m trend, 5m trigger, 9:45-13:00",
  "capital": 50000,
  "maxRisk": 1000,
  "targetR": 2,
  "maxQty": "1 lot max = 65 units, premium SL max 15 pts (Rs 975), 1 trade/day",
  "testGoalDays": 40,
  "status": "testing",
  "source": "mine",
  "parentId": null,
  "entryRule": "PAPER ONLY, live order illa. NIFTY 50 index 15m trend clear (HH/HL up-na ATM CE, LH/LL down-na ATM PE), price prev day high/low break + 5m candle close confirm. Sideways/chop-na NO TRADE. Entry premium publicly verifiable snapshot-la dhaan record pannanum; premium verify mudiyala-na incomplete/NO TRADE, guess panna koodadhu. Groww feed-la NIFTY 50 index price varum (updated Edge Function deploy aana apram), option premium stream illa. Underlying NIFTY 50 index points-la dhaan level paakanum. No-chase: underlying level +0.3% mela entry illa.",
  "exitRule": "Premium SL: max 15 points illa Rs1,000 risk, edhu chinna-dho adhu (1 lot). Target 2R premium points. 1R vandha SL entry premium-ku. Sideways aana / premium decay fast-na quick exit. Exit target/SL/3:15PM, expiry day 2:30PM-kulla exit. Week loss Rs3,000-na stop. Premium SL max 15 points (1 lot 65 units = max Rs 975); P/L = premium points x 65.",
  "notes": "Source: Stonkzz algo video GNU-6_8Mk8A Index Option family (options buying only, 3m/5m variants, sideways repeated SL, few large targets pay many SL). Ajai 29 Dec options paper-um venum-nu sonnaaru. Adapted 1 lot/Rs1,000 risk. Premium snapshot verify illana NO TRADE. Paper only. 29 Dec 2026 Ajai instruction: ella strategy-um NIFTY 50 index paper-ku maathiyachu (1 lot=65 units, SL max 15 pts / Rs 975, P/L points x 65). Paper only, live order illa."
 },
 {
  "id": 15,
  "name": "Stonkzz Ultimatum Intraday Premium (Paper Adapted)",
  "version": "ST5",
  "type": "Intraday Premium Buying Paper",
  "instruments": "NIFTY 50 weekly ATM CE/PE paper (underlying NIFTY 50, 1 lot=65)",
  "timeframe": "Morning entry, same-day exit",
  "capital": 50000,
  "maxRisk": 1000,
  "targetR": 1.5,
  "maxQty": "1 lot max = 65 units, premium SL max 15 pts (Rs 975), 1 trade/day",
  "testGoalDays": 40,
  "status": "testing",
  "source": "mine",
  "parentId": null,
  "entryRule": "PAPER ONLY. Morning 9:45 check: NIFTY 50 index day open mela + prev close mela trend-na ATM CE, day open keela + prev close keela-na ATM PE. First 15m range break 5m close confirm venum. Range ulla suthina sideways = NO TRADE. Premium snapshot verify aana mattum entry record; illana incomplete/NO TRADE, guess illa. Underlying NIFTY 50 index points-la dhaan level paakanum. No-chase: underlying level +0.3% mela entry illa.",
  "exitRule": "Same-day exit only, overnight hold illa. Premium SL max 15 points/Rs1,000 risk. Target 1.5R. Premium 30 min-la progress illana decay exit consider. Exit target/SL/3:15PM, expiry day 2:30PM. Premium SL max 15 points (1 lot 65 units = max Rs 975); P/L = premium points x 65.",
  "notes": "Source: Stonkzz algo video Ultimatum Option family (intraday index premium, morning start evening end). Adapted paper 1 lot. Groww feed option premium stream pannala, snapshot verify dhaan. Paper only, live order illa. 29 Dec 2026 Ajai instruction: ella strategy-um NIFTY 50 index paper-ku maathiyachu (1 lot=65 units, SL max 15 pts / Rs 975, P/L points x 65). Paper only, live order illa."
 },
 {
  "id": 16,
  "name": "Stonkzz Zone Options Fewer Trades (Paper Adapted)",
  "version": "ST6",
  "type": "Zone Breakout Options Paper",
  "instruments": "NIFTY 50 weekly ATM CE/PE paper (underlying NIFTY 50, 1 lot=65)",
  "timeframe": "15m zone, 5m trigger",
  "capital": 50000,
  "maxRisk": 1000,
  "targetR": 2,
  "maxQty": "1 lot max = 65 units, premium SL max 15 pts (Rs 975), 1 trade/day",
  "testGoalDays": 40,
  "status": "testing",
  "source": "mine",
  "parentId": null,
  "entryRule": "PAPER ONLY, fewer quality trades. Clear zone (prev day high/low, swing zone) mark pannu. NIFTY 50 index zone mela clean 5m close + hold-na ATM CE, zone keela clean close-na ATM PE. Zone ulla / rejection wick-na NO TRADE. Oru naal oru trade mattum. Premium snapshot verify illana incomplete/NO TRADE. Underlying NIFTY 50 index points-la dhaan level paakanum. No-chase: underlying level +0.3% mela entry illa.",
  "exitRule": "Premium SL max 15 points/Rs1,000. Target 2R, 1R vandha SL entry-ku. NIFTY 50 index thirumba zone ulla close-na exit. Sideways/decay-na quick exit. Exit target/SL/3:15PM, expiry 2:30PM. Premium SL max 15 points (1 lot 65 units = max Rs 975); P/L = premium points x 65.",
  "notes": "Source: Stonkzz algo video Zone Options family (fewer trades, brokerage concern). Adapted paper. Mr Candle option-selling innum skip dhaan (margin/capital), buying version mattum dhaan inga. Paper only. 29 Dec 2026 Ajai instruction: ella strategy-um NIFTY 50 index paper-ku maathiyachu (1 lot=65 units, SL max 15 pts / Rs 975, P/L points x 65). Paper only, live order illa."
 }
];
const seed = {
  migrationVersion: 16,
  strategies: REAL_STRATEGIES.map(s=>({...s})),
  entries: [
    {id:1,strategyId:1,date:"2026-12-18",instrument:"NIFTYBEES",kind:"signal",signal:"no",score:null,priceAtCheck:292.62,entryPrice:null,entryTime:"08:28",exitPrice:null,exitTime:"",exitReason:"",stopLoss:null,target:null,qty:null,charges:0,marketCondition:"Sideways",emotion:"Calm",ruleFollowed:true,notes:"Pre-market check, 17 Dec close. Level 293.10-ku keela, V1 signal illa. V2 score 9:45 check apram dhaan."},
    {id:2,strategyId:1,date:"2026-12-18",instrument:"GOLDBEES",kind:"signal",signal:"no",score:null,priceAtCheck:103.04,entryPrice:null,entryTime:"08:28",exitPrice:null,exitTime:"",exitReason:"",stopLoss:null,target:null,qty:null,charges:0,marketCondition:"Sideways",emotion:"Calm",ruleFollowed:true,notes:"Pre-market check, 17 Dec close. Level 103.35-ku keela, V1 signal illa."},
    {id:3,strategyId:1,date:"2026-12-18",instrument:"NIFTYBEES",kind:"signal",signal:"yes",score:null,priceAtCheck:293.82,entryPrice:null,entryTime:"11:13",exitPrice:null,exitTime:"",exitReason:"",stopLoss:null,target:null,qty:null,charges:0,marketCondition:"Recovery / up",emotion:"Calm",ruleFollowed:true,notes:"Price 293.82 level-ku mela, Nifty 25,758. V1 signal yes. V2 15m structure + 5m trigger verify aagala, score guess pannala. Paper entry confirm aagala."}
  ],
  templates: [
    {id:"prev-day-high",name:"Previous Day High Breakout",type:"Breakout",instruments:"NIFTY 50 index (paper, 1 lot = 65 units)",timeframe:"15 min + 5 min trigger",targetR:2,bestFor:"Trend day, level clear-aa theriyura day",avoidWhen:"Sideways chop, level-a 30 nimishathula 2 time cross panna day",entryRule:"Daily level = previous trading day high. Price level-ku mela hold aaganum, 15 min higher high + higher low, 5 min candle level-ku mela close + adutha candle hold. Entry 9:45-11:30 mattum. Level-la irundhu romba dhooram oditta chase pannaadha, retest varattum. NIFTY 50 index points-la dhaan level/entry. No-chase level +0.3% mela entry illa.",exitRule:"Stop loss breakout candle low-ku keela illa level-ku keela chinna buffer. Target 2R. 1R profit vandha SL entry price-ku maathu. Exit: target / SL / 3:15 PM, edhu first-o adhu SL max 15 index points (1 lot 65 units = max Rs 975); P/L = points x 65."},
    {id:"ema-pullback",name:"EMA Trend Pullback",type:"Trend",instruments:"NIFTY 50 index (paper, 1 lot = 65 units)",timeframe:"15 min",targetR:2,bestFor:"Steady uptrend day",avoidWhen:"Sideways, EMA flat-aa irukura day",entryRule:"15 min chart-la price 20 EMA-ku mela, EMA slope up. Price EMA kitta pullback vandhu, bullish candle close aana paper entry. Entry 9:45-11:30. EMA-ku keela close aana no trade. NIFTY 50 index points-la dhaan level/entry. No-chase level +0.3% mela entry illa.",exitRule:"Stop loss pullback candle low-ku keela. Target 2R illa previous high. Price 20 EMA-ku keela close aana exit. 3:15 PM final exit SL max 15 index points (1 lot 65 units = max Rs 975); P/L = points x 65."},
    {id:"rsi-sideways",name:"RSI Sideways Reversal",type:"Mean Reversion",instruments:"NIFTY 50 index (paper, 1 lot = 65 units)",timeframe:"15 min",targetR:1.5,bestFor:"Sideways range day",avoidWhen:"Strong trend day, news day",entryRule:"Market sideways-nu confirm aana mattum. RSI 30-ku keela poi, thirumba 30-ku mela cross aagum bodhu paper entry. Support kitta irukanum. Strong downtrend-la idhu use pannaadha. NIFTY 50 index points-la dhaan level/entry. No-chase level +0.3% mela entry illa.",exitRule:"Stop loss support-ku keela. Target range naduvula illa 1.5R, edhu first-o adhu. RSI 60 vandha exit consider pannu. 3:15 PM final exit SL max 15 index points (1 lot 65 units = max Rs 975); P/L = points x 65."},
    {id:"opening-range",name:"Opening Range Breakout",type:"Breakout",instruments:"NIFTY 50 index (paper, 1 lot = 65 units)",timeframe:"15 min range + 5 min trigger",targetR:2,bestFor:"Gap-up apramum strength irukura day",avoidWhen:"First candle romba perusu, illa price range ulla suthura day",entryRule:"9:15-9:30 first 15 min high dhaan range high. Adhuku mela 5 min candle close + hold aana paper entry. 11:30-ku apram entry venaam. Range romba perusa irundha (risk adhigam) no trade. NIFTY 50 index points-la dhaan level/entry. No-chase level +0.3% mela entry illa.",exitRule:"Stop loss range high-ku keela illa breakout candle low-ku keela. Target 2R. 1R vandha SL entry-ku maathu. 3:15 PM final exit SL max 15 index points (1 lot 65 units = max Rs 975); P/L = points x 65."}
  ],
  backtests: [], screenshots: [], chat: [], museQueue: []
};

let state = loadLocal();
let selectedStrategyId = null;
/* V14 live chart state — early declare (showPage first run-laye drawLiveChart kooppidum) */
let chartSymbol="NIFTY", chartTfMin=1, chartType="candle";
const chartTicks={NIFTY:[],NIFTYBEES:[],GOLDBEES:[]};
const SYMBOL_LABEL={NIFTY:"NIFTY 50",NIFTYBEES:"NIFTYBEES",GOLDBEES:"GOLDBEES"};
function symbolLabel(sym){ return SYMBOL_LABEL[sym]||sym; }
function chartSymForInstrument(inst){ const t=String(inst||"").toUpperCase(); if(t==="NIFTY"||t.includes("NIFTY 50")) return "NIFTY"; if(t.includes("NIFTYBEES")) return "NIFTYBEES"; if(t.includes("GOLDBEES")) return "GOLDBEES"; return null; }
let chartSaveTimer=null, chartDrawQueued=false;
let stratChartSymbol=null; // strategy detail chart symbol (null = auto)
const livePriceMap={};
let supabaseClient = null, currentUser = null, applyingRemote = false;

/* V16 migration (runs once, migrationVersion flag): pazhaya localStorage /
   Supabase state-la irukura 16 strategy-yum version/name vachu match panni
   NIFTY 50 index versions-ku update pannu (instruments/rules/maxQty/notes).
   Trades/settings wipe aagaadhu, duplicate varadhu. Custom strategy-ku
   entries irundha keep pannu (pudhu id), illana pazhaya template seed remove. */
const NIFTY_MIGRATION_VERSION=16;
function migrateStrategies(s){
  if(!s||!Array.isArray(s.strategies)) return s;
  s.entries=Array.isArray(s.entries)?s.entries:[];
  if(Number(s.migrationVersion||0)>=NIFTY_MIGRATION_VERSION) return s; // already migrated — thirumba run pannaadhu
  const key=x=>String(x.name||"").trim().toLowerCase()+"|"+String(x.version||"").trim().toLowerCase();
  const canonByKey=new Map(REAL_STRATEGIES.map(x=>[key(x),x]));
  const canonByVersion=new Map(REAL_STRATEGIES.map(x=>[String(x.version).trim().toUpperCase(),x]));
  // pazhaya ST2 name alias (name maariyachu, version ST2 dhaan match)
  canonByKey.set("stonkzz momentum selection stronger etf (adapted)|st2",canonByVersion.get("ST2"));
  const remap=new Map(), extras=[], seenCanon=new Set(), seenExtra=new Map();
  const oldStatus=new Map(); let nextExtra=1000;
  for(const old of s.strategies){
    const canon=canonByVersion.get(String(old.version||"").trim().toUpperCase())||canonByKey.get(key(old));
    if(canon){
      remap.set(old.id,canon.id);
      if(!seenCanon.has(canon.id)){ seenCanon.add(canon.id); if(old.status) oldStatus.set(canon.id,old.status); }
      // duplicate old copy -> same canon id-ku remap, list-la duplicate varadhu
    }else if(s.entries.some(e=>e.strategyId==old.id)){
      if(seenExtra.has(key(old))){ remap.set(old.id,seenExtra.get(key(old))); }
      else{ const nid=nextExtra++; remap.set(old.id,nid); seenExtra.set(key(old),nid); extras.push({...old,id:nid}); }
    }
    // entries illadha pazhaya template seed -> remove (real 16 dhaan list-la varanum)
  }
  s.entries.forEach(e=>{ if(remap.has(e.strategyId)) e.strategyId=remap.get(e.strategyId); });
  s.strategies=REAL_STRATEGIES.map(x=>({...x,status:oldStatus.get(x.id)||x.status})).concat(extras);
  // templates-um NIFTY 50 index-ku update (settings/trades touch pannaadhu)
  if(Array.isArray(s.templates)){
    s.templates=s.templates.map(t=>{
      if(!/NIFTYBEES|GOLDBEES/.test(String(t.instruments||""))) return t;
      return {...t,instruments:"NIFTY 50 index (paper, 1 lot = 65 units)",
        entryRule:String(t.entryRule||"")+" NIFTY 50 index points-la dhaan level/entry. No-chase level +0.3% mela entry illa.",
        exitRule:String(t.exitRule||"")+" SL max 15 index points (1 lot 65 units = max Rs 975); P/L = points x 65."};
    });
  }else{
    s.templates=structuredClone(seed.templates);
  }
  s.migrationVersion=NIFTY_MIGRATION_VERSION;
  return s;
}
function loadLocal(){
  try{ const s = JSON.parse(localStorage.getItem("algoWebsiteState")); if(s && s.strategies) return migrateStrategies(s); }catch(e){}
  return structuredClone(seed);
}
function saveLocal(){ localStorage.setItem("algoWebsiteState", JSON.stringify(state)); }
async function saveState(){
  saveLocal(); renderAll();
  if(supabaseClient && currentUser && !applyingRemote){
    const {error} = await supabaseClient.from("app_state").upsert({user_id:currentUser.id,state,updated_at:new Date().toISOString()});
    setSync(error ? "Sync error: "+error.message : "Supabase sync aachu ✓ "+new Date().toLocaleTimeString());
  }
}
function setSync(msg){ const el=document.getElementById("syncStatus"); if(el) el.textContent=msg; }
function esc(s){ return String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c])); }
function money(n){ return (n<0?"-₹":"₹")+Math.abs(Number(n||0)).toFixed(2); }
function num(id){ const v=parseFloat(document.getElementById(id).value); return isNaN(v)?null:v; }
function strategyName(id){ const s=state.strategies.find(x=>x.id==id); return s?`${s.name} ${s.version}`:"Strategy"; }

function entryPnl(e){
  if(e.kind!=="trade" || e.entryPrice==null || e.exitPrice==null || !e.qty) return null;
  return (e.exitPrice-e.entryPrice)*e.qty - (e.charges||0);
}
function statsFor(sid){
  const es = state.entries.filter(e=>e.strategyId==sid);
  const closed = es.filter(e=>entryPnl(e)!==null);
  const pnls = closed.map(entryPnl);
  const wins = pnls.filter(p=>p>0), losses = pnls.filter(p=>p<0);
  let cum=0,peak=0,maxDD=0; const series=pnls.map(p=>{cum+=p;peak=Math.max(peak,cum);maxDD=Math.max(maxDD,peak-cum);return cum;});
  const rs = closed.map(e=>{ const risk=(e.entryPrice-(e.stopLoss??e.entryPrice))*e.qty; return risk>0?entryPnl(e)/risk:null; }).filter(x=>x!==null);
  const health = Math.min(95, Math.round(35 + closed.length*3 + (closed.length?wins.length/closed.length*30:0) + (es.length?es.filter(e=>e.ruleFollowed).length/es.length*10:0)));
  return {checks:es.length,signalsYes:es.filter(e=>e.signal==="yes").length,closed:closed.length,wins:wins.length,losses:losses.length,
    winRate:closed.length?Math.round(wins.length/closed.length*100):null,netPnl:pnls.reduce((a,b)=>a+b,0),
    avgWin:wins.length?wins.reduce((a,b)=>a+b,0)/wins.length:null,avgLoss:losses.length?losses.reduce((a,b)=>a+b,0)/losses.length:null,
    best:pnls.length?Math.max(...pnls):null,worst:pnls.length?Math.min(...pnls):null,peak,fall:peak-cum,maxDD,series,
    avgR:rs.length?rs.reduce((a,b)=>a+b,0)/rs.length:null,health,
    rulePct:es.length?Math.round(es.filter(e=>e.ruleFollowed).length/es.length*100):null,
    verdict: closed.length<10 ? "Data podhadhu" : (pnls.reduce((a,b)=>a+b,0)>0?"Keep / work aagudhu":"Watch / update pannu")};
}

// ---- Hash routing: separate button -> separate page (#home default) ----
const ROUTES=["home","dashboard","chart","today","strategies","analysis","trades","log","install","bot"];
function currentRoute(){
  const h=(location.hash||"").replace("#","").trim().toLowerCase();
  return ROUTES.includes(h)?h:"home";
}
function showPage(){
  const route=currentRoute();
  document.querySelectorAll(".tab").forEach(x=>x.classList.remove("active"));
  const page=document.getElementById("tab-"+route);
  if(page) page.classList.add("active");
  document.querySelectorAll("#tabs a").forEach(a=>{
    const on=a.dataset.route===route;
    a.classList.toggle("active",on);
    if(on) a.scrollIntoView({block:"nearest",inline:"center",behavior:"smooth"});
  });
  window.scrollTo({top:0,behavior:"instant"});
  initReveal(page);
  if(route==="home") animateCounters();
  if(route==="analysis") drawChart();
  if(route==="trades") drawTradeChart();
  if(route==="chart") drawLiveChart();
  if(route==="strategies") drawStrategyChart();
}
window.addEventListener("hashchange",showPage);

// ---- Scroll reveal + card glow/tilt (max effect, light weight) ----
let revealObserver=null;
function initReveal(scope){
  const els=(scope||document).querySelectorAll(".reveal:not(.in)");
  if(!("IntersectionObserver" in window)){els.forEach(el=>el.classList.add("in"));return;}
  if(!revealObserver){
    revealObserver=new IntersectionObserver(entries=>{
      entries.forEach(en=>{if(en.isIntersecting){en.target.classList.add("in");revealObserver.unobserve(en.target);}});
    },{threshold:.12});
  }
  els.forEach(el=>revealObserver.observe(el));
}
function initTilt(){
  if(window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  if(!window.matchMedia("(hover:hover)").matches) return;
  document.querySelectorAll(".tilt").forEach(card=>{
    card.addEventListener("pointermove",e=>{
      const r=card.getBoundingClientRect();
      const x=(e.clientX-r.left)/r.width, y=(e.clientY-r.top)/r.height;
      card.style.setProperty("--mx",(x*100)+"%");
      card.style.setProperty("--my",(y*100)+"%");
      card.style.transform=`perspective(900px) rotateX(${((0.5-y)*6).toFixed(2)}deg) rotateY(${((x-0.5)*6).toFixed(2)}deg) translateY(-5px)`;
    });
    card.addEventListener("pointerleave",()=>{card.style.transform="";});
  });
}
function animateCounters(){
  document.querySelectorAll("#heroStats [data-count]").forEach(el=>{
    const target=parseFloat(el.dataset.count)||0;
    const prefix=el.dataset.prefix||"", suffix=el.dataset.suffix||"";
    if(window.matchMedia("(prefers-reduced-motion: reduce)").matches){el.textContent=prefix+target+suffix;return;}
    const start=performance.now(), dur=1100;
    const tick=now=>{
      const p=Math.min(1,(now-start)/dur), ease=1-Math.pow(1-p,3);
      el.textContent=prefix+Math.round(target*ease)+suffix;
      if(p<1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  });
}

const checks = ["Direction confirm (level + Nifty)","Level hold aagudhu","15 min higher high + higher low","5 min candle close + adutha candle hold","Time window 9:45–11:30","Risk-reward minimum 2R"];
function renderChecklist(){
  document.getElementById("checklist").innerHTML = checks.map((c,i)=>`<label class="check"><input type="checkbox" id="chk${i}" onchange="updateCheck()"> ${c}</label>`).join("");
  ["chkPrice","chkLevel","chkNifty","chkNiftyLevel"].forEach(id=>document.getElementById(id).oninput=updateCheck);
  updateCheck();
}
function updateCheck(){
  const score = checks.filter((_,i)=>document.getElementById("chk"+i)?.checked).length;
  const price=num("chkPrice"),level=num("chkLevel");
  let extra="";
  if(price!=null&&level!=null) extra = price>level ? "\nPrice level-ku mela irukku." : "\nPrice level-ku keela — NO TRADE.";
  if(price!=null&&level!=null&&price>level*1.003) extra += "\nNo-chase level cross aachu, retest varattum.";
  document.getElementById("checkResult").textContent =
    `Score: ${score}/6\n` + (score>=5 ? "Paper entry plan consider pannaalaam. Entry, SL, target, qty first ezhudhu." : "Score 5-ku keela — NO TRADE. Signal log mattum podu.") + extra;
}
function calcRisk(){
  const entry=num("riskEntry"),stop=num("riskStop"),cap=num("riskCapital")||50000,maxRisk=num("riskMax")||1000,r=num("riskR")||2;
  const out=document.getElementById("riskResult");
  if(!entry||!stop||entry<=stop){ out.textContent="Entry stop-loss vida mela irukkanum. Correct-aa podu."; return; }
  const per=entry-stop; const qty=65; // NIFTY 50 paper 1 lot = 65 units
  if(per>15){ out.textContent=`SL distance ${per.toFixed(2)} index points — max 15 pts (Rs 975) vida perusu. NO TRADE, illa entry/SL adjust pannu.`; return; }
  out.textContent=`NIFTY 50 paper: 1 lot = 65 units\nSL distance: ${per.toFixed(2)} index points\nActual risk: ${money(per*qty)} (max Rs 975)\nTarget (${r}R): ${(entry+per*r).toFixed(2)} index points\nP/L = points x 65. 1R vandha SL entry-ku maathu.`;
}


// ---- V9: ovvoru strategy-kkum thani button + thani live performance view ----
window.openStrategy=function(id){
  selectedStrategyId=id; stratChartSymbol=null;
  renderStrategyDetail();
  const el=document.getElementById("strategyDetail");
  if(el) el.scrollIntoView({behavior:"smooth",block:"start"});
};
function livePriceFor(symbol){
  try{ const sym=chartSymForInstrument(symbol)||symbol; const r=livePriceMap[sym]; return r?Number(r.price):null; }catch(e){ return null; }
}
function renderStrategyDetail(){
  const btnBox=document.getElementById("strategyButtons");
  const box=document.getElementById("strategyDetail");
  if(!btnBox||!box) return;
  if(!state.strategies.length){ btnBox.innerHTML=""; box.innerHTML='<div class="panel">Strategy onnum illa. Install page-la install pannu.</div>'; return; }
  if(!state.strategies.some(s=>s.id==selectedStrategyId)) selectedStrategyId=state.strategies[0].id;
  btnBox.innerHTML=state.strategies.map(s=>{const st=statsFor(s.id);const on=s.id==selectedStrategyId;
    return `<button type="button" class="strategy-btn${on?" active":""}" onclick="openStrategy(${s.id})" aria-pressed="${on}">
      <span class="sb-name">${esc(s.name)} ${esc(s.version)}</span>
      <span class="sb-meta"><span class="sb-dot ${s.status==="testing"?"run":""}"></span>${esc(s.status)} • Health ${st.health}</span>
      <span class="sb-pnl ${st.netPnl>=0?"pos":"neg"}">${money(st.netPnl)}</span>
    </button>`}).join("");
  const s=state.strategies.find(x=>x.id==selectedStrategyId);
  const st=statsFor(s.id);
  const es=state.entries.filter(e=>e.strategyId==s.id);
  const open=es.filter(e=>e.kind==="trade"&&e.entryPrice!=null&&e.exitPrice==null);
  const last=es.length?[...es].sort((a,b)=>String(b.date).localeCompare(String(a.date)))[0]:null;
  const openHtml=open.length?open.map(e=>{
    const lp=livePriceFor(e.instrument);
    const fl=(lp!=null&&e.qty)?(lp-e.entryPrice)*e.qty-(e.charges||0):null;
    return `<div class="sd-open">📍 <b>Open paper position:</b> ${esc(e.instrument)} • Entry ₹${e.entryPrice} ${esc(e.entryTime||"")} • Qty ${e.qty??"—"} • SL ${e.stopLoss??"—"} • Target ${e.target??"—"}${lp!=null?` • Live ₹${lp.toFixed(2)}`:""}${fl!=null?` • Floating <b class="${fl>=0?"pos":"neg"}">${money(fl)}</b>`:""}</div>`;
  }).join(""):'<div class="sd-open none">Open paper position illa.</div>';
  const recent=[...es].reverse().slice(0,8);
  const logHtml=recent.length?`<div class="sd-log">${recent.map(e=>{const pnl=entryPnl(e);
    return `<div class="sd-log-row"><b>${esc(e.date)}</b> ${esc(e.instrument)} • ${esc(e.kind)} • Signal ${esc(e.signal)}${e.score!=null?` • Score ${e.score}/6`:""}${e.priceAtCheck!=null?` • Price ₹${e.priceAtCheck}`:""}${e.entryPrice!=null?` • Entry ₹${e.entryPrice}`:""}${e.exitPrice!=null?` • Exit ₹${e.exitPrice}`:""}${pnl!==null?` • <b class="${pnl>=0?"pos":"neg"}">${money(pnl)}</b>`:""}<br><span class="muted">${esc(e.notes||"")}</span></div>`}).join("")}</div>`
    :'<p class="muted">Innum signal / trade log illa.</p>';
  box.innerHTML=`<div class="panel strategy-detail">
    <div class="sd-head"><h3>${esc(s.name)} ${esc(s.version)}</h3><span class="badge live">${esc(s.status)}</span><span class="badge">Health ${st.health}/100</span><span class="badge">${esc(st.verdict)}</span></div>
    <p class="muted">${esc(s.type)} • ${esc(s.instruments)} • ${esc(s.timeframe)}</p>
    <p>${s.status==="testing"?"🟢 Live paper test run aagudhu":"⏸️ Status: "+esc(s.status)}${last?` • Last check: <b>${esc(last.date)}</b> ${esc(last.instrument)} signal ${esc(last.signal)}`:" • Innum check log illa"}</p>
    ${openHtml}
    <div class="cards sd-cards">
      <div class="card"><span>Net paper P&L</span><b class="${st.netPnl>=0?"pos":"neg"}">${money(st.netPnl)}</b></div>
      <div class="card"><span>Win rate</span><b>${st.winRate??"—"}${st.winRate!=null?"%":""}</b></div>
      <div class="card"><span>Closed trades</span><b>${st.closed}</b></div>
      <div class="card"><span>Wins / Losses</span><b>${st.wins} / ${st.losses}</b></div>
      <div class="card"><span>Signal checks</span><b>${st.checks}</b></div>
      <div class="card"><span>Avg R</span><b>${st.avgR?.toFixed(2)??"—"}</b></div>
      <div class="card"><span>Peak / Fall</span><b>${money(st.peak)} / ${money(st.fall)}</b></div>
      <div class="card"><span>Rule follow</span><b>${st.rulePct??"—"}${st.rulePct!=null?"%":""}</b></div>
    </div>
    <p><b>Entry rule:</b> ${esc(s.entryRule)}</p>
    <p><b>Exit rule:</b> ${esc(s.exitRule)}</p>
    <p>Capital ${money(s.capital)} • Max risk ${money(s.maxRisk)} • Target ${s.targetR}R • ${esc(s.maxQty)} • Test goal ${s.testGoalDays} days</p>
    <p class="muted">${esc(s.notes||"")}</p>
    <h4>📈 Live Chart — indha strategy enga apply aagudhu?</h4>
    <div id="stratChartBox"></div>
    <canvas id="strategyChart" aria-label="Strategy live chart"></canvas>
    <div class="chart-legend" id="stratChartLegend"></div>
    <div id="stratApplyPanel"></div>
    <h4>Recent signal / trade log</h4>
    ${logHtml}
  </div>`;
  drawStrategyChart();
}

function renderAll(){
  const allClosed = state.entries.filter(e=>entryPnl(e)!==null);
  const net = allClosed.reduce((a,e)=>a+entryPnl(e),0);
  document.getElementById("summaryCards").innerHTML = [
    ["Strategies",state.strategies.length],["Signal checks",state.entries.length],["Closed paper trades",allClosed.length],
    ["Booked paper P&L",money(net)],["Testing",state.strategies.filter(s=>s.status==="testing").length]
  ].map(([k,v])=>`<div class="card"><span>${k}</span><b>${v}</b></div>`).join("");
  document.getElementById("alerts").innerHTML = `<div class="alert">Alert onnum illa. Rule follow panni test continue pannu. Paper trade mattum.</div>`;
  const hero=document.getElementById("heroStats");
  if(hero){
    hero.innerHTML=[
      [state.strategies.length,"Strategies testing","",""],
      [state.entries.length,"Signal checks","",""],
      [allClosed.length,"Closed paper trades","",""],
      [Math.round(net),"Booked paper P&L","₹",""]
    ].map(([v,k,pre])=>`<div class="hstat"><b data-count="${v}" data-prefix="${pre}">${pre}${v}</b><span>${k}</span></div>`).join("");
    if(currentRoute()==="home") animateCounters();
  }

  document.getElementById("leaderboard").innerHTML = `<div class="panel"><table><tr><th>Strategy</th><th>Health</th><th>Verdict</th><th>Trades</th><th>Win rate</th><th>Net P&L</th><th>Peak / Fall</th></tr>`+
    state.strategies.map(s=>{const st=statsFor(s.id);return `<tr><td><b>${esc(s.name)} ${esc(s.version)}</b><br><span class="muted">${esc(s.type)}</span></td><td>${st.health}/100</td><td>${st.verdict}</td><td>${st.closed}</td><td>${st.winRate??"—"}${st.winRate!=null?"%":""}</td><td class="${st.netPnl>=0?"pos":"neg"}">${money(st.netPnl)}</td><td>${money(st.peak)} / ${money(st.fall)}</td></tr>`}).join("")+`</table></div>`;

  document.getElementById("strategyCards").innerHTML = state.strategies.map(s=>{const st=statsFor(s.id);return `
    <div class="strategy"><h3>${esc(s.name)} ${esc(s.version)} <span class="badge">${esc(s.status)}</span><span class="badge">Health ${st.health}</span></h3>
    <p class="muted">${esc(s.type)} • ${esc(s.instruments)} • ${esc(s.timeframe)}</p>
    <p><b>Entry:</b> ${esc(s.entryRule)}</p><p><b>Exit:</b> ${esc(s.exitRule)}</p>
    <p>Capital ${money(s.capital)} • Max risk ${money(s.maxRisk)} • Target ${s.targetR}R • ${esc(s.maxQty)} • Test goal ${s.testGoalDays} days</p>
    <p>Closed ${st.closed} • Wins ${st.wins} • Losses ${st.losses} • Win rate ${st.winRate??"—"}% • Net ${money(st.netPnl)} • Avg R ${st.avgR?.toFixed(2)??"—"} • Rule ${st.rulePct??"—"}%</p>
    <p class="muted">${esc(s.notes)}</p>
    <div class="row"><select onchange="setStatus(${s.id},this.value)">${["testing","keep","watch","update","stop"].map(x=>`<option ${x===s.status?"selected":""}>${x}</option>`).join("")}</select>
    <button onclick="cloneStrategy(${s.id})">Clone pudhu version</button>
    <button onclick="editStrategy(${s.id})">Rules edit</button>
    <button onclick="deleteStrategy(${s.id})">Delete</button></div></div>`}).join("");

  renderStrategyDetail();
  const opts = state.strategies.map(s=>`<option value="${s.id}">${esc(s.name)} ${esc(s.version)}</option>`).join("");
  ["eStrategy","btStrategy"].forEach(id=>document.getElementById(id).innerHTML=opts);
  document.getElementById("replaySelect").innerHTML = state.entries.map(e=>`<option value="${e.id}">${e.date} ${esc(e.instrument)} ${esc(strategyName(e.strategyId))}</option>`).join("");

  renderAnalysis(); renderTrades(); renderEntries(); renderTemplates(); renderShots(); renderChat(); renderKill(); renderReplay();
}
function renderKill(){
  const closed=state.entries.filter(e=>entryPnl(e)!==null).sort((a,b)=>a.date.localeCompare(b.date));
  let consec=0; for(let i=closed.length-1;i>=0;i--){ if(entryPnl(closed[i])<0) consec++; else break; }
  const weekStart=new Date(); weekStart.setDate(weekStart.getDate()-((weekStart.getDay()+6)%7));
  const weekPnl=closed.filter(e=>new Date(e.date)>=weekStart).reduce((a,e)=>a+entryPnl(e),0);
  const stop = consec>=2 || weekPnl<=-90;
  document.getElementById("killSwitch").innerHTML=`<div class="result">${stop?"🔴 KILL SWITCH ON — innaiku observation mattum, paper entry venaam.":"🟢 Kill switch ok. Rule follow pannu."}\nContinuous loss days/trades: ${consec}\nIndha week paper P&L: ${money(weekPnl)} (week loss ₹90-na stop)</div>`;
}
function groupStats(keyFn){
  const m={}; state.entries.forEach(e=>{const k=keyFn(e)||"—"; m[k]=m[k]||{n:0,pnl:0,closed:0}; m[k].n++; const p=entryPnl(e); if(p!==null){m[k].pnl+=p;m[k].closed++;}});
  return Object.entries(m).map(([k,v])=>`<tr><td>${esc(k)}</td><td>${v.n}</td><td>${v.closed}</td><td class="${v.pnl>=0?"pos":"neg"}">${money(v.pnl)}</td></tr>`).join("")||"<tr><td>Data illa</td></tr>";
}
function renderAnalysis(){
  const closed=state.entries.filter(e=>entryPnl(e)!==null);
  document.getElementById("funnel").innerHTML=`<table><tr><td>Checks</td><td>${state.entries.length}</td></tr><tr><td>Signal yes</td><td>${state.entries.filter(e=>e.signal==="yes").length}</td></tr><tr><td>Paper trades closed</td><td>${closed.length}</td></tr><tr><td>Wins</td><td>${closed.filter(e=>entryPnl(e)>0).length}</td></tr></table>`;
  const reasons={}; state.entries.filter(e=>e.signal==="no").forEach(e=>{const r=/keela/i.test(e.notes)?"Price level-ku keela - reject":"Signal illa - reject";reasons[r]=(reasons[r]||0)+1;});
  document.getElementById("rejects").innerHTML=Object.entries(reasons).map(([k,v])=>`<p>${esc(k)}: <b>${v}</b></p>`).join("")||"<p>Reject data illa</p>";
  const tbl=h=>`<table><tr><th>${h}</th><th>Entries</th><th>Closed</th><th>P&L</th></tr>`;
  document.getElementById("timeAnalysis").innerHTML=tbl("Entry time")+groupStats(e=>(e.entryTime||"—").slice(0,2)+":00")+"</table>";
  document.getElementById("weekdayAnalysis").innerHTML=tbl("Weekday")+groupStats(e=>new Date(e.date+"T00:00:00").toLocaleDateString("en-IN",{weekday:"long"}))+"</table>";
  document.getElementById("marketAnalysis").innerHTML=tbl("Market")+groupStats(e=>e.marketCondition)+"</table>";
  document.getElementById("emotionAnalysis").innerHTML=tbl("Emotion")+groupStats(e=>e.emotion)+"</table>";
  drawChart();
  document.getElementById("backtestResults").innerHTML=state.backtests.map(b=>`<div class="entry"><b>${esc(b.instrument)}</b> ${esc(strategyName(b.strategyId))} — trades ${b.trades}, wins ${b.wins}, win rate ${b.winRate}%, net ${money(b.netPnl)}, max drawdown ${money(b.maxDD)}<br><span class="muted">${esc(b.assumption)}</span> <button onclick="deleteBacktest(${b.id})">Delete</button></div>`).join("");
}
function drawChart(){
  const c=document.getElementById("pnlChart"); if(!c) return; const ctx=c.getContext("2d");
  ctx.clearRect(0,0,c.width,c.height); ctx.strokeStyle="#33508f"; ctx.beginPath(); ctx.moveTo(30,130); ctx.lineTo(c.width-10,130); ctx.stroke();
  const closed=state.entries.filter(e=>entryPnl(e)!==null); let cum=0,peak=0,maxDD=0;
  const pts=closed.map(e=>{cum+=entryPnl(e);peak=Math.max(peak,cum);maxDD=Math.max(maxDD,peak-cum);return cum;});
  document.getElementById("drawdownInfo").textContent=`Peak: ${money(peak)} • Fall from peak: ${money(peak-cum)} • Max drawdown: ${money(maxDD)}`;
  if(!pts.length){ctx.fillStyle="#9fb3d9";ctx.fillText("Closed paper trade data innum illa",40,120);return;}
  const max=Math.max(...pts.map(Math.abs),10);
  ctx.strokeStyle="#2dd4bf";ctx.lineWidth=3;ctx.beginPath();
  pts.forEach((p,i)=>{const x=40+i*(c.width-60)/Math.max(1,pts.length-1),y=130-p/max*105;i?ctx.lineTo(x,y):ctx.moveTo(x,y);});ctx.stroke();
}


// ---- Profit/Loss notification (website open-la irundha mattum; background push illa) ----
let lastClosedCount=null;
window.enableTradeNotifications=async()=>{
  const st=document.getElementById("notifyStatus");
  if(!("Notification" in window)){ if(st)st.textContent=" Indha browser-la notification support illa."; return; }
  const perm=await Notification.requestPermission();
  if(st) st.textContent = perm==="granted" ? " ✅ Notification ON. Website open-la irundha profit/loss notification varum." : " Permission kidaikala — browser settings-la allow pannu.";
};
function showTradeToast(msg){
  const t=document.getElementById("tradeToast"); if(!t) return;
  t.textContent=msg; t.classList.add("show");
  setTimeout(()=>t.classList.remove("show"),8000);
}
function checkTradeNotification(closed){
  if(lastClosedCount===null){ lastClosedCount=closed.length; return; }
  if(closed.length>lastClosedCount){
    const e=closed[closed.length-1]; const p=entryPnl(e);
    const msg=`${p>=0?"✅ Profit":"❌ Loss"}: ${strategyName(e.strategyId)} ${e.instrument} ${money(p)} (paper)`;
    showTradeToast(msg);
    if("Notification" in window && Notification.permission==="granted"){
      try{ new Notification(p>=0?"Paper Trade Profit ✅":"Paper Trade Loss ❌",{body:msg}); }catch(err){}
    }
  }
  lastClosedCount=closed.length;
}

// ---- Trade Record / En Trade History (real logged closed paper trades only) ----
let tradeFilterStrategy="all", tradeFilterResult="all";
window.setTradeFilter=()=>{ tradeFilterStrategy=document.getElementById("tradeFilterStrategy").value; tradeFilterResult=document.getElementById("tradeFilterResult").value; renderTrades(); };
function closedTrades(){ return state.entries.filter(e=>entryPnl(e)!==null).sort((a,b)=>(a.date+(a.entryTime||"")).localeCompare(b.date+(b.entryTime||""))); }
function tradeR(e){ const risk=(e.entryPrice-(e.stopLoss??e.entryPrice))*e.qty; return risk>0?entryPnl(e)/risk:null; }
function renderTrades(){
  const box=document.getElementById("tradeSummary"); if(!box) return;
  const closed=closedTrades(); checkTradeNotification(closed); const pnls=closed.map(entryPnl);
  const wins=pnls.filter(p=>p>0), losses=pnls.filter(p=>p<0);
  const totalProfit=wins.reduce((a,b)=>a+b,0), totalLoss=losses.reduce((a,b)=>a+b,0), net=totalProfit+totalLoss;
  let streak="—"; if(pnls.length){ const last=pnls[pnls.length-1]; let n=0; for(let i=pnls.length-1;i>=0;i--){ if((last>0&&pnls[i]>0)||(last<0&&pnls[i]<0)) n++; else break; } streak=(last>0?"🔥 ":"❄️ ")+n+(last>0?" win":" loss")+" continuous"; }
  let cum=0,peak=0,peakDate="start",maxDD=0,ddDate="",recoveryDate=null,inDD=false;
  closed.forEach(e=>{ cum+=entryPnl(e); if(cum>=peak){ if(inDD&&peak>0) recoveryDate=e.date; peak=cum; peakDate=e.date; inDD=false; } else { inDD=true; if(peak-cum>maxDD){maxDD=peak-cum;ddDate=e.date;} } });
  const cards=[["Total paper trades",closed.length],["Wins ✅",wins.length],["Losses ❌",losses.length],
    ["Win rate",closed.length?Math.round(wins.length/closed.length*100)+"%":"—"],
    ["Total profit",money(totalProfit)],["Total loss",money(totalLoss)],["Net P&L",money(net)],
    ["Best trade",pnls.length?money(Math.max(...pnls)):"—"],["Worst trade",pnls.length?money(Math.min(...pnls)):"—"],
    ["Ippo streak",streak],["Max drawdown",money(-maxDD)],["Peak P&L",money(peak)]];
  box.innerHTML=cards.map(([k,v])=>`<div class="card"><span>${k}</span><b>${v}</b></div>`).join("");
  const rec=document.getElementById("tradeRecovery");
  if(!closed.length) rec.innerHTML="<p>Closed paper trade innum illa bro. Trade close aana odane inga ellaam theriyum.</p>";
  else if(maxDD===0) rec.innerHTML=`<p>✅ Innum loss drawdown-e varala. Cumulative P&L ippo <b>${money(cum)}</b>.</p>`;
  else if(inDD) rec.innerHTML=`<p>📉 Loss-la irukkom: peak <b>${money(peak)}</b> (${peakDate}) la irundhu ippo <b>${money(cum)}</b>. Max drawdown <b>${money(-maxDD)}</b> (${ddDate}). <b>Innum recovery aagala</b> — peak-ku thirumba pona date inga varum.</p>`;
  else rec.innerHTML=`<p>✅ Loss-la irundhu veliya vandhachu! Max drawdown <b>${money(-maxDD)}</b> (${ddDate}), recovery date <b>${recoveryDate||peakDate}</b>. Ippo cumulative P&L <b>${money(cum)}</b> — trade success-ku thirumbiduchu.</p>`;
  const sel=document.getElementById("tradeFilterStrategy");
  sel.innerHTML='<option value="all">Ella strategy-um</option>'+state.strategies.map(s=>`<option value="${s.id}" ${String(s.id)===String(tradeFilterStrategy)?"selected":""}>${esc(s.name)} ${esc(s.version)}</option>`).join("");
  document.getElementById("tradeFilterResult").value=tradeFilterResult;
  let run=0; const rows=closed.map(e=>{ const p=entryPnl(e); run+=p; return {e,p,run}; })
    .filter(({e,p})=>(tradeFilterStrategy==="all"||String(e.strategyId)===String(tradeFilterStrategy))&&(tradeFilterResult==="all"||(tradeFilterResult==="win"?p>0:p<0)));
  document.getElementById("tradeTable").innerHTML = rows.length ?
    `<table class="trade-table"><tr><th>Date</th><th>Strategy</th><th>Instrument</th><th>Entry</th><th>Exit</th><th>Qty</th><th>Profit/Loss</th><th>R</th><th>Exit reason</th><th>Cumulative</th></tr>`+
    rows.map(({e,p,run})=>`<tr><td>${e.date}</td><td>${esc(strategyName(e.strategyId))}</td><td>${esc(e.instrument)}</td><td>${e.entryTime||"—"}<br>₹${e.entryPrice}</td><td>${e.exitTime||"—"}<br>₹${e.exitPrice}</td><td>${e.qty}</td><td class="${p>=0?"pos":"neg"}"><b>${p>=0?"✅ ":"❌ "}${money(p)}</b></td><td>${tradeR(e)!=null?tradeR(e).toFixed(2)+"R":"—"}</td><td>${esc(e.exitReason||"—")}</td><td class="${run>=0?"pos":"neg"}">${money(run)}</td></tr>`).join("")+"</table>"
    : "<p>Indha filter-ku trade onnum illa.</p>";
  document.getElementById("tradeBreakdown").innerHTML =
    `<table class="trade-table"><tr><th>Strategy</th><th>Trades</th><th>Wins</th><th>Losses</th><th>Profit</th><th>Loss</th><th>Net</th></tr>`+
    state.strategies.map(s=>{ const es=closed.filter(e=>e.strategyId==s.id); const ps=es.map(entryPnl);
      return `<tr><td><b>${esc(s.name)} ${esc(s.version)}</b></td><td>${es.length}</td><td>${ps.filter(p=>p>0).length}</td><td>${ps.filter(p=>p<0).length}</td><td class="pos">${money(ps.filter(p=>p>0).reduce((a,b)=>a+b,0))}</td><td class="neg">${money(ps.filter(p=>p<0).reduce((a,b)=>a+b,0))}</td><td class="${ps.reduce((a,b)=>a+b,0)>=0?"pos":"neg"}"><b>${money(ps.reduce((a,b)=>a+b,0))}</b></td></tr>`; }).join("")+"</table>";
  drawTradeChart();
}
function drawTradeChart(){
  const c=document.getElementById("tradeChart"); if(!c) return; const ctx=c.getContext("2d");
  ctx.clearRect(0,0,c.width,c.height);
  const closed=closedTrades(); let cum=0; const pts=closed.map(e=>cum+=entryPnl(e));
  const info=document.getElementById("tradeChartInfo");
  ctx.strokeStyle="#94a3b8"; ctx.beginPath(); ctx.moveTo(30,130); ctx.lineTo(c.width-10,130); ctx.stroke();
  if(!pts.length){ ctx.fillStyle="#64748b"; ctx.fillText("Closed paper trade data innum illa",40,120); if(info)info.textContent=""; return; }
  const max=Math.max(...pts.map(Math.abs),10);
  ctx.strokeStyle="#0d9488"; ctx.lineWidth=3; ctx.beginPath();
  pts.forEach((p,i)=>{const x=40+i*(c.width-60)/Math.max(1,pts.length-1),y=130-p/max*105;i?ctx.lineTo(x,y):ctx.moveTo(x,y);}); ctx.stroke();
  ctx.fillStyle="#ca8a04"; pts.forEach((p,i)=>{const x=40+i*(c.width-60)/Math.max(1,pts.length-1),y=130-p/max*105;ctx.beginPath();ctx.arc(x,y,4,0,7);ctx.fill();});
  if(info) info.textContent=`Cumulative paper P&L: ${money(cum)} • ${pts.length} closed trades`;
}

function renderEntries(){
  document.getElementById("entryList").innerHTML=[...state.entries].reverse().map(e=>{const p=entryPnl(e);return `
  <div class="entry"><b>${e.date} ${esc(e.instrument)}</b> <span class="badge">${esc(strategyName(e.strategyId))}</span><span class="badge">${e.kind}</span><span class="badge">Signal ${e.signal}</span>
  <p>Price check: ${e.priceAtCheck??"—"} • Entry: ${e.entryPrice??"—"} ${e.entryTime||""} • Exit: ${e.exitPrice??"—"} ${e.exitTime||""} ${esc(e.exitReason)} • SL ${e.stopLoss??"—"} • Target ${e.target??"—"} • Qty ${e.qty??"—"} • Score ${e.score??"—"}/6</p>
  <p>${esc(e.marketCondition)} • ${esc(e.emotion)} • Rule: ${e.ruleFollowed?"Yes":"No"} ${p!==null?`• <b class="${p>=0?"pos":"neg"}">Paper P&L ${money(p)}</b>`:""}</p>
  <p class="muted">${esc(e.notes)}</p>
  <button onclick="editEntry(${e.id})">Exit / lesson edit</button> <button onclick="deleteEntry(${e.id})">Delete</button></div>`}).join("");
}
function renderTemplates(){
  document.getElementById("templates").innerHTML=state.templates.map(t=>`<div class="strategy"><h3>${esc(t.name)}</h3><p class="muted">${esc(t.type)} • ${esc(t.instruments)} • ${esc(t.timeframe)} • ${t.targetR}R</p><p><b>Best:</b> ${esc(t.bestFor)}<br><b>Avoid:</b> ${esc(t.avoidWhen)}</p><p><b>Entry:</b> ${esc(t.entryRule)}</p><p><b>Exit:</b> ${esc(t.exitRule)}</p><button class="primary" onclick="installTemplate('${t.id}')">Install pannu</button></div>`).join("");
}
function renderShots(){
  document.getElementById("screenshots").innerHTML=state.screenshots.map(s=>`<div class="entry"><img src="${s.dataUrl}" alt="chart screenshot"><p>${esc(s.lesson)}</p><p class="muted">${esc(s.date)}</p><button onclick="deleteShot(${s.id})">Delete</button></div>`).join("")||"<p class='muted'>Screenshot innum illa</p>";
}
function chatTime(){ return new Date().toLocaleTimeString("en-IN",{hour:"numeric",minute:"2-digit"}); }
function scrollChat(){ const box=document.getElementById("chatBox"); if(box) box.scrollTo({top:box.scrollHeight,behavior:"smooth"}); }
function renderChat(){
  const box=document.getElementById("chatBox"); if(!box) return;
  box.innerHTML=state.chat.map(m=>`
    <div class="msg-row ${m.role}">
      ${m.role==="bot"?`<span class="msg-avatar bot-av" aria-hidden="true">✦</span>`:""}
      <div class="msg ${m.role}">${esc(m.text)}${m.time?`<span class="msg-time">${esc(m.time)}</span>`:""}</div>
      ${m.role==="user"?`<span class="msg-avatar user-av" aria-hidden="true">A</span>`:""}
    </div>`).join("")||"<div class='chat-empty'><b>Vanakkam Ajai 👋</b><br>Kelvi kelu, illa mela irukura quick chip tap pannu.<br><span class='muted'>Example: V2 eppadi irukku?</span></div>";
  scrollChat();
}
window.quickAsk=q=>{ const input=document.getElementById("chatInput"); input.value=q; window.askBot(); };
function renderReplay(){
  const id=document.getElementById("replaySelect")?.value; const e=state.entries.find(x=>x.id==id);
  const out=document.getElementById("replayOut"); if(!out) return;
  if(!e){out.textContent="Replay panna entry illa";return;}
  const mistakes=[]; if(!e.ruleFollowed)mistakes.push("Rule follow pannala"); if(e.kind==="trade"&&!e.stopLoss)mistakes.push("Stop loss podala"); if(e.score!=null&&e.score<5&&e.kind==="trade")mistakes.push("Score 5-ku keela entry"); if(!mistakes.length)mistakes.push("Periya mistake theriyala");
  out.textContent=`${e.date} ${e.instrument} — ${strategyName(e.strategyId)}\nSignal ${e.signal}, score ${e.score??"—"}/6, price ${e.priceAtCheck??"—"}\nEntry ${e.entryPrice??"—"} → Exit ${e.exitPrice??"—"} (${e.exitReason||"—"})\nPaper P&L: ${entryPnl(e)!==null?money(entryPnl(e)):"closed trade illa"}\nMistake check: ${mistakes.join(", ")}\nLesson: ${e.notes}`;
}

window.setStatus=async(id,v)=>{state.strategies.find(s=>s.id==id).status=v;await saveState();};
window.cloneStrategy=async id=>{const s=state.strategies.find(x=>x.id==id);const c=structuredClone(s);c.id=Date.now();c.parentId=id;c.version=s.version+"-update";c.status="testing";state.strategies.push(c);await saveState();};
window.deleteStrategy=async id=>{if(!confirm("Strategy + entries delete pannava?"))return;state.strategies=state.strategies.filter(s=>s.id!=id);state.entries=state.entries.filter(e=>e.strategyId!=id);await saveState();};
window.editStrategy=async id=>{const s=state.strategies.find(x=>x.id==id);const entry=prompt("Entry rule",s.entryRule);if(entry===null)return;const exit=prompt("Exit rule",s.exitRule);if(exit===null)return;const notes=prompt("Notes",s.notes);s.entryRule=entry;s.exitRule=exit;if(notes!==null)s.notes=notes;await saveState();};
window.installTemplate=async tid=>{const t=state.templates.find(x=>x.id===tid);state.strategies.push({id:Date.now(),name:t.name,version:"V1",type:t.type,instruments:t.instruments,timeframe:t.timeframe,capital:50000,maxRisk:1000,targetR:t.targetR,maxQty:"1 lot = 65 units, SL max 15 pts (Rs 975), oru naal 1 trade",testGoalDays:40,status:"testing",source:"template",parentId:null,entryRule:t.entryRule,exitRule:t.exitRule,notes:`Best: ${t.bestFor}. Avoid: ${t.avoidWhen}`});await saveState();alert("Template install aachu");};
window.deleteEntry=async id=>{if(confirm("Entry delete pannava?")){state.entries=state.entries.filter(e=>e.id!=id);await saveState();}};
window.editEntry=async id=>{const e=state.entries.find(x=>x.id==id);const exit=prompt("Exit price",e.exitPrice??"");if(exit===null)return;const reason=prompt("Exit reason",e.exitReason||"");const lesson=prompt("Lesson / notes",e.notes||"");e.exitPrice=exit===""?null:parseFloat(exit);e.exitReason=reason||"";if(lesson!==null)e.notes=lesson;if(e.exitPrice!=null)e.kind="trade";await saveState();};
window.deleteBacktest=async id=>{state.backtests=state.backtests.filter(b=>b.id!=id);await saveState();};
window.deleteShot=async id=>{state.screenshots=state.screenshots.filter(s=>s.id!=id);await saveState();};

document.getElementById("entryForm").onsubmit=async ev=>{
  ev.preventDefault();
  state.entries.push({id:Date.now(),strategyId:+document.getElementById("eStrategy").value,date:document.getElementById("eDate").value,
    instrument:document.getElementById("eInstrument").value,kind:document.getElementById("eKind").value,signal:document.getElementById("eSignal").value,
    score:num("eScore"),priceAtCheck:num("ePrice"),entryPrice:num("eEntry"),entryTime:document.getElementById("eEntryTime").value,
    exitPrice:num("eExit"),exitTime:document.getElementById("eExitTime").value,exitReason:document.getElementById("eExitReason").value,
    stopLoss:num("eStop"),target:num("eTarget"),qty:num("eQty"),charges:num("eCharges")||0,marketCondition:document.getElementById("eMarket").value,
    emotion:document.getElementById("eEmotion").value,ruleFollowed:document.getElementById("eRule").value==="true",notes:document.getElementById("eNotes").value});
  await saveState(); ev.target.reset(); document.getElementById("eDate").value=new Date().toISOString().slice(0,10);
};
document.getElementById("strategyForm").onsubmit=async ev=>{
  ev.preventDefault();
  state.strategies.push({id:Date.now(),name:document.getElementById("sName").value,version:document.getElementById("sVersion").value,
    type:document.getElementById("sType").value,instruments:document.getElementById("sInstruments").value,timeframe:document.getElementById("sTimeframe").value,
    capital:num("sCapital")||50000,maxRisk:num("sMaxRisk")||1000,targetR:num("sTargetR")||2,maxQty:document.getElementById("sMaxQty").value,
    testGoalDays:num("sGoal")||40,status:"testing",source:"mine",parentId:null,entryRule:document.getElementById("sEntry").value,
    exitRule:document.getElementById("sExit").value,notes:document.getElementById("sNotes").value});
  await saveState(); ev.target.reset(); alert("Strategy install aachu");
};
window.addScreenshot=async()=>{
  const f=document.getElementById("shotFile").files[0]; if(!f){alert("Screenshot select pannu");return;}
  if(f.size>1500000){alert("Screenshot romba perusu. 1.5 MB-ku keela use pannu.");return;}
  const reader=new FileReader(); reader.onload=async()=>{state.screenshots.push({id:Date.now(),date:new Date().toISOString().slice(0,10),lesson:document.getElementById("shotLesson").value,dataUrl:reader.result});await saveState();}; reader.readAsDataURL(f);
};
window.runBacktest=async()=>{
  const lines=document.getElementById("btCsv").value.trim().split(/\n+/).map(l=>l.split(",").map(x=>x.trim())).filter(a=>a.length>=5&&!isNaN(parseFloat(a[1])));
  if(lines.length<3){alert("Minimum 3 day OHLC podu");return;}
  const rows=lines.map(a=>({date:a[0],open:+a[1],high:+a[2],low:+a[3],close:+a[4]}));
  let trades=0,wins=0,net=0,cum=0,peak=0,maxDD=0;
  for(let i=1;i<rows.length;i++){
    if(rows[i].high>rows[i-1].high){
      const entry=rows[i].open, stop=rows[i-1].low, risk=entry-stop; if(risk<=0) continue;
      const target=entry+2*risk; let exit=rows[i].close;
      if(rows[i].low<=stop) exit=stop; else if(rows[i].high>=target) exit=target;
      if(risk>15) continue; const qty=65; const pnl=(exit-entry)*qty; // NIFTY 50: SL max 15 pts, 1 lot 65 units, P/L points x 65
      trades++; if(pnl>0)wins++; net+=pnl; cum+=pnl; peak=Math.max(peak,cum); maxDD=Math.max(maxDD,peak-cum);
    }
  }
  state.backtests.unshift({id:Date.now(),strategyId:+document.getElementById("btStrategy").value,instrument:document.getElementById("btInstrument").value,
    trades,wins,winRate:trades?Math.round(wins/trades*100):0,netPnl:net,maxDD,
    assumption:"NIFTY 50 index points daily candle assumption: previous day high break, next open entry, previous low stop (SL max 15 pts, illana skip), 2R target, 1 lot 65 units, P/L points x 65. Intraday order exact theriyaadhu."});
  await saveState();
};
window.weeklyReview=async()=>{
  const lines=state.strategies.map(s=>{const st=statsFor(s.id);return `${s.name} ${s.version}: closed ${st.closed}, win rate ${st.winRate??"data illa"}%, net ${money(st.netPnl)}, health ${st.health}, verdict ${st.verdict}.`;});
  const text="Weekly AI Review\n"+lines.join("\n")+"\nData 10 closed trades-ku keela irundha final decision edukkaadha. Rule maatha munnadi Ajai approval venum.";
  document.getElementById("weeklyReviewOut").textContent=text;
  state.chat.push({role:"bot",text,time:chatTime()}); await saveState();
};
window.exportExcel=()=>{
  const rows=[["Date","Strategy","Instrument","Kind","Signal","Score","Price","Entry","Exit","SL","Target","Qty","Paper P&L","Market","Emotion","Rule","Notes"],
    ...state.entries.map(e=>[e.date,strategyName(e.strategyId),e.instrument,e.kind,e.signal,e.score,e.priceAtCheck,e.entryPrice,e.exitPrice,e.stopLoss,e.target,e.qty,entryPnl(e),e.marketCondition,e.emotion,e.ruleFollowed,e.notes])];
  const csv=rows.map(r=>r.map(x=>`"${String(x??"").replace(/"/g,'""')}"`).join(",")).join("\n");
  download(new Blob(["\ufeff"+csv],{type:"application/vnd.ms-excel"}),"algo-test-log.xls");
};
window.exportJson=()=>download(new Blob([JSON.stringify(state,null,2)],{type:"application/json"}),"algo-platform-backup.json");
function download(blob,name){const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=name;a.click();URL.revokeObjectURL(a.href);}

window.askBot=async()=>{
  const input=document.getElementById("chatInput"); const q=input.value.trim(); if(!q)return; input.value="";
  state.chat.push({role:"user",text:q,time:chatTime()});
  saveLocal(); renderChat();
  // Typing indicator (visual mattum, answer ready aana remove aagum)
  const box=document.getElementById("chatBox");
  const typing=document.createElement("div");
  typing.className="msg-row bot typing-row";
  typing.innerHTML=`<span class="msg-avatar bot-av" aria-hidden="true">✦</span><div class="msg bot typing"><span></span><span></span><span></span></div>`;
  box.appendChild(typing); scrollChat();
  await new Promise(r=>setTimeout(r,window.matchMedia("(prefers-reduced-motion: reduce)").matches?60:750));
  typing.remove();
  if(document.getElementById("botMode").value==="muse"){
    state.museQueue.push({id:Date.now(),question:q,status:"waiting",askedAt:new Date().toISOString()});
    state.chat.push({role:"bot",text:"Kelvi Muse live-connect queue-la sync aachu. Muse paathu answer save panna inga varum. Fast answer venum-na Fast AI Bot mode use pannu.",time:chatTime()});
  }else{
    const lines=state.strategies.map(s=>{const st=statsFor(s.id);return `${s.name} ${s.version}: ${st.closed} closed trades, net ${money(st.netPnl)}, health ${st.health}, ${st.verdict}.`;});
    state.chat.push({role:"bot",text:lines.join("\n")+"\nIppo data podhaadhu, strategy nalladhu kettadhunu final-aa solla mudiyaadhu. 40 trading days test continue pannu. Paper trade mattum.",time:chatTime()});
  }
  await saveState(); scrollChat();
};
window.clearChat=async()=>{state.chat=[];await saveState();};

// ---- Supabase sync: Postgres app_state + Auth + Realtime ----
async function initSync(){
  const box=document.getElementById("syncBox");
  const cfg=window.ALGO_CONFIG||{};
  if(!cfg.SUPABASE_URL||!cfg.SUPABASE_ANON_KEY){
    box.innerHTML=`<b>Local mode</b><br><span id="syncStatus">Supabase connect pannina ella device-layum sync aagum</span>`;
    return;
  }
  supabaseClient=window.supabase.createClient(cfg.SUPABASE_URL,cfg.SUPABASE_ANON_KEY);
  initLivePrices();
  const {data}=await supabaseClient.auth.getSession(); currentUser=data.session?.user||null;
  renderAuth();
  supabaseClient.auth.onAuthStateChange(async(_e,session)=>{currentUser=session?.user||null;renderAuth();if(currentUser)await pullRemote();});
  if(currentUser) await pullRemote();
}
function renderAuth(){
  const box=document.getElementById("syncBox");
  if(currentUser){
    box.innerHTML=`<b>${esc(currentUser.email)}</b><br><span id="syncStatus">Supabase connected</span> <button onclick="signOut()">Logout</button>`;
  }else{
    box.innerHTML=`<input id="authEmail" type="email" placeholder="Email"><input id="authPass" type="password" placeholder="Password">
      <button onclick="signIn()">Login</button><button onclick="signUp()">Account create</button><br><span id="syncStatus">Login panna sync aagum</span>`;
  }
}
window.signIn=async()=>{const {error}=await supabaseClient.auth.signInWithPassword({email:document.getElementById("authEmail").value,password:document.getElementById("authPass").value});if(error)alert(error.message);};
window.signUp=async()=>{const {error}=await supabaseClient.auth.signUp({email:document.getElementById("authEmail").value,password:document.getElementById("authPass").value});alert(error?error.message:"Account create aachu. Email confirm panna sollina confirm pannitu login pannu.");};
window.signOut=async()=>{await supabaseClient.auth.signOut();};
async function pullRemote(){
  const {data,error}=await supabaseClient.from("app_state").select("state").eq("user_id",currentUser.id).maybeSingle();
  if(error){setSync("Sync error: "+error.message);return;}
  if(data?.state){applyingRemote=true;state=migrateStrategies(data.state);saveLocal();renderAll();applyingRemote=false;setSync("Supabase data load aachu ✓");}
  else await saveState();
  supabaseClient.channel("app_state_"+currentUser.id)
    .on("postgres_changes",{event:"*",schema:"public",table:"app_state",filter:"user_id=eq."+currentUser.id},payload=>{
      if(payload.new?.state){applyingRemote=true;state=migrateStrategies(payload.new.state);saveLocal();renderAll();applyingRemote=false;setSync("Vera device update vandhuruchu ✓");}
    }).subscribe();
}

document.getElementById("eDate").value=new Date().toISOString().slice(0,10);
loadChartTicks();
renderChecklist(); renderAll(); initSync();
initTilt(); showPage();

/* V5 sidebar hide/show — left space waste fix */
window.toggleNav=function(){document.body.classList.toggle("nav-hidden");try{localStorage.setItem("algoNavHidden",document.body.classList.contains("nav-hidden")?"1":"0")}catch(e){}};
(function(){try{var saved=localStorage.getItem("algoNavHidden");if(saved==="1"||(saved===null&&window.innerWidth<=760))document.body.classList.add("nav-hidden")}catch(e){if(window.innerWidth<=760)document.body.classList.add("nav-hidden")}})();

/* Live prices: Groww Cloud script -> Supabase live_prices -> inga realtime */
/* livePriceMap file top-la declare panniyaachu */
function renderLiveTicker(){
  const el=document.getElementById("liveTickerBody"); if(!el) return;
  const order={NIFTY:0,NIFTYBEES:1,GOLDBEES:2};
  const rows=Object.values(livePriceMap).sort((a,b)=>(order[a.symbol]??9)-(order[b.symbol]??9)||a.symbol.localeCompare(b.symbol));
  if(!rows.length){el.textContent="Groww feed connect aagala — NIFTY 50 feed deploy aana inga second-second price varum";return;}
  let html=rows.map(r=>{
    const t=new Date(r.updated_at).toLocaleTimeString("en-IN",{hour12:false});
    return `<span class="lt-item"><b>${esc(symbolLabel(r.symbol))}</b> ₹${Number(r.price).toFixed(2)} <small>${t}</small></span>`;
  }).join("");
  if(!livePriceMap.NIFTY) html+=`<span class="lt-item"><b>NIFTY 50</b> feed wait — Edge Function deploy aana varum</span>`;
  el.innerHTML=html;
}
async function fetchLivePrices(){
  if(!supabaseClient) return;
  const {data,error}=await supabaseClient.from("live_prices").select("*");
  if(error||!data) return;
  data.forEach(r=>{livePriceMap[r.symbol]=r; recordTick(r);});
  renderLiveTicker(); if(typeof renderStrategyDetail==="function") renderStrategyDetail();
}
function initLivePrices(){
  fetchLivePrices();
  supabaseClient.channel("live_prices_feed")
    .on("postgres_changes",{event:"*",schema:"public",table:"live_prices"},payload=>{
      if(payload.new?.symbol){livePriceMap[payload.new.symbol]=payload.new;recordTick(payload.new);renderLiveTicker();}
    }).subscribe();
  setInterval(fetchLivePrices,5000);
}

/* ============================================================
   V14 LIVE CHART — Groww maari candlestick chart
   Data honesty: live_prices table-la latest price mattum dhaan
   irukku, history illa. Chart page open-la irukkum bodhu varum
   ticks vachu uruvaagum; innaiku ticks localStorage-la save
   aagum (refresh pannalum pogadhu). History invent pannaadhu,
   volume kaattaadhu (feed-la volume illa).
   ============================================================ */
/* chart state vars file top-la declare panniyaachu (TDZ avoid panna) */

function istDateStr(ts){
  return new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Kolkata",year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date(ts));
}
function istTimeStr(ts,secs){
  return new Date(ts).toLocaleTimeString("en-IN",{timeZone:"Asia/Kolkata",hour12:false,hour:"2-digit",minute:"2-digit",...(secs?{second:"2-digit"}:{})});
}
function tickStoreKey(sym){ return "algoTicks_"+istDateStr(Date.now())+"_"+sym; }
function loadChartTicks(){
  ["NIFTY","NIFTYBEES","GOLDBEES"].forEach(sym=>{
    try{
      const arr=JSON.parse(localStorage.getItem(tickStoreKey(sym))||"[]");
      if(Array.isArray(arr)) chartTicks[sym]=arr.filter(t=>Array.isArray(t)&&isFinite(t[0])&&isFinite(t[1])&&t[1]>0);
    }catch(e){ chartTicks[sym]=[]; }
    // pazhaya naal tick keys clean pannu (storage perusa aagaama)
    try{
      const today=tickStoreKey(sym);
      Object.keys(localStorage).filter(k=>k.startsWith("algoTicks_")&&k.endsWith("_"+sym)&&k!==today)
        .forEach(k=>localStorage.removeItem(k));
    }catch(e){}
  });
}
function saveChartTicks(){
  if(chartSaveTimer) return;
  chartSaveTimer=setTimeout(()=>{
    chartSaveTimer=null;
    ["NIFTY","NIFTYBEES","GOLDBEES"].forEach(sym=>{
      try{ localStorage.setItem(tickStoreKey(sym),JSON.stringify(chartTicks[sym].slice(-25000))); }catch(e){}
    });
  },1500);
}
function recordTick(row){
  if(!row||!chartTicks[row.symbol]) return;
  const price=Number(row.price), ts=new Date(row.updated_at).getTime();
  if(!isFinite(price)||price<=0||!isFinite(ts)) return;
  if(istDateStr(ts)!==istDateStr(Date.now())){ updateChartHead(); return; } // pazhaya naal last price — innaiku chart-la podaatha
  const arr=chartTicks[row.symbol], last=arr[arr.length-1];
  if(last&&ts<=last[0]){ updateChartHead(); return; }  // duplicate / pazhaya tick
  arr.push([ts,price]);
  if(arr.length>25000) arr.splice(0,arr.length-25000);
  saveChartTicks();
  updateChartHead();
  if(row.symbol===chartSymbol&&currentRoute()==="chart") queueChartDraw();
  if(currentRoute()==="strategies") queueChartDraw();
}
function queueChartDraw(){
  if(chartDrawQueued) return; chartDrawQueued=true;
  requestAnimationFrame(()=>{ chartDrawQueued=false;
    if(currentRoute()==="chart") drawLiveChart();
    if(currentRoute()==="strategies") drawStrategyChart();
  });
}
window.setChartSymbol=function(sym){
  chartSymbol=sym;
  ["NIFTY","NIFTYBEES","GOLDBEES"].forEach(s=>{const b=document.getElementById("chartSym"+s);if(b)b.classList.toggle("active",s===sym);});
  updateChartHead(); drawLiveChart();
};
window.setChartTf=function(min){
  chartTfMin=min;
  [1,5,15].forEach(m=>{const b=document.getElementById("chartTf"+m);if(b)b.classList.toggle("active",m===min);});
  drawLiveChart();
};
window.setChartType=function(t){
  chartType=t;
  const c=document.getElementById("chartTypeCandle"),l=document.getElementById("chartTypeLine");
  if(c)c.classList.toggle("active",t==="candle"); if(l)l.classList.toggle("active",t==="line");
  drawLiveChart();
};
function buildCandles(sym,tfMin){
  const bucketMs=tfMin*60000, map=new Map();
  for(const [ts,p] of chartTicks[sym]){
    const k=Math.floor(ts/bucketMs)*bucketMs;
    const c=map.get(k);
    if(!c) map.set(k,{t:k,o:p,h:p,l:p,c:p});
    else{ c.h=Math.max(c.h,p); c.l=Math.min(c.l,p); c.c=p; }
  }
  return [...map.values()].sort((a,b)=>a.t-b.t);
}
function chartOpenTrades(sym){
  try{
    return state.entries.filter(e=>e.kind==="trade"&&chartSymForInstrument(e.instrument)===sym&&e.entryPrice!=null&&e.exitPrice==null);
  }catch(e){ return []; }
}
function updateChartHead(){
  const nameEl=document.getElementById("chartSymbolName"); if(!nameEl) return;
  const row=livePriceMap[chartSymbol];
  const ticks=chartTicks[chartSymbol];
  nameEl.textContent=symbolLabel(chartSymbol);
  const priceEl=document.getElementById("chartPrice"), chEl=document.getElementById("chartChange"),
        stEl=document.getElementById("chartStatus"), ohEl=document.getElementById("chartOhlc"),
        cardsEl=document.getElementById("chartCards");
  const lastTick=ticks[ticks.length-1];
  const price=row?Number(row.price):(lastTick?lastTick[1]:null);
  if(priceEl) priceEl.textContent=price!=null?"₹"+price.toFixed(2):"₹—";
  if(chEl){
    if(ticks.length>1&&price!=null){
      const first=ticks[0][1], diff=price-first, pct=first?diff/first*100:0;
      chEl.textContent=(diff>=0?"▲ +":"▼ ")+diff.toFixed(2)+" ("+(diff>=0?"+":"")+pct.toFixed(2)+"%) innaiku first tick-la irundhu";
      chEl.className="chart-change "+(diff>=0?"pos":"neg");
    }else{ chEl.textContent=""; chEl.className="chart-change"; }
  }
  if(stEl){
    if(!row) stEl.textContent=ticks.length
      ? "⏸️ Last tick "+istTimeStr(ticks[ticks.length-1][0],true)+" IST • Feed wait — market time-la (9:15 AM – 3:30 PM) second-second price varum."
      : (chartSymbol==="NIFTY"
        ? "⏳ NIFTY 50 feed innum varala — updated Edge Function deploy aana apram live_prices-la NIFTY row varum. Adhu varaikkum fake price kaattala, wait pannu."
        : "⏳ Feed connect aagudhu… market time-la (9:15 AM – 3:30 PM) second-second price varum.");
    else{
      const ageSec=Math.max(0,Math.round((Date.now()-new Date(row.updated_at).getTime())/1000));
      stEl.textContent=ageSec<=20
        ? "🟢 LIVE • "+istTimeStr(new Date(row.updated_at).getTime(),true)+" IST • second-second update aagudhu"
        : "⏸️ Last price "+istTimeStr(new Date(row.updated_at).getTime(),true)+" IST ("+istDateStr(new Date(row.updated_at).getTime())+") • Market closed illa feed wait — pudhu candle varadhu";
    }
  }
  const candles=buildCandles(chartSymbol,chartTfMin);
  const lastC=candles[candles.length-1];
  if(ohEl){
    ohEl.innerHTML=lastC
      ? `<span>${chartTfMin}m candle <b>${istTimeStr(lastC.t)}</b></span><span>O <b>₹${lastC.o.toFixed(2)}</b></span><span>H <b class="pos">₹${lastC.h.toFixed(2)}</b></span><span>L <b class="neg">₹${lastC.l.toFixed(2)}</b></span><span>C <b>₹${lastC.c.toFixed(2)}</b></span>`
      : (chartSymbol==="NIFTY"&&!row
        ? "<span>NIFTY 50 tick innum varala — feed deploy aana apram candle start aagum.</span>"
        : "<span>Innaiku innum tick varala — market open aana candle start aagum.</span>");
  }
  if(cardsEl){
    const prices=ticks.map(t=>t[1]);
    const hi=prices.length?Math.max(...prices):null, lo=prices.length?Math.min(...prices):null;
    const open=chartOpenTrades(chartSymbol);
    cardsEl.innerHTML=[
      ["Innaiku high (ticks)",hi!=null?"₹"+hi.toFixed(2):"—"],
      ["Innaiku low (ticks)",lo!=null?"₹"+lo.toFixed(2):"—"],
      ["Ticks collect aachu",ticks.length+(ticks.length?" • "+istTimeStr(ticks[0][0])+" la irundhu":"")],
      ["Candles ("+chartTfMin+"m)",candles.length],
      ["Open paper trade",open.length?open.map(e=>strategyName(e.strategyId)+" entry ₹"+e.entryPrice).join(", "):"Illa"]
    ].map(([k,v])=>`<div class="card"><span>${k}</span><b>${esc(String(v))}</b></div>`).join("");
  }
}
function drawLiveChart(){
  const c=document.getElementById("liveChart"); if(!c) return;
  updateChartHead();
  const wrapW=c.clientWidth||c.parentElement?.clientWidth||0;
  if(wrapW<50) return; // page hidden — route open aana showPage thirumba draw pannum
  const dpr=Math.min(2,window.devicePixelRatio||1);
  const cssH=window.innerWidth<=760?300:380;
  c.style.height=cssH+"px";
  c.width=Math.round(wrapW*dpr); c.height=Math.round(cssH*dpr);
  const ctx=c.getContext("2d"); ctx.setTransform(dpr,0,0,dpr,0,0);
  const W=wrapW,H=cssH,padL=8,padR=64,padT=14,padB=26;
  const plotW=W-padL-padR, plotH=H-padT-padB;
  ctx.clearRect(0,0,W,H);
  const candles=buildCandles(chartSymbol,chartTfMin).slice(-90); // last 90 candles — phone-la clear-aa theriyum
  const legend=document.getElementById("chartLegend");
  const row=livePriceMap[chartSymbol];
  const lastPrice=row?Number(row.price):(candles.length?candles[candles.length-1].c:null);
  // open paper trade lines (entry / SL / target)
  const lines=[];
  chartOpenTrades(chartSymbol).forEach(e=>{
    lines.push({p:e.entryPrice,label:"Entry ₹"+Number(e.entryPrice).toFixed(2),color:"#ca8a04",dash:[6,4]});
    if(e.stopLoss!=null) lines.push({p:e.stopLoss,label:"SL ₹"+Number(e.stopLoss).toFixed(2),color:"#e11d48",dash:[3,4]});
    if(e.target!=null) lines.push({p:e.target,label:"Target ₹"+Number(e.target).toFixed(2),color:"#0d9488",dash:[3,4]});
  });
  if(legend){
    legend.innerHTML=(lines.length
      ? lines.map(l=>`<span class="cl-item"><span class="cl-line" style="background:${l.color}"></span>${esc(l.label)}</span>`).join("")
      : "<span class=\"muted\">Open paper trade illa — entry / SL / target line varadhu.</span>")
      +"<span class=\"cl-item\"><span class=\"cl-line\" style=\"background:#0d9488\"></span>Up candle</span><span class=\"cl-item\"><span class=\"cl-line\" style=\"background:#e11d48\"></span>Down candle</span>";
  }
  if(!candles.length){
    ctx.fillStyle="#5b6f74"; ctx.font="600 15px Inter,sans-serif"; ctx.textAlign="center";
    ctx.fillText("Innaiku innum live tick varala bro 📉",W/2,H/2-12);
    ctx.font="13px Inter,sans-serif";
    ctx.fillText(lastPrice!=null?"Last price ₹"+lastPrice.toFixed(2)+" • Market open aana (9:15 AM) candle start aagum":(chartSymbol==="NIFTY"&&!row?"NIFTY 50 feed deploy aana apram inga candle varum — fake data illa":"Market open aana (9:15 AM – 3:30 PM) inga candle varum"),W/2,H/2+14);
    ctx.textAlign="left";
    return;
  }
  let min=Math.min(...candles.map(x=>x.l)), max=Math.max(...candles.map(x=>x.h));
  lines.forEach(l=>{ if(l.p>min*0.97&&l.p<max*1.03){min=Math.min(min,l.p);max=Math.max(max,l.p);} });
  if(lastPrice!=null){min=Math.min(min,lastPrice);max=Math.max(max,lastPrice);}
  if(max-min<0.05){max+=0.05;min-=0.05;}
  const pad=(max-min)*0.08; max+=pad; min-=pad;
  const y=p=>padT+(max-p)/(max-min)*plotH;
  const n=candles.length, slot=plotW/Math.max(n,1);
  const x=i=>padL+slot*(i+0.5);
  // grid + price labels
  ctx.font="11px Inter,sans-serif";
  for(let g=0;g<=4;g++){
    const p=min+(max-min)*g/4, yy=y(p);
    ctx.strokeStyle="rgba(13,148,136,.13)"; ctx.lineWidth=1;
    ctx.beginPath(); ctx.moveTo(padL,yy); ctx.lineTo(padL+plotW,yy); ctx.stroke();
    ctx.fillStyle="#5b6f74"; ctx.fillText("₹"+p.toFixed(2),padL+plotW+7,yy+4);
  }
  // time labels (max ~6)
  ctx.fillStyle="#5b6f74";
  const step=Math.max(1,Math.ceil(n/6));
  let lastLblX=-999;
  candles.forEach((cd,i)=>{
    if(i%step!==0&&i!==n-1) return;
    const lx=Math.max(padL,Math.min(x(i)-14,padL+plotW-34));
    if(lx-lastLblX<44) return; // label overlap venaam
    lastLblX=lx; ctx.fillText(istTimeStr(cd.t),lx,H-8);
  });
  if(chartType==="line"){
    ctx.beginPath();
    candles.forEach((cd,i)=>{ i?ctx.lineTo(x(i),y(cd.c)):ctx.moveTo(x(i),y(cd.c)); });
    ctx.strokeStyle="#0d9488"; ctx.lineWidth=2.4; ctx.lineJoin="round"; ctx.stroke();
    ctx.lineTo(x(n-1),padT+plotH); ctx.lineTo(x(0),padT+plotH); ctx.closePath();
    ctx.fillStyle="rgba(20,184,166,.14)"; ctx.fill();
  }else{
    const bw=Math.max(2,Math.min(16,slot*0.62));
    candles.forEach((cd,i)=>{
      const up=cd.c>=cd.o, col=up?"#0d9488":"#e11d48", cx=x(i);
      ctx.strokeStyle=col; ctx.lineWidth=1.4;
      ctx.beginPath(); ctx.moveTo(cx,y(cd.h)); ctx.lineTo(cx,y(cd.l)); ctx.stroke();
      const top=y(Math.max(cd.o,cd.c)), bot=y(Math.min(cd.o,cd.c));
      ctx.fillStyle=col;
      ctx.fillRect(cx-bw/2,top,bw,Math.max(1.6,bot-top));
    });
  }
  // entry / SL / target lines
  lines.forEach(l=>{
    if(l.p<min||l.p>max) return;
    ctx.strokeStyle=l.color; ctx.lineWidth=1.4; ctx.setLineDash(l.dash);
    ctx.beginPath(); ctx.moveTo(padL,y(l.p)); ctx.lineTo(padL+plotW,y(l.p)); ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle=l.color; ctx.font="700 11px Inter,sans-serif";
    ctx.fillText(l.label,padL+6,y(l.p)-5);
    ctx.font="11px Inter,sans-serif";
  });
  // last price dashed line + tag
  if(lastPrice!=null&&lastPrice>=min&&lastPrice<=max){
    const yy=y(lastPrice);
    ctx.strokeStyle="#eab308"; ctx.lineWidth=1.6; ctx.setLineDash([7,5]);
    ctx.beginPath(); ctx.moveTo(padL,yy); ctx.lineTo(padL+plotW,yy); ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle="#eab308";
    const tag="₹"+lastPrice.toFixed(2);
    ctx.fillRect(padL+plotW+2,yy-10,58,20);
    ctx.fillStyle="#102a2e"; ctx.font="800 11.5px Inter,sans-serif";
    ctx.fillText(tag,padL+plotW+7,yy+4);
  }
}
loadChartTicks();
window.addEventListener("resize",()=>{ if(currentRoute()==="chart") queueChartDraw(); });
setInterval(()=>{ if(currentRoute()==="chart") updateChartHead(); },10000);
/* V14-LIVE-CHART */

/* ============================================================
   V16 STRATEGY DETAIL LIVE CHART
   Strategy click panna keezha live chart + enga apply aagudhu:
   ✅ Apply aayirukku  = past paper entry/exit markers + list
   📍 Ippo apply aagudhu = open paper trade entry/SL/target lines
   🎯 Apply aaga pogudhu = stored trigger level line (log notes-la
      irundha mattum) illa rule text. Level invent pannaadhu.
   Ella strategy-kkum default underlying NIFTY 50 chart (symbol NIFTY),
   NIFTYBEES/GOLDBEES switch-um irukku.
   ============================================================ */
window.setStratChartSymbol=function(sym){ stratChartSymbol=sym; drawStrategyChart(); };
function stratChartPick(s,open){
  const inst=String(s.instruments||"");
  const isOptions=/option|CE\/PE/i.test(inst);
  const sym=(stratChartSymbol&&chartTicks[stratChartSymbol])?stratChartSymbol:"NIFTY"; // default underlying NIFTY 50
  return {sym,isOptions,both:true};
}
function entryTs(e,timeField){
  const t=e[timeField]; if(!e.date||!t) return null;
  const ts=Date.parse(e.date+"T"+(t.length===5?t+":00":t)+"+05:30");
  return isFinite(ts)?ts:null;
}
function storedTriggerLevel(s,sym){
  // Latest signal/trade log notes-la "Level 289.75" nu stored irundha mattum edu
  const es=state.entries.filter(e=>e.strategyId==s.id&&chartSymForInstrument(e.instrument)===sym)
    .sort((a,b)=>(b.date+(b.entryTime||"")).localeCompare(a.date+(a.entryTime||"")));
  for(const e of es){
    const m=String(e.notes||"").match(/[Ll]evel\s*(?:=|:)?\s*₹?\s*([0-9]{2,5}(?:\.[0-9]{1,2})?)/);
    if(m){ const p=parseFloat(m[1]); if(isFinite(p)&&p>0) return {price:p,date:e.date}; }
  }
  return null;
}
function drawStrategyChart(){
  const c=document.getElementById("strategyChart"); if(!c) return;
  const s=state.strategies.find(x=>x.id==selectedStrategyId); if(!s) return;
  const es=state.entries.filter(e=>e.strategyId==s.id);
  const open=es.filter(e=>e.kind==="trade"&&e.entryPrice!=null&&e.exitPrice==null);
  const closed=es.filter(e=>entryPnl(e)!==null);
  const {sym,isOptions,both}=stratChartPick(s,open);
  const box=document.getElementById("stratChartBox");
  const row=livePriceMap[sym];
  const ticks=chartTicks[sym]||[];
  const lastPrice=row?Number(row.price):(ticks.length?ticks[ticks.length-1][1]:null);
  if(box){
    box.innerHTML=`<div class="chart-top strat-chart-top">
      <div class="chart-symbol-box">
        <div class="chart-symbol">${symbolLabel(sym)}${isOptions?" (underlying chart — options paper strategy)":""}</div>
        <div class="chart-price-row"><span class="chart-price strat-price">${lastPrice!=null?"₹"+lastPrice.toFixed(2):"₹—"}</span></div>
        <div class="chart-status">${row&&Date.now()-new Date(row.updated_at).getTime()<=20000?"🟢 LIVE • second-second update":(sym==="NIFTY"&&!row?"⏳ NIFTY 50 feed innum varala — Edge Function deploy aana varum, fake price illa":"⏸️ Last price • market closed / feed wait — pudhu candle varadhu")}</div>
      </div>
      <div class="seg" role="group" aria-label="Chart symbol">
        <button type="button" class="${sym==="NIFTY"?"active":""}" onclick="setStratChartSymbol('NIFTY')">NIFTY 50</button>
        <button type="button" class="${sym==="NIFTYBEES"?"active":""}" onclick="setStratChartSymbol('NIFTYBEES')">NIFTYBEES</button>
        <button type="button" class="${sym==="GOLDBEES"?"active":""}" onclick="setStratChartSymbol('GOLDBEES')">GOLDBEES</button>
      </div>
    </div>`;
  }
  // ---- Apply panel (moonru category-um text-la clear-aa) ----
  const trigger=storedTriggerLevel(s,sym);
  const pastHtml=closed.length?closed.slice(-5).reverse().map(e=>{
    const p=entryPnl(e);
    return `<div class="apply-row">✅ <b>Apply aayirukku:</b> ${esc(e.date)} ${esc(e.instrument)} entry ₹${e.entryPrice} ${esc(e.entryTime||"")} → exit ₹${e.exitPrice} ${esc(e.exitTime||"")} • <b class="${p>=0?"pos":"neg"}">${money(p)}</b></div>`;
  }).join(""):'<div class="apply-row">✅ <b>Apply aayirukku:</b> innum closed paper trade illa.</div>';
  const nowHtml=open.length?open.map(e=>
    `<div class="apply-row">📍 <b>Ippo apply aagudhu:</b> ${esc(e.instrument)} open paper trade — entry ₹${e.entryPrice}, SL ${e.stopLoss??"—"}, target ${e.target??"—"} (chart-la lines theriyum)</div>`
  ).join(""):'<div class="apply-row">📍 <b>Ippo apply aagudhu:</b> open paper trade illa — signal confirm aana dhaan entry.</div>';
  const nextHtml=trigger
    ? `<div class="apply-row">🎯 <b>Apply aaga pogudhu:</b> trigger level <b>₹${trigger.price.toFixed(2)}</b> (${esc(trigger.date)} check log-la stored) — chart-la dashed line. Price level mela hold + rule confirm aana dhaan paper entry.</div>`
    : `<div class="apply-row">🎯 <b>Apply aaga pogudhu — apply aagura idam:</b> ${esc(s.entryRule)}<br><span class="muted">Exact trigger price innum log-la stored illa, adhaala chart-la level line podaala (invent panna maattom). Daily check-la level varum bodhu inga theriyum.</span></div>`;
  const panel=document.getElementById("stratApplyPanel");
  if(panel) panel.innerHTML=`<div class="apply-panel">${pastHtml}${nowHtml}${nextHtml}</div>`;
  const legend=document.getElementById("stratChartLegend");
  if(legend) legend.innerHTML=
    `<span class="cl-item"><span class="cl-line" style="background:#2563eb"></span>✅ Apply aayirukku (entry/exit marker)</span>`+
    `<span class="cl-item"><span class="cl-line" style="background:#ca8a04"></span>📍 Ippo apply aagudhu (entry/SL/target)</span>`+
    `<span class="cl-item"><span class="cl-line" style="background:#9333ea"></span>🎯 Apply aaga pogudhu (trigger level)</span>`;
  // ---- Canvas ----
  const wrapW=c.clientWidth||c.parentElement?.clientWidth||0;
  if(wrapW<50) return;
  const dpr=Math.min(2,window.devicePixelRatio||1);
  const cssH=window.innerWidth<=760?280:340;
  c.style.height=cssH+"px";
  c.width=Math.round(wrapW*dpr); c.height=Math.round(cssH*dpr);
  const ctx=c.getContext("2d"); ctx.setTransform(dpr,0,0,dpr,0,0);
  const W=wrapW,H=cssH,padL=8,padR=64,padT=16,padB=26,plotW=W-padL-padR,plotH=H-padT-padB;
  ctx.clearRect(0,0,W,H);
  const candles=buildCandles(sym,1).slice(-90);
  if(!candles.length){
    ctx.fillStyle="#5b6f74"; ctx.font="600 15px Inter,sans-serif"; ctx.textAlign="center";
    ctx.fillText("Innaiku innum live tick varala 📉",W/2,H/2-10);
    ctx.font="13px Inter,sans-serif";
    ctx.fillText(sym==="NIFTY"&&!row?"NIFTY 50 feed deploy aana apram inga candle + apply markers varum":"Market open aana (9:15 AM) inga "+symbolLabel(sym)+" candle + apply markers varum",W/2,H/2+14);
    ctx.textAlign="left"; return;
  }
  const lines=[];
  open.filter(e=>chartSymForInstrument(e.instrument)===sym).forEach(e=>{
    lines.push({p:e.entryPrice,label:"Entry ₹"+Number(e.entryPrice).toFixed(2),color:"#ca8a04"});
    if(e.stopLoss!=null) lines.push({p:e.stopLoss,label:"SL ₹"+Number(e.stopLoss).toFixed(2),color:"#e11d48"});
    if(e.target!=null) lines.push({p:e.target,label:"Target ₹"+Number(e.target).toFixed(2),color:"#0d9488"});
  });
  if(trigger) lines.push({p:trigger.price,label:"🎯 Level ₹"+trigger.price.toFixed(2),color:"#9333ea"});
  let min=Math.min(...candles.map(x=>x.l)), max=Math.max(...candles.map(x=>x.h));
  lines.forEach(l=>{ if(l.p>min*0.97&&l.p<max*1.03){min=Math.min(min,l.p);max=Math.max(max,l.p);} });
  if(lastPrice!=null){min=Math.min(min,lastPrice);max=Math.max(max,lastPrice);}
  if(max-min<0.05){max+=0.05;min-=0.05;}
  const pad=(max-min)*0.09; max+=pad; min-=pad;
  const y=p=>padT+(max-p)/(max-min)*plotH;
  const n=candles.length, slot=plotW/Math.max(n,1), x=i=>padL+slot*(i+0.5);
  const t0=candles[0].t, t1=candles[n-1].t+60000;
  const xTs=ts=>padL+(ts-t0)/(t1-t0)*plotW;
  ctx.font="11px Inter,sans-serif";
  for(let g=0;g<=4;g++){
    const p=min+(max-min)*g/4, yy=y(p);
    ctx.strokeStyle="rgba(13,148,136,.13)"; ctx.beginPath(); ctx.moveTo(padL,yy); ctx.lineTo(padL+plotW,yy); ctx.stroke();
    ctx.fillStyle="#5b6f74"; ctx.fillText("₹"+p.toFixed(2),padL+plotW+7,yy+4);
  }
  let lastLblX=-999; const step=Math.max(1,Math.ceil(n/6));
  candles.forEach((cd,i)=>{
    if(i%step!==0&&i!==n-1) return;
    const lx=Math.max(padL,Math.min(x(i)-14,padL+plotW-34));
    if(lx-lastLblX<44) return; lastLblX=lx;
    ctx.fillStyle="#5b6f74"; ctx.fillText(istTimeStr(cd.t),lx,H-8);
  });
  const bw=Math.max(2,Math.min(16,slot*0.62));
  candles.forEach((cd,i)=>{
    const col=cd.c>=cd.o?"#0d9488":"#e11d48", cx=x(i);
    ctx.strokeStyle=col; ctx.lineWidth=1.4;
    ctx.beginPath(); ctx.moveTo(cx,y(cd.h)); ctx.lineTo(cx,y(cd.l)); ctx.stroke();
    ctx.fillStyle=col;
    ctx.fillRect(cx-bw/2,y(Math.max(cd.o,cd.c)),bw,Math.max(1.6,y(Math.min(cd.o,cd.c))-y(Math.max(cd.o,cd.c))));
  });
  lines.forEach(l=>{
    if(l.p<min||l.p>max) return;
    ctx.strokeStyle=l.color; ctx.lineWidth=1.5; ctx.setLineDash([6,4]);
    ctx.beginPath(); ctx.moveTo(padL,y(l.p)); ctx.lineTo(padL+plotW,y(l.p)); ctx.stroke(); ctx.setLineDash([]);
    ctx.fillStyle=l.color; ctx.font="700 11px Inter,sans-serif";
    ctx.fillText(l.label,padL+6,y(l.p)-5); ctx.font="11px Inter,sans-serif";
  });
  // past entry/exit markers (indha chart range + symbol-la irundha mattum)
  closed.filter(e=>chartSymForInstrument(e.instrument)===sym).forEach(e=>{
    const ets=entryTs(e,"entryTime"), xts=entryTs(e,"exitTime"), p=entryPnl(e);
    if(ets&&ets>=t0&&ets<=t1&&e.entryPrice>=min&&e.entryPrice<=max){
      const mx=xTs(ets), my=y(e.entryPrice);
      ctx.fillStyle="#2563eb"; ctx.beginPath();
      ctx.moveTo(mx,my+16); ctx.lineTo(mx-7,my+28); ctx.lineTo(mx+7,my+28); ctx.closePath(); ctx.fill();
      ctx.font="800 11px Inter,sans-serif"; ctx.fillText("Entry",mx-14,my+42);
    }
    if(xts&&xts>=t0&&xts<=t1&&e.exitPrice>=min&&e.exitPrice<=max){
      const mx=xTs(xts), my=y(e.exitPrice);
      ctx.fillStyle=p>=0?"#0d9488":"#e11d48"; ctx.beginPath();
      ctx.moveTo(mx,my-16); ctx.lineTo(mx-7,my-28); ctx.lineTo(mx+7,my-28); ctx.closePath(); ctx.fill();
      ctx.font="800 11px Inter,sans-serif";
      ctx.fillText("Exit "+money(p),Math.min(mx-20,padL+plotW-74),my-34);
    }
    ctx.font="11px Inter,sans-serif";
  });
  if(lastPrice!=null&&lastPrice>=min&&lastPrice<=max){
    const yy=y(lastPrice);
    ctx.strokeStyle="#eab308"; ctx.lineWidth=1.6; ctx.setLineDash([7,5]);
    ctx.beginPath(); ctx.moveTo(padL,yy); ctx.lineTo(padL+plotW,yy); ctx.stroke(); ctx.setLineDash([]);
    ctx.fillStyle="#eab308"; ctx.fillRect(padL+plotW+2,yy-10,58,20);
    ctx.fillStyle="#102a2e"; ctx.font="800 11.5px Inter,sans-serif";
    ctx.fillText("₹"+lastPrice.toFixed(2),padL+plotW+7,yy+4);
  }
}
/* V15-STRATEGY-CHART */

/* ============================================================
   V17 SECOND-SECOND ENGINE — Supabase paper_trades + engine status
   Engine (Edge Function) trigger hit aana paper entry podum,
   target/SL/3:15 close pannum. Website adha padichu kaattum.
   Table innum create aagala-na honest-aa setup pending-nu kaattum.
   ============================================================ */
let engineTradesCache=[];
function engineTime(iso){ return iso?new Date(iso).toLocaleTimeString("en-IN",{hour12:false}):"—"; }
async function fetchEngine(){
  const statusEl=document.getElementById("engineStatusBody");
  const tradesEl=document.getElementById("engineTrades");
  if(!supabaseClient){ if(statusEl)statusEl.textContent="⚪ Engine OFF — Supabase connect aagala"; return; }
  try{
    const today=new Date().toLocaleDateString("en-CA",{timeZone:"Asia/Kolkata"});
    const [dayRes,tradeRes]=await Promise.all([
      supabaseClient.from("engine_day_state").select("*").eq("trade_date",today).maybeSingle(),
      supabaseClient.from("paper_trades").select("*").order("entry_time",{ascending:false}).limit(50)
    ]);
    if(dayRes.error||tradeRes.error) throw (dayRes.error||tradeRes.error);
    const day=dayRes.data;
    if(statusEl){
      if(day&&day.last_tick_at){
        const ageSec=Math.round((Date.now()-new Date(day.last_tick_at).getTime())/1000);
        const on=ageSec<=120;
        statusEl.innerHTML=on
          ? `🟢 <b>Second-second engine ON</b> — NIFTY ${day.last_price??"—"} • last tick ${engineTime(day.last_tick_at)} (${ageSec}s munnadi) • level ${day.prev_day_high??"wait"}`
          : `🔴 <b>Engine OFF / tick varala</b> — last tick ${engineTime(day.last_tick_at)} (${ageSec}s munnadi). Market close illa deploy pending-aa irukkalaam.`;
      }else{
        statusEl.textContent="🔴 Engine OFF — inniki tick innum varala. SQL run + Edge Function deploy aana apram market hours-la ON aagum.";
      }
    }
    engineTradesCache=tradeRes.data||[];
    if(tradesEl){
      if(!engineTradesCache.length){
        tradesEl.innerHTML="<p class='muted'>Engine paper trade innum illa bro. Trigger hit aana odane inga varum.</p>";
      }else{
        tradesEl.innerHTML=`<div style="overflow-x:auto"><table class="trade-table"><tr><th>Date</th><th>Strategy</th><th>Entry</th><th>SL / Target</th><th>Status</th><th>Exit</th><th>P&amp;L</th></tr>`+
          engineTradesCache.map(t=>{
            const p=t.pnl==null?null:Number(t.pnl);
            return `<tr><td>${esc(t.trade_date)}</td><td><b>${esc(t.strategy_code)}</b> ${esc(t.strategy_name||"")}</td>`+
            `<td>${engineTime(t.entry_time)}<br>${Number(t.entry_price).toFixed(2)}</td>`+
            `<td>SL ${Number(t.sl_price).toFixed(2)}<br>T ${Number(t.target_price).toFixed(2)}</td>`+
            `<td>${t.status==="open"?"🟡 Open":"⚪ Closed"}</td>`+
            `<td>${t.exit_price!=null?engineTime(t.exit_time)+"<br>"+Number(t.exit_price).toFixed(2)+"<br>"+esc(t.exit_reason||""):"—"}</td>`+
            `<td class="${p==null?"":p>=0?"pos":"neg"}"><b>${p==null?"—":(p>=0?"✅ ":"❌ ")+money(p)}</b></td></tr>`;
          }).join("")+"</table></div>";
      }
    }
  }catch(err){
    if(statusEl)statusEl.textContent="🔴 Engine OFF — setup pending (engine-setup.sql run + swift-endpoint deploy pannanum).";
    if(tradesEl)tradesEl.innerHTML="<p class='muted'>Engine table innum create aagala. Setup mudinja apram trades inga varum.</p>";
  }
}
(function initEngine(){
  const start=()=>{ fetchEngine(); setInterval(fetchEngine,5000); };
  if(supabaseClient) start();
  else { let n=0; const iv=setInterval(()=>{ if(supabaseClient||++n>20){ clearInterval(iv); if(supabaseClient)start(); } },500); }
})();
