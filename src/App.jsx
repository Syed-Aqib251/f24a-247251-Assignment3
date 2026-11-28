import { useEffect, useState } from 'react';

// F24A-247251 ends in 1, so the starting quantity is 10 + 1.
const STARTING_QUANTITY = 10 + (247251 % 10);

export default function App() {
  const [rows, setRows] = useState([
    { item: 'Pen', quantity: STARTING_QUANTITY },
  ]);
  const [item, setItem] = useState('');
  const [quantity, setQuantity] = useState('');
  const [summary, setSummary] = useState({ count: 1, total: STARTING_QUANTITY });
  const [banner, setBanner] = useState('');
  const [error, setError] = useState('');

  // Recalculate the displayed count and total whenever the rows change.
  useEffect(() => {
    setSummary({
      count: rows.length,
      total: rows.reduce((sum, row) => sum + row.quantity, 0),
    });
  }, [rows]);

  // Set the banner only when this component opens.
  useEffect(() => {
    setBanner('Open');
  }, []);

  function handleAdd(event) {
    event.preventDefault();
    const name = item.trim();
    const amount = Number(quantity.trim());

    if (!name) {
      setError('Enter an item name.');
      return;
    }

    if (!quantity.trim() || !Number.isSafeInteger(amount) || amount <= 0) {
      setError('Enter a positive whole number for the quantity.');
      return;
    }

    const currentTotal = rows.reduce((sum, row) => sum + row.quantity, 0);
    if (!Number.isSafeInteger(currentTotal + amount)) {
      setError('That quantity is too large. Enter a smaller number.');
      return;
    }

    setRows((currentRows) => {
      const exists = currentRows.some(
        (row) => row.item.toLowerCase() === name.toLowerCase(),
      );

      if (exists) {
        return currentRows.map((row) =>
          row.item.toLowerCase() === name.toLowerCase()
            ? { ...row, quantity: row.quantity + amount }
            : row,
        );
      }

      return [...currentRows, { item: name, quantity: amount }];
    });

    setItem('');
    setQuantity('');
    setError('');
  }

  return (
    <>
      <style>{`
        * { box-sizing: border-box; }
        body { margin: 0; background: #f4f7f8; color: #1c3038; font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; }
        button, input { font: inherit; }
        .inventory-shell { min-height: 100vh; display: grid; place-items: center; padding: 32px 20px; }
        .inventory-card { width: min(100%, 660px); background: white; border: 1px solid #dce5e8; border-radius: 20px; box-shadow: 0 16px 48px #19313b0a; overflow: hidden; }
        .inventory-header { padding: 30px 32px 26px; border-bottom: 1px solid #e6edef; }
        .inventory-topline { display: flex; justify-content: space-between; align-items: center; gap: 16px; margin-bottom: 14px; }
        .inventory-eyebrow { color: #627780; font-size: 12px; font-weight: 700; letter-spacing: .13em; text-transform: uppercase; }
        .inventory-banner { color: #14654f; background: #e8f6ef; border: 1px solid #cee9db; border-radius: 100px; padding: 5px 13px; font-size: 13px; font-weight: 650; }
        .inventory-card h1 { font-size: clamp(26px, 5vw, 32px); line-height: 1.2; letter-spacing: -.035em; margin: 0 0 10px; }
        .inventory-description { margin: 0; color: #647780; line-height: 1.6; font-size: 14px; }
        .inventory-content { padding: 26px 32px 30px; }
        .inventory-form { display: grid; grid-template-columns: minmax(0, 1fr) 125px auto; align-items: end; gap: 12px; }
        .inventory-field { display: grid; gap: 8px; font-size: 13px; font-weight: 650; }
        .inventory-field input { min-width: 0; width: 100%; border: 1px solid #cbd8dd; border-radius: 9px; padding: 11px 12px; color: #1c3038; background: white; font-weight: 400; }
        .inventory-field input::placeholder { color: #899aa1; }
        .inventory-field input:focus { border-color: #167363; outline: 3px solid #16736320; }
        .inventory-add { border: 0; border-radius: 9px; background: #176b5a; color: white; padding: 12px 22px; cursor: pointer; font-weight: 650; }
        .inventory-add:hover { background: #105345; }
        .inventory-add:focus-visible { outline: 3px solid #76beae; outline-offset: 3px; }
        .inventory-feedback { min-height: 38px; padding-top: 9px; color: #a4332c; font-size: 12px; line-height: 1.5; }
        .inventory-table { border-collapse: collapse; width: 100%; text-align: left; font-size: 14px; }
        .inventory-table th { padding: 12px 16px; background: #f3f7f7; color: #647780; font-size: 11px; text-transform: uppercase; letter-spacing: .08em; font-weight: 650; }
        .inventory-table td { padding: 17px 16px; border-bottom: 1px solid #e6edef; overflow-wrap: anywhere; }
        .inventory-table th:last-child, .inventory-table td:last-child { text-align: right; width: 110px; font-variant-numeric: tabular-nums; }
        .inventory-summary { margin: 22px 0 0; padding: 16px; border: 1px solid #dce8e5; border-radius: 10px; background: #f3f9f6; color: #205747; font-size: 16px; font-weight: 700; font-variant-numeric: tabular-nums; }
        .inventory-footer { padding: 17px 32px; background: #fafcfc; border-top: 1px solid #e6edef; color: #75868d; font-size: 11px; line-height: 1.6; }
        @media (max-width: 480px) {
          .inventory-shell { padding: 20px 12px; }
          .inventory-header, .inventory-content { padding: 24px 20px; }
          .inventory-form { grid-template-columns: minmax(0, 1fr) 100px; }
          .inventory-add { grid-column: 1 / -1; }
          .inventory-footer { padding: 16px 20px; }
        }
      `}</style>

      <main className="inventory-shell">
        <section className="inventory-card" aria-labelledby="inventory-title">
          <header className="inventory-header">
            <div className="inventory-topline">
              <span className="inventory-eyebrow">Full Stack Lab / 03</span>
              <span className="inventory-banner" aria-label="Banner">{banner}</span>
            </div>
            <h1 id="inventory-title">Inventory tracker</h1>
            <p className="inventory-description">
              Add an item and its quantity. Adding an existing item updates its row.
            </p>
          </header>

          <div className="inventory-content">
            <form className="inventory-form" onSubmit={handleAdd} noValidate>
              <label className="inventory-field" htmlFor="item">
                Item
                <input id="item" value={item} onChange={(event) => setItem(event.target.value)} placeholder="e.g. Clip" autoComplete="off" />
              </label>
              <label className="inventory-field" htmlFor="quantity">
                Quantity
                <input id="quantity" type="text" inputMode="numeric" value={quantity} onChange={(event) => setQuantity(event.target.value)} placeholder="e.g. 8" autoComplete="off" />
              </label>
              <button className="inventory-add" type="submit">Add</button>
            </form>

            <div className="inventory-feedback" role="alert">{error}</div>

            <table className="inventory-table" aria-label="Inventory items">
              <thead><tr><th scope="col">Item</th><th scope="col">Quantity</th></tr></thead>
              <tbody>
                {rows.map((row) => (
                  <tr key={row.item}><td>{row.item}</td><td>{row.quantity}</td></tr>
                ))}
              </tbody>
            </table>

            <p className="inventory-summary" role="status" aria-live="polite">
              Count {summary.count} Total {summary.total}
            </p>
          </div>

          <footer className="inventory-footer">
            Syed Aqib / F24A-247251 / Initial quantity: {STARTING_QUANTITY}
          </footer>
        </section>
      </main>
    </>
  );
}
