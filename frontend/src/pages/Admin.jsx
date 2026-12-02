import { useEffect, useState } from "react";
import { api } from "../services/api";

function Admin() {
  const [dashboard, setDashboard] = useState(null);
  const [products, setProducts] = useState([]);
  const [vendors, setVendors] = useState([]);
  const [history, setHistory] = useState([]);
  const [historyFilter, setHistoryFilter] = useState("ALL");

const [vendorForm, setVendorForm] = useState({
  name: "",
  contactPerson: "",
  email: "",
  phone: "",
  address: ""
});

const [vendorMessage, setVendorMessage] = useState("");
const [vendorError, setVendorError] = useState("");
const [editingVendorId, setEditingVendorId] = useState(null);
  const [productForm, setProductForm] = useState({
  name: "",
  sku: "",
  category: "",
  width: "",
  thickness: "",
  brand: "",
  standardRollLength: "",
  purchasePrice: "",
  sellingPrice: "",
  minimumStock: ""
});

const [productMessage, setProductMessage] = useState("");
const [productError, setProductError] = useState("");
const [editingProductId, setEditingProductId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function loadDashboard() {
    try {
      setLoading(true);
      setError("");

  const [dashboardResult, productResult, vendorResult, historyResult] =
  await Promise.all([
    api.getDashboard(),
    api.getProducts("all"),
    api.getVendors("all"),
    api.getHistory()
  ]);

setDashboard(dashboardResult.data);

const productData = productResult.data;
setProducts(
  Array.isArray(productData)
    ? productData
    : productData?.products || []
);
const vendorData = vendorResult.data;

setVendors(
  Array.isArray(vendorData)
    ? vendorData
    : vendorData?.vendors || []
);
const historyData = historyResult.data;

setHistory(
  Array.isArray(historyData)
    ? historyData
    : historyData?.history || []
);
    } catch (err) {
      setError(err.message || "Unable to load dashboard");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadDashboard();
  }, []);
  async function handleCreateProduct(e) {
  e.preventDefault();

  setProductMessage("");
  setProductError("");

  try {
    const productData = {
  ...productForm,
  width: Number(productForm.width),
  thickness: Number(productForm.thickness),
  standardRollLength: Number(productForm.standardRollLength),
  purchasePrice: Number(productForm.purchasePrice),
  sellingPrice: Number(productForm.sellingPrice),
  minimumStock: Number(productForm.minimumStock)
};

   const result = editingProductId
  ? await api.updateProduct(editingProductId, productData)
  : await api.createProduct(productData);
 

    setProductMessage(
  result.message || (editingProductId
    ? "Product updated successfully!"
    : "Product created successfully!")
);

setEditingProductId(null);

    setProductForm({
      name: "",
      sku: "",
      category: "",
      width: "",
      thickness: "",
      brand: "",
      standardRollLength: "",
      purchasePrice: "",
      sellingPrice: "",
      minimumStock: ""
    });

    await loadDashboard();
  } catch (err) {
    setProductError(err.message);
  }
}
function handleEditProduct(product) {
  setEditingProductId(product._id);

  setProductForm({
    name: product.name || "",
    sku: product.sku || "",
    category: product.category || "",
    width: product.width ?? "",
    thickness: product.thickness ?? "",
    brand: product.brand || "",
    standardRollLength: product.standardRollLength ?? "",
    purchasePrice: product.purchasePrice ?? "",
    sellingPrice: product.sellingPrice ?? "",
    minimumStock: product.minimumStock ?? ""
  });

  setProductMessage("");
  setProductError("");
}
async function handleDeactivateProduct(productId) {
  const confirmed = window.confirm(
    "Are you sure you want to deactivate this product?"
  );

  if (!confirmed) return;

  try {
    await api.deactivateProduct(productId);
    setProductMessage("Product deactivated successfully!");
    await loadDashboard();
  } catch (err) {
    setProductError(err.message);
  }
}
async function handleCreateVendor(e) {
  e.preventDefault();

  setVendorMessage("");
  setVendorError("");

  try {
    const result = editingVendorId
  ? await api.updateVendor(editingVendorId, vendorForm)
  : await api.createVendor(vendorForm);

    setVendorMessage(
  result.message ||
  (editingVendorId
    ? "Vendor updated successfully!"
    : "Vendor added successfully!")
);

setEditingVendorId(null);

    setVendorForm({
      name: "",
      contactPerson: "",
      email: "",
      phone: "",
      address: ""
    });

    await loadDashboard();
  } catch (err) {
    setVendorError(err.message);
  }
}
async function handleDeactivateVendor(vendorId) {
  const confirmed = window.confirm(
    "Are you sure you want to deactivate this vendor?"
  );

  if (!confirmed) return;

  try {
    await api.deactivateVendor(vendorId);
    setVendorMessage("Vendor deactivated successfully!");
    await loadDashboard();
  } catch (err) {
    setVendorError(err.message);
  }
}
function handleEditVendor(vendor) {
  setEditingVendorId(vendor._id);

  setVendorForm({
    name: vendor.name || "",
    contactPerson: vendor.contactPerson || "",
    email: vendor.email || "",
    phone: vendor.phone || "",
    address: vendor.address || ""
  });

  setVendorMessage("");
  setVendorError("");
}

  if (loading) {
    return <div className="portal-container">Loading dashboard...</div>;
  }

  if (error) {
    return (
      <div className="portal-container">
        <p className="error-message">{error}</p>
        <button onClick={loadDashboard}>Retry</button>
      </div>
    );
  }

  return (
    <div className="portal-container">
      
<header className="portal-header">
  <div className="portal-header-top">
    <div className="portal-brand">
      <h1>Motobond Industries</h1>
      <p>Engineering Materials. Building Industries.</p>
    </div>

    <div className="portal-page-title">
      Admin Dashboard
    </div>
  </div>

  <nav className="portal-quick-nav">
    <a href="/">Home</a>
    <a href="#overview">Overview</a>
    <a href="#product-management">Products</a>
    <a href="#vendor-management">Vendors</a>
    <a href="#low-stock">Low Stock</a>
    <a href="#recent-movements">Movements</a>
    <a href="#stock-history">History</a>
    <a href="/employee">Employee Portal</a>
  </nav>
</header>

      <section className="inventory-section" id="overview">
        <h2>Inventory Overview</h2>

        <div className="stats-grid">
          <div className="stat-card">
            <h3>Total Products</h3>
            <p>{dashboard?.totalProducts ?? 0}</p>
          </div>

          <div className="stat-card">
            <h3>Available Rolls</h3>
            <p>{dashboard?.availableRolls ?? 0}</p>
          </div>

          <div className="stat-card">
            <h3>Available Metres</h3>
            <p>{Number(dashboard?.totalMetres ?? 0).toFixed(2)}</p>
          </div>

          <div className="stat-card">
            <h3>Inventory Value</h3>
            <p>
              ₹{Number(dashboard?.inventoryValue ?? 0).toLocaleString("en-IN")}
            </p>
          </div>

          <div className="stat-card">
            <h3>Low Stock Products</h3>
            <p>{dashboard?.lowStockCount ?? 0}</p>
          </div>
        </div>
      </section>
      <section className="inventory-section">
  <h2>Add New Product</h2>

  <form onSubmit={handleCreateProduct} className="stock-form">
    {[
      ["name", "Product Name"],
      ["sku", "SKU"],
      ["category", "Category"],
      ["width", "Width (mm)"],
      ["thickness", "Thickness (mm)"],
      ["brand", "Brand"],
      ["standardRollLength", "Standard Roll Length (m)"],
      ["purchasePrice", "Purchase Price per Metre"],
      ["sellingPrice", "Selling Price per Metre"],
      ["minimumStock", "Minimum Stock (m)"]
    ].map(([field, label]) => (
      <label key={field}>
        {label}
        <input
          type={["width", "thickness", "standardRollLength", "purchasePrice", "sellingPrice", "minimumStock"].includes(field) ? "number" : "text"}
          step="any"
          min="0"
          required
          value={productForm[field]}
          onChange={(e) =>
            setProductForm({
              ...productForm,
              [field]: e.target.value
            })
          }
        />
      </label>
    ))}

    <button type="submit">Add Product</button>
  </form>

  {productMessage && <p className="success-message">{productMessage}</p>}
  {productError && <p className="error-message">{productError}</p>}
</section>
      <section className="inventory-section" id="product-management">
  <h2>Product Management</h2>

  <p>Total Products: {products.length}</p>
  <div className="table-container">

  <table>
    <thead>
      <tr>
        <th>Product Name</th>
        <th>SKU</th>
        <th>Category</th>
        <th>Purchase Price</th>
        <th>Selling Price</th>
        <th>Status</th>
        <th>Actions</th>
      </tr>
    </thead>

    <tbody>
      {products.map((product) => (
        <tr key={product._id}>
          <td>{product.name}</td>
          <td>{product.sku}</td>
          <td>{product.category}</td>
          <td>₹{product.purchasePrice}</td>
          <td>₹{product.sellingPrice}</td>
          <td>{product.isActive ? "Active" : "Inactive"}</td>
          <td>
  <button
    type="button"
    onClick={() => handleEditProduct(product)}>
    Edit
  </button>
  <button
  type="button"
  disabled={!product.isActive}
  onClick={() => handleDeactivateProduct(product._id)}
>
  Deactivate
</button>
</td>
        </tr>
      ))}
    </tbody>
  </table>
  </div>
</section>

<section className="inventory-section" id="vendor-management">
  <h2>Vendor Management</h2>

  <h3>Add New Vendor</h3>

  <form onSubmit={handleCreateVendor} className="stock-form">
    {[
      ["name", "Vendor Name"],
      ["contactPerson", "Contact Person"],
      ["email", "Email"],
      ["phone", "Phone Number"],
      ["address", "Address"]
    ].map(([field, label]) => (
      <label key={field}>
        {label}
        <input
          type={field === "email" ? "email" : "text"}
          required={field === "name" || field === "phone"}
          value={vendorForm[field]}
          onChange={(e) =>
            setVendorForm({
              ...vendorForm,
              [field]: e.target.value
            })
          }
        />
      </label>
    ))}

    <button type="submit">Add Vendor</button>
  </form>

  {vendorMessage && <p className="success-message">{vendorMessage}</p>}
  {vendorError && <p className="error-message">{vendorError}</p>}
  <h3>Registered Vendors</h3>
<div className="table-container">

<table>
  <thead>
    <tr>
      <th>Vendor Name</th>
      <th>Contact Person</th>
      <th>Email</th>
      <th>Phone</th>
      <th>Address</th>
      <th>Status</th>
      <th>Actions</th>
    </tr>
  </thead>

  <tbody>
    {vendors.map((vendor) => (
      <tr key={vendor._id}>
        <td>{vendor.name}</td>
        <td>{vendor.contactPerson || "—"}</td>
        <td>{vendor.email || "—"}</td>
        <td>{vendor.phone}</td>
        <td>{vendor.address || "—"}</td>
        <td>{vendor.isActive ? "Active" : "Inactive"}</td>
<td>
  <button
  type="button"
  onClick={() => handleEditVendor(vendor)}
>
  Edit
</button>
  <button
    type="button"
    disabled={!vendor.isActive}
    onClick={() => handleDeactivateVendor(vendor._id)}
  >
    Deactivate
  </button>
</td>
      </tr>
    ))}
  </tbody>
</table>
</div>
</section>

      

      <section className="inventory-section" id="low-stock">
        <h2>Low Stock Alerts</h2>

        {dashboard?.lowStockProducts?.length > 0 ? (
          <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Product</th>
                <th>SKU</th>
                <th>Available Metres</th>
                <th>Minimum Stock</th>
              </tr>
            </thead>
            <tbody>
              {dashboard.lowStockProducts.map((product, index) => (
                <tr key={product.sku || index}>
                  <td>{product.name}</td>
                  <td>{product.sku}</td>
                  <td>{product.availableMetres} m</td>
                  <td>{product.minimumStock} m</td>
                </tr>
              ))}
            </tbody>
          </table>
          </div>
        ) : (
          <p>No low-stock alerts.</p>
        )}
      </section>

      <section className="inventory-section" id="recent-movements">
        <h2>Recent Stock Movements</h2>

        {dashboard?.recentMovements?.length > 0 ? (
          <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Date</th>
                <th>Type</th>
                <th>Product</th>
                <th>Quantity</th>
                <th>Reference</th>
              </tr>
            </thead>
            <tbody>
              {dashboard.recentMovements.map((movement) => (
                <tr key={movement._id}>
                  <td>
                    {movement.transactionDate
                      ? new Date(movement.transactionDate).toLocaleString()
                      : "—"}
                  </td>
                  <td>{movement.type}</td>
                  <td>{movement.product?.name || "—"}</td>
                  <td>{movement.quantity} m</td>
                  <td>{movement.reference || "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
          </div>
        ) : (
          <p>No recent movements.</p>
        )}
      </section>
      <section className="inventory-section" id="stock-history">
  <h2>Complete Stock History</h2>

  <p>Total Transactions: {history.length}</p>
  <label>
  Filter by Transaction Type:

  <select
    value={historyFilter}
    onChange={(e) => setHistoryFilter(e.target.value)}
  >
    <option value="ALL">All Transactions</option>
    <option value="STOCK_IN">Stock Received</option>
    <option value="CUT">Cutting</option>
    <option value="DAMAGED">Damaged</option>
    <option value="ADJUSTMENT">Adjustment</option>
  </select>
</label>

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
        {history
  .filter((movement) =>
    historyFilter === "ALL" || movement.type === historyFilter
  )
  .map((movement) => (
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
</section>

      <div className="dashboard-refresh">
  <button onClick={loadDashboard} className="refresh-button">
    <span className="refresh-icon">↻</span>
    Refresh Dashboard
  </button>
</div>
    </div>
  );
}

export default Admin;