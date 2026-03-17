# SmartInvest – AngularJS Single Page Application

SmartInvest is a beginner-friendly **Single Page Application (SPA)** built with **HTML, CSS, and AngularJS 1.x**.  
It demonstrates how to create a clean, modern investment dashboard using only front‑end technologies and static data (no backend).

> Educational demo only – not real financial advice or live market data.

---

## Features

- **SPA Navigation**
  - `Home`, `Stocks`, `Mutual Funds`, and `Comparison` views using AngularJS `ngRoute`.

- **High Return Stocks**
  - Dashboard card with **top high‑return stocks** (name, price, sector, 1‑year return).
  - Dedicated `Stocks` page with:
    - Search by name/sector.
    - Filter by **sector** and **risk level**.
    - Sorting (e.g. **highest 1‑year or 3‑year return first**).
    - Simple visual performance bars.

- **Top Mutual Funds**
  - Dashboard card with **top mutual funds** (category, NAV, 3‑year return).
  - Dedicated `Mutual Funds` page with:
    - Search by name/category.
    - Filter by **category** and **risk level**.
    - Sorting by 1‑year / 3‑year return or NAV.
    - Visual performance bars.

- **Stocks vs Mutual Funds Comparison**
  - Choose **one stock** and **one mutual fund**.
  - Side‑by‑side comparison of:
    - 1‑year and 3‑year returns
    - Risk level
    - Suggested investment horizon
  - Simple bar‑style chart for 3‑year return comparison.
  - **Dynamic “Best Option” highlight** based on 3‑year return and lower risk (bonus requirement).

- **UI / UX**
  - Modern **card‑based layout** with hover effects.
  - Dark theme with accent colors for performance.
  - **Responsive design** (works on desktop, tablet, and mobile).

---

## Tech Stack

- **HTML5** – structure and AngularJS templates.
- **CSS3** – custom styling (no framework), modern cards and responsive grid.
- **AngularJS 1.x**
  - `ngRoute` for SPA routing.
  - Controllers for each view (`Home`, `Stocks`, `Funds`, `Compare`).
  - Static JSON‑like arrays for dummy data.

No backend, database, or build tools are required.

---

## Project Structure

- `index.html` – main HTML file and AngularJS template container (`ng-view`).
- `app.js` – AngularJS module, routing configuration, controllers, and dummy data arrays:
  - `STOCKS` – high‑return stock list.
  - `FUNDS` – mutual fund list.
- `styles.css` – global styles, layout, cards, tables, and performance bars.

---

## How to Run

1. Make sure the project files are in a single folder (e.g. `c:\Users\Acer\Desktop\ajs`).
2. Open a terminal in that folder.
3. Start a simple static HTTP server (for example, with Python 3):

   ```bash
   python -m http.server 8080
   ```

4. Open your browser and go to:

   ```text
   http://localhost:8080
   ```

5. Click through the navigation:
   - **Home** – overview dashboard + highlighted “best” investment.
   - **Stocks** – detailed stock list with filters and sorting.
   - **Mutual Funds** – detailed fund list with filters and sorting.
   - **Comparison** – pick a stock and a fund, view comparison and best option suggestion.

---

## Customization Tips

- **Change dummy data**
  - Edit the `STOCKS` and `FUNDS` arrays in `app.js` to add/remove instruments or adjust returns, risk levels, and descriptions.

- **Tweak “best investment” logic**
  - In the `Home` and `Compare` controllers inside `app.js`, you can modify how the app evaluates the “best” option (e.g., prioritize lower risk more heavily, or use 1‑year returns instead of 3‑year).

- **Adjust the UI theme**
  - Update colors, spacing, and hover effects in `styles.css` to match your branding or preferences.

---

## Notes

- The project is intentionally **simple and beginner‑friendly**, focusing on:
  - AngularJS routing and controllers
  - Data binding and filters
  - Basic interactive UI patterns (search, filter, sort, compare)
- Real investment decisions require much deeper research, live data, and professional advice. This app is for learning front‑end concepts only.

