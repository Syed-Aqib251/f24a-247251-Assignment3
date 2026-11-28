# Assignment 3 - Inventory Tracker

Syed Aqib - F24A-247251
Full Stack Development Lab, Air University, Kharian Campus

## Run locally

```sh
npm install
npm run dev
```

Create a production build with `npm run build` and preview it with `npm run preview`.

## Assignment behavior

The implementation is self-contained in `src/App.jsx`. It uses `useState` for the rows, an effect with `[rows]` to update the count and total, and a separate effect with `[]` to set the banner to `Open` when the page opens.

The final roll digit is 1, so the initial quantity is **10 + 1 = 11**.

| Action | Rows | Summary | Banner |
| --- | --- | --- | --- |
| Open the page | Pen 11 | Count 1 Total 11 | Open |
| Add Clip with 8 | Pen 11, Clip 8 | Count 2 Total 19 | Open |
| Then add Pen with 2 | Pen 13, Clip 8 | Count 2 Total 21 | Open |
| Add with an empty item | Unchanged | Count 2 Total 21 | Open |
| Add Eraser with two | Unchanged | Count 2 Total 21 | Open |

Item names are trimmed; matching ignores capitalization. Invalid or empty quantities are rejected, as are nonpositive values and fractions. Invalid submissions show a validation message without changing the inventory, summary, or banner.

## Submission

Submit **SyedAqib-F24A-247251.zip** only. It contains just `App.jsx`; it contains no `node_modules` or `.git` directory. The other repository files let this project run in Vite.
