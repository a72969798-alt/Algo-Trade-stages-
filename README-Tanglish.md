# Algo Strategy Test Platform — External Website

Idhu Muse platform-oda adhe features-oda website version. Paper trade mattum, live order illa.

## Enna ellaam irukku
- Dashboard + strategy leaderboard + health score + verdict
- V1, V2 strategies + 18 Dec 2026 signal checks (adhe data)
- Innaiku Check 6-point score, risk calculator, kill switch, time suggestion
- Strategies: status, clone pudhu version, rules edit, delete
- Analysis: cumulative P&L chart, drawdown, signal funnel, reject reasons, time/weekday/market/emotion analysis
- Backtest (daily OHLC CSV), weekly AI review, trade replay + mistake check
- Test Log: entry add/edit/delete, Excel export, JSON backup
- Screenshot journal
- Install: 4 ready templates + custom strategy
- AI Bot: Fast mode (website data answer) + Muse live-connect queue
  (Muse answer save panna dhaan varum; website-la Muse API key illa)

## Colors (yen indha colors)
- Deep navy background: trading dashboard professional look, kannukku strain kammi
- Indigo/violet primary buttons: attractive, premium feel
- Teal-mint green: profit / success / signal yes
- Coral pink-red: loss / danger / kill switch
- Sky blue numbers: mukkiyamana values clear-aa theriyum
- Soft blue-grey text: dark background-la easy-aa padikka

## Sync architecture — Supabase yen?
Supabase = Postgres database + login (Auth) + realtime update, free tier irukku.
- Ella device-layum same login panna same data varum
- Oru device-la change panna, realtime-la matha device-layum update aagum
- Row Level Security: un data unakku mattum dhaan theriyum
- Firebase vida SQL data clear, future-la strategy/entry separate tables-aa pirikka easy

Ippo data `app_state` table-la oru JSON-aa save aagudhu. Idhu simple, ella features-um sync aagum.
Screenshot perusa irundha JSON perusaagum, adhaala 1.5 MB limit vachirukken.

## Local-aa test panna
```
cd ~/workspace/algo-website
python3 -m http.server 8000
```
Browser-la http://localhost:8000 open pannu. Supabase config illaama local mode-la work aagum (andha device mattum).

## Live website aakka Ajai panna vendiyadhu (approval apram dhaan)
1. **Supabase account** create panni pudhu project create pannanum (free).
2. Supabase SQL Editor-la `supabase-setup.sql` run pannanum.
3. Project Settings → API-la irundhu **Project URL** + **anon public key** eduthu `config.js`-la podanum.
   (Anon key public dhaan, safe. Service-role key eppovum website-la poda koodadhu.)
4. Website files-a hosting-la podanum: **GitHub Pages** (free, Ajai-ku already GitHub irukku) illa Netlify / Vercel free.
5. Vandha website link-a endha phone/laptop/college PC-layum open panni, email+password login panna data sync aagum.

Password, OTP, broker details chat-la anuppa koodadhu. Account create Ajai dhaan pannanum.

## Muse automatic update eppadi?
Muse scheduled checks ippo Muse platform-la log panudhu. Website live aana apram,
Muse-ku Supabase access setup panna (secure-aa), adhe log website-layum sync panna mudiyum.
Adhu next step, ippo set pannala.
