# Wallet App Test Task

Mobile-first wallet app implemented with React + TypeScript

## Tech Stack

- React 19
- TypeScript
- Vite
- FontAwesome (`@fortawesome/*`)
- JSON-based test data source

## Run Locally

```bash
npm install
npm run dev
```

Production build:

```bash
npm run build
```

Quality checks:

```bash
npx tsc -b
npm run lint
```

## Implemented Requirements

- Two screens:
  - `TransactionsList`
  - `TransactionDetail`
- Mobile-only layout and interaction style
- Test data loaded from JSON (`src/data/transactions.json`)
- FontAwesome icons used for transaction logos/actions
- Card summary blocks:
  - Maximum card limit `$1500`
  - Random card balance
  - Available limit = max limit - balance
- "No Payment Due" block
- Daily points block using seasonal recurrence formula
- Latest transactions list showing 10 transactions
- Required transaction properties rendered:
  - Type (`Payment` / `Credit`)
  - Amount with `+` prefix for `Payment`
  - Name
  - Description
  - Date formatting:
    - weekday name for last 7 days
    - numeric date for older entries
  - Pending handling (`Pending - ...`)
  - Authorized user handling (`Name - Date`)
  - Icon with dark random-style background and FontAwesome symbol
- Transaction detail screen opens on tap and shows full record details

## Screenshots

Reference screenshots provided in workspace root:

- `Screenshot 2026-04-10 011622.png`
- `Screenshot 2026-04-10 011646.png`

## Key Files

- `src/App.tsx` - app logic + two-screen flow + formatting + points calculation
- `src/App.css` - mobile UI styles
- `src/data/transactions.json` - transaction dataset
- `src/main.tsx` - app bootstrap
