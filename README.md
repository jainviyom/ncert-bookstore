# NCERT Bookstore (demo app)

Select a class + subject per the CBSE/NCERT curriculum, browse chapter PDFs, add to cart, and place an order via a mock checkout.

## Important caveat about catalog data

`server/src/data/catalog.json` was seeded from general knowledge of NCERT's textbook structure and its known PDF URL convention (`https://ncert.nic.in/textbook/pdf/<bookcode><chapterNN>.pdf`), **not** verified live against ncert.nic.in (no network access was available while building this). Every chapter is marked `"verified": false` and the UI flags this next to each chapter. NCERT has revised several class curricula since 2023 (NCF 2023 rollout), so titles/codes/links may be outdated. Before relying on this for real use: open `https://ncert.nic.in/textbook.php`, confirm each class/subject's current chapter list and PDF links, update `catalog.json` accordingly, and flip `verified` to `true`.

Demo prices (`mockPrice`) are fictional — real NCERT PDFs are free.

## Stack

- Backend: Node.js + Express + SQLite (`better-sqlite3`), no external DB server needed.
- Frontend: React + Vite + react-router-dom.
- No auth: the client generates a random session id (`x-session-id` header) so each browser gets its own cart/orders.

## Run

```
npm install
npm run dev
```

This starts the API on `http://localhost:5050` and the frontend on `http://localhost:5173` (which proxies `/api` to the backend).

## Manual verification flow

1. Open `http://localhost:5173`.
2. Pick Class 10 → Mathematics → View Book.
3. Add a couple of chapters and the "Add Full Book" button to the cart; confirm the header cart badge updates.
4. Go to Cart, change a quantity, remove an item, confirm the subtotal updates.
5. Proceed to Checkout, submit an invalid card (e.g. short card number) and confirm it's rejected, then submit a valid mock card (e.g. `4111111111111111`, `12/28`, `123`).
6. Confirm you land on the Order Confirmation page with the correct items/total, and that the order shows up under "My Orders".

## API smoke tests

```
curl localhost:5050/api/health
curl localhost:5050/api/classes
curl localhost:5050/api/classes/10/subjects
curl localhost:5050/api/catalog/10/mathematics
curl -H 'x-session-id: t1' -H 'Content-Type: application/json' -X POST localhost:5050/api/cart/items -d '{"bookCode":"jemh1","chapterNumber":1}'
curl -H 'x-session-id: t1' localhost:5050/api/cart
curl -H 'x-session-id: t1' -H 'Content-Type: application/json' -X POST localhost:5050/api/checkout -d '{"payment":{"cardName":"Jane Doe","cardNumber":"4111111111111111","expiry":"12/28","cvv":"123"}}'
curl -H 'x-session-id: t1' localhost:5050/api/orders
```
