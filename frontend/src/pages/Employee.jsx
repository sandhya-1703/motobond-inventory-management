
import { useEffect, useState } from "react";
import { api } from "../services/api";

function Employee() {
  const [products, setProducts] = useState([]);
  const [rolls, setRolls] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [vendors, setVendors] = useState([]);

  const [receiveForm, setReceiveForm] = useState({
  productId: "",
  vendorId: "",
  numberOfRolls: 1,
  lengthPerRoll: "",
  purchaseReference: "",
  notes: ""
});
  const [cutForm, setCutForm] = useState({
  rollId: "",
  cutLength: "",
  reference: "",
  notes: ""
});
const [adjustForm, setAdjustForm] = useState({
  rollId: "",
  adjustmentLength: "",
  reference: "",
  notes: ""
});

const [adjustMessage, setAdjustMessage] = useState("");
const [adjustError, setAdjustError] = useState("");
const [damageForm, setDamageForm] = useState({
  rollId: "",
  reference: "",
  notes: ""
});

const [damageMessage, setDamageMessage] = useState("");
const [damageError, setDamageError] = useState("");

const [cutMessage, setCutMessage] = useState("");
const [cutError, setCutError] = useState("");

const [receiveMessage, setReceiveMessage] = useState("");
const [receiveError, setReceiveError] = useState("");
const [history, setHistory] = useState([]);

  useEffect(() => {
    loadInventory();
  }, []);

  async function loadInventory() {
    try {
      setLoading(true);
      setError("");

      const [productResult, rollResult] = await Promise.all([
        api.getProducts(),
        api.getRolls()
      ]);

      const productData = productResult.data;
      const rollData = rollResult.data;
      const vendorResult = await api.getVendors();

      const vendorData = vendorResult.data;
      const historyResult = await api.getHistory();

     const historyData = historyResult.data;

setHistory(
  Array.isArray(historyData)
    ? historyData
    : historyData?.history || []
);

      setVendors(
          Array.isArray(vendorData)
          ? vendorData
          : vendorData?.vendors || []
        );

      setProducts(
        Array.isArray(productData)
          ? productData
          : productData?.products || []
      );

      setRolls(
        Array.isArray(rollData)
          ? rollData
          : rollData?.rolls || []
      );
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

async function handleReceiveStock(e) {
  e.preventDefault();

  setReceiveMessage("");
  setReceiveError("");

  try {
    const result = await api.receiveStock({
      ...receiveForm,
      numberOfRolls: Number(receiveForm.numberOfRolls),
      lengthPerRoll: Number(receiveForm.lengthPerRoll)
    });

    setReceiveMessage(result.message || "Stock received successfully!");

    setReceiveForm({
      productId: "",
      vendorId: "",
      numberOfRolls: 1,
      lengthPerRoll: "",
      purchaseReference: "",
      notes: ""
    });

    await loadInventory();
  } catch (err) {
    setReceiveError(err.message);
  }
}
async function handleCutStock(e) {
  e.preventDefault();

  setCutMessage("");
  setCutError("");

  try {
    const result = await api.cutStock({
      ...cutForm,
      cutLength: Number(cutForm.cutLength)
    });

    setCutMessage(result.message || "Material cut successfully!");

    setCutForm({
      rollId: "",
      cutLength: "",
      reference: "",
      notes: ""
    });

    await loadInventory();
  } catch (err) {
    setCutError(err.message);
  }
}
async function handleAdjustStock(e) {
  e.preventDefault();

  setAdjustMessage("");
  setAdjustError("");

  try {
    const result = await api.adjustStock({
      ...adjustForm,
      adjustmentLength: Number(adjustForm.adjustmentLength)
    });

    setAdjustMessage(result.message || "Stock adjusted successfully!");

    setAdjustForm({
      rollId: "",
      adjustmentLength: "",
      reference: "",
      notes: ""
    });

    await loadInventory();
  } catch (err) {
    setAdjustError(err.message);
  }
}
async function handleDamageStock(e) {
  e.preventDefault();

  setDamageMessage("");
  setDamageError("");

  try {
    const result = await api.damageStock({
      ...damageForm
    });

    setDamageMessage(
      result.message || "Roll marked as damaged successfully!"
    );

    setDamageForm({
      rollId: "",
      reference: "",
      notes: ""
    });

    await loadInventory();
  } catch (err) {
    setDamageError(err.message);
  }
}


  const filteredProducts = products.filter((product) =>
    `${product.name} ${product.sku}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const availableRolls = rolls.filter(
    (roll) => roll.status === "AVAILABLE"
  );

  return (
    <div className="employee-page">
      <header className="portal-header">
  <div className="portal-header-top">
    <div className="portal-brand">
      <h1>Motobond Industries</h1>
      <p>Engineering Materials. Building Industries.</p>
    </div>

    <div className="portal-page-title">
      Employee Dashboard
    </div>
  </div>

  <nav className="portal-quick-nav">
    <a href="/">Home</a>
    <a href="#overview">Overview</a>
    <a href="#cut-material">Cut Material</a>
    <a href="#adjust-stock">Adjust Stock</a>
    <a href="#damaged-stock">Damaged Stock</a>
    <a href="#receive-stock">Receive Stock</a>
    <a href="#product-inventory">Inventory</a>
    <a href="#stock-history">History</a>
    <a href="#roll-details">Roll Details</a>
    <a href="/admin">Admin Portal</a>
  </nav>
</header>

      <main className="portal-content" id="overview">
        <h2>Inventory Overview</h2>

        <div className="employee-stats">
          <div className="employee-stat">
            <span>Total Products</span>
            <strong>{products.length}</strong>
          </div>

          <div className="employee-stat">
            <span>Available Rolls</span>
            <strong>{availableRolls.length}</strong>
          </div>

          <div className="employee-stat">
            <span>Available Metres</span>
            <strong>
              {availableRolls.reduce(
                (total, roll) => total + Number(roll.remainingLength || 0),
                0
              ).toFixed(2)}
            </strong>
          </div>
        </div>

    
<section className="inventory-section" id="cut-material">  
  <h2>Cut Material</h2>

  <p>Select an available roll and enter the required cutting length.</p>

  <form onSubmit={handleCutStock} className="stock-form">
    <label>Select Roll</label>
    <select
      value={cutForm.rollId}
      onChange={(e) =>
        setCutForm({ ...cutForm, rollId: e.target.value })
      }
      required
    >
      <option value="">Select Available Roll</option>

      {availableRolls.map((roll) => (
        <option key={roll._id} value={roll._id}>
          {roll.rollId} — {roll.remainingLength} m remaining
        </option>
      ))}
    </select>

    <label>Cut Length (metres)</label>
    <input
      type="number"
      min="0.001"
      step="0.001"
      value={cutForm.cutLength}
      onChange={(e) =>
        setCutForm({ ...cutForm, cutLength: e.target.value })
      }
      required
    />

    <label>Reference</label>
    <input
      type="text"
      value={cutForm.reference}
      onChange={(e) =>
        setCutForm({ ...cutForm, reference: e.target.value })
      }
      placeholder="Example: CUT-002"
    />

    <label>Notes</label>
    <textarea
      value={cutForm.notes}
      onChange={(e) =>
        setCutForm({ ...cutForm, notes: e.target.value })
      }
      placeholder="Customer order or cutting details"
    />

    <button type="submit">Cut Material</button>

    {cutMessage && <p className="success-message">{cutMessage}</p>}
    {cutError && <p className="error-message">{cutError}</p>}
  </form>
</section>
<section className="inventory-section" id="adjust-stock">
  <h2>Adjust Stock</h2>
  <p>Record stock corrections for an available roll. Use positive or negative values.</p>

  <form onSubmit={handleAdjustStock} className="stock-form">
    <label>Select Roll</label>
    <select
      value={adjustForm.rollId}
      onChange={(e) =>
        setAdjustForm({ ...adjustForm, rollId: e.target.value })
      }
      required
    >
      <option value="">Select Available Roll</option>

      {availableRolls.map((roll) => (
        <option key={roll._id} value={roll._id}>
          {roll.rollId} — {roll.remainingLength} m remaining
        </option>
      ))}
    </select>

    <label>Adjustment Length (metres)</label>
    <input
      type="number"
      step="0.001"
      value={adjustForm.adjustmentLength}
      onChange={(e) =>
        setAdjustForm({ ...adjustForm, adjustmentLength: e.target.value })
      }
      placeholder="Example: 5 or -5"
      required
    />

    <label>Reference</label>
    <input
      type="text"
      value={adjustForm.reference}
      onChange={(e) =>
        setAdjustForm({ ...adjustForm, reference: e.target.value })
      }
      placeholder="Example: ADJ-002"
    />

    <label>Notes</label>
    <textarea
      value={adjustForm.notes}
      onChange={(e) =>
        setAdjustForm({ ...adjustForm, notes: e.target.value })
      }
      placeholder="Reason for stock adjustment"
    />

    <button type="submit">Adjust Stock</button>

    {adjustMessage && (
      <p className="success-message">{adjustMessage}</p>
    )}

    {adjustError && (
      <p className="error-message">{adjustError}</p>
    )}
  </form>
</section>
<section className="inventory-section" id="damaged-stock">
  <h2>Mark Roll as Damaged</h2>
  <p>Mark an entire available roll as damaged. Its remaining length will be excluded from available inventory.</p>

  <form onSubmit={handleDamageStock} className="stock-form">
    <label>Select Roll</label>
    <select
      value={damageForm.rollId}
      onChange={(e) =>
        setDamageForm({ ...damageForm, rollId: e.target.value })
      }
      required
    >
      <option value="">Select Available Roll</option>

      {availableRolls.map((roll) => (
        <option key={roll._id} value={roll._id}>
          {roll.rollId} — {roll.remainingLength} m remaining
        </option>
      ))}
    </select>

    <label>Reference</label>
    <input
      type="text"
      value={damageForm.reference}
      onChange={(e) =>
        setDamageForm({ ...damageForm, reference: e.target.value })
      }
      placeholder="Example: DMG-002"
    />

    <label>Reason / Notes</label>
    <textarea
      value={damageForm.notes}
      onChange={(e) =>
        setDamageForm({ ...damageForm, notes: e.target.value })
      }
      placeholder="Describe why the roll is damaged"
    />

    <button type="submit">Mark as Damaged</button>

    {damageMessage && (
      <p className="success-message">{damageMessage}</p>
    )}

    {damageError && (
      <p className="error-message">{damageError}</p>
    )}
  </form>
</section>
<section className="inventory-section" id="receive-stock">
    <h2>Receive New Stock</h2>
  <p>Record incoming material and generate individual roll IDs.</p>

  <form onSubmit={handleReceiveStock} className="stock-form">
    <label>Product</label>
    <select
      value={receiveForm.productId}
      onChange={(e) =>
        setReceiveForm({ ...receiveForm, productId: e.target.value })
      }
      required
    >
      <option value="">Select Product</option>
      {products.map((product) => (
        <option key={product._id} value={product._id}>
          {product.name} ({product.sku})
        </option>
      ))}
    </select>

    <label>Vendor</label>
    <select
      value={receiveForm.vendorId}
      onChange={(e) =>
        setReceiveForm({ ...receiveForm, vendorId: e.target.value })
      }
      required
    >
      <option value="">Select Vendor</option>
      {vendors.map((vendor) => (
        <option key={vendor._id} value={vendor._id}>
          {vendor.name}
        </option>
      ))}
    </select>

    <label>Number of Rolls</label>
    <input
      type="number"
      min="1"
      max="500"
      value={receiveForm.numberOfRolls}
      onChange={(e) =>
        setReceiveForm({ ...receiveForm, numberOfRolls: e.target.value })
      }
      required
    />

    <label>Length per Roll (metres)</label>
    <input
      type="number"
      min="0.01"
      step="0.001"
      value={receiveForm.lengthPerRoll}
      onChange={(e) =>
        setReceiveForm({ ...receiveForm, lengthPerRoll: e.target.value })
      }
      required
    />

    <label>Purchase Reference</label>
    <input
      type="text"
      value={receiveForm.purchaseReference}
      onChange={(e) =>
        setReceiveForm({ ...receiveForm, purchaseReference: e.target.value })
      }
      placeholder="Example: PO-002"
    />

    <label>Notes</label>
    <textarea
      value={receiveForm.notes}
      onChange={(e) =>
        setReceiveForm({ ...receiveForm, notes: e.target.value })
      }
      placeholder="Optional stock receipt notes"
    />

    <button type="submit">Receive Stock</button>

    {receiveMessage && <p className="success-message">{receiveMessage}</p>}
    {receiveError && <p className="error-message">{receiveError}</p>}
  </form>
</section>


        <section className="inventory-section" id="product-inventory">
          <div className="section-heading">
            <div>
              <h2>Product Inventory</h2>
              <p>Search products by name or SKU</p>
            </div>

            <button onClick={loadInventory}>Refresh</button>
          </div>

          <input
            type="text"
            placeholder="Search product name or SKU..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          {loading && <p>Loading inventory...</p>}

          {error && <p className="error-message">{error}</p>}

          {!loading && !error && (
            <div className="table-container">
              <table>
                <thead>
                  <tr>
                    <th>Product</th>
                    <th>SKU</th>
                    <th>Category</th>
                    <th>Available Rolls</th>
                    <th>Available Metres</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredProducts.map((product) => {
                    const productRolls = availableRolls.filter(
                      (roll) =>
                        (roll.product?._id || roll.product) === product._id
                    );

                    const metres = productRolls.reduce(
                      (total, roll) =>
                        total + Number(roll.remainingLength || 0),
                      0
                    );

                    return (
                      <tr key={product._id}>
                        <td>{product.name}</td>
                        <td>{product.sku}</td>
                        <td>{product.category}</td>
                        <td>{productRolls.length}</td>
                        <td>{metres.toFixed(2)} m</td>
                      </tr>
                    );
                  })}

                  {filteredProducts.length === 0 && (
                    <tr>
                      <td colSpan="5">No products found.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          )}
        </section>
 <section className="inventory-section" id="stock-history">
  <h2>Stock Movement History</h2>

  {history.length === 0 ? (
    <p>No stock movements recorded yet.</p>
  ) : (
    <div className="table-container">
      <table>
        <thead>
          <tr>
            <th>Date</th>
            <th>Type</th>
            <th>Product</th>
            <th>Roll ID</th>
            <th>Quantity (m)</th>
            <th>Previous (m)</th>
            <th>Remaining (m)</th>
            <th>Reference</th>
          </tr>
        </thead>

        <tbody>
          {history.map((movement) => (
            <tr key={movement._id}>
              <td>
                {movement.transactionDate
                  ? new Date(movement.transactionDate).toLocaleString()
                  : "—"}
              </td>
              <td>{movement.type}</td>
              <td>{movement.product?.name || "—"}</td>
              <td>{movement.roll?.rollId || "—"}</td>
              <td>{movement.quantity ?? "—"}</td>
              <td>{movement.previousLength ?? "—"}</td>
              <td>{movement.remainingLength ?? "—"}</td>
              <td>{movement.reference || "—"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )}
</section>

        <section className="inventory-section" id="roll-details">
          <h2>Individual Roll Details</h2>

          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Roll ID</th>
                  <th>Product</th>
                  <th>Original Length</th>
                  <th>Remaining Length</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                {rolls.map((roll) => (
                  <tr key={roll._id}>
                    <td>{roll.rollId}</td>
                    <td>{roll.product?.name || "Product"}</td>
                    <td>{roll.originalLength} m</td>
                    <td>{roll.remainingLength} m</td>
                    <td>{roll.status}</td>
                  </tr>
                ))}

                {!loading && rolls.length === 0 && (
                  <tr>
                    <td colSpan="5">No rolls found.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  );
}

export default Employee;
