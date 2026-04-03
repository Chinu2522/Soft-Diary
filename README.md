# 🌸 Soft Diary — Envelope Expense Tracker

A beautiful, personal expense tracker built with Next.js 14 in the "Soft Diary" aesthetic — warm blush pinks, serif typography, and gentle animations.

## Features

- 🌷 **3 envelopes**: Food hopping, Parents, Transport
- 📖 **Diary view**: All transactions grouped by day
- 🎀 **Budget control**: Set monthly limits per envelope
- 🕳 **Lost money tracking**: Overspent amounts shown clearly
- 🌙 **Month reset**: End-of-month review and fresh start
- 💾 **localStorage persistence**: Data saved in browser

## Setup

```bash
# 1. Install dependencies
npm install

# 2. Run the dev server
npm run dev

# 3. Open in browser
http://localhost:3000
```

## Project Structure

```
soft-diary/
├── app/
│   ├── layout.tsx        # Root layout with Playfair Display + DM Sans fonts
│   ├── page.tsx          # Main app shell with tab navigation
│   └── globals.css       # All Soft Diary styles + CSS variables
├── components/
│   ├── EnvelopeCard.tsx  # Individual envelope with progress bar
│   ├── AddSpendModal.tsx # Slide-up sheet to add expenses
│   ├── DiaryPage.tsx     # Transaction history grouped by day
│   ├── BudgetPage.tsx    # Set monthly allocations
│   └── ResetBanner.tsx   # End-of-month review banner
└── lib/
    ├── types.ts          # TypeScript types + envelope config
    └── store.ts          # localStorage hook (useDiary)
```

## How the envelope system works

1. Set a monthly budget for each envelope (Food, Parents, Transport)
2. Every time you spend, tap **+** and deduct from the right envelope
3. At month end, whatever is unspent — or overspent — is simply **let go**
4. No rollover. No guilt. Start fresh every month. 🌸

## Customization

- **Change envelopes**: Edit `ENVELOPES` array in `lib/types.ts`
- **Change default budgets**: Edit `DEFAULT_ALLOCATIONS` in `lib/types.ts`
- **Change colors**: Edit CSS variables in `app/globals.css`
- **Add currency**: Replace `₹` with your symbol throughout

## Tech Stack

- **Next.js 14** (App Router)
- **TypeScript**
- **Google Fonts**: Playfair Display + DM Sans
- **localStorage** for data persistence
- No external UI libraries — pure CSS
