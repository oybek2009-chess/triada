# TRIADA / Streetwear UZ

[Open TRIADA](https://oybek2009-chess.github.io/triada/) · [Studio](https://oybek2009-chess.github.io/triada/#look/TR-0002,TR-0018,TR-0076) · [Offers](https://oybek2009-chess.github.io/triada/#sale) · [Shipping](https://oybek2009-chess.github.io/triada/#cargo)

A static streetwear catalog for Uzbekistan. Russian is the default language, with Uzbek and English available from the header.

- Search by name, category or product code. Press `/` to search, then use the arrow keys and Enter.
- Compare up to three products or build a look around a fixed piece and a budget.
- Save looks, share product photos and keep different sizes of a product in separate cart rows.
- Review the Telegram draft before sending. Shipping is confirmed after weighing and excluded from the product subtotal.

The public sale filter uses offers from the [source channel](https://t.me/tripppa). The [hoodie pricing preview](https://oybek2009-chess.github.io/triada/?preview=sale#catalog) illustrates 20% and 30% layouts. Its reference prices are examples. Cart totals always use catalog prices.

## Run locally

Serve this directory with `python3 -m http.server 3000` and open [localhost](http://localhost:3000/). No build step is required. The service worker caches the app and viewed product images. Cart contents, recent searches, saved looks and favorites are stored in the current browser.
