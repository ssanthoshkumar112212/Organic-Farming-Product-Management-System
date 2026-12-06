import { useCallback, useEffect, useState } from 'react'
import {
  createProduct,
  deleteProduct,
  getProducts,
  updateProduct,
} from './api/products'
import './App.css'

const emptyForm = () => ({
  productName: '',
  productCategory: '',
  farmingMethod: '',
  productCode: '',
  pricePerKg: '',
  availableQuantity: '',
  harvestDate: '',
  isAvailable: true,
})

export default function App() {
  const [products, setProducts] = useState([])
  const [form, setForm] = useState(emptyForm)
  const [editingId, setEditingId] = useState(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)

  const loadProducts = useCallback(async () => {
    setError('')
    try {
      setProducts(await getProducts())
    } catch (err) {
      setError(err.message || 'Could not load products. Is the backend running?')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    loadProducts()
  }, [loadProducts])

  function handleChange(event) {
    const { name, value } = event.target
    setForm((current) => ({
      ...current,
      [name]: name === 'isAvailable' ? value === 'true' : value,
    }))
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')

    const product = {
      ...form,
      pricePerKg: Number(form.pricePerKg),
      availableQuantity: Number(form.availableQuantity),
    }

    try {
      if (editingId === null) {
        await createProduct(product)
      } else {
        await updateProduct(editingId, product)
      }
      setEditingId(null)
      setForm(emptyForm())
      await loadProducts()
    } catch (err) {
      setError(err.message || 'Could not save the product.')
    }
  }

  function startEdit(product) {
    setEditingId(product.productId)
    setForm({
      productName: product.productName,
      productCategory: product.productCategory,
      farmingMethod: product.farmingMethod,
      productCode: product.productCode,
      pricePerKg: String(product.pricePerKg),
      availableQuantity: String(product.availableQuantity),
      harvestDate: product.harvestDate,
      isAvailable: product.isAvailable,
    })
  }

  async function handleDelete(product) {
    if (!window.confirm(`Delete ${product.productName}?`)) return

    setError('')
    try {
      await deleteProduct(product.productId)
      await loadProducts()
    } catch (err) {
      setError(err.message || 'Could not delete the product.')
    }
  }

  return (
      <main className="page">
        <h1>Organic Farming Products</h1>

        {error && <p className="error">{error}</p>}

        <section className="panel">
          <h2>{editingId === null ? 'Add product' : 'Edit product'}</h2>
          <form onSubmit={handleSubmit}>
            <label>
              Product name
              <input name="productName" value={form.productName} onChange={handleChange} required />
            </label>

            <label>
              Category
              <input name="productCategory" value={form.productCategory} onChange={handleChange} required />
            </label>

            <label>
              Farming method
              <input name="farmingMethod" value={form.farmingMethod} onChange={handleChange} required />
            </label>

            <label>
              Product code
              <input name="productCode" value={form.productCode} onChange={handleChange} required />
            </label>

            <label>
              Price per kg
              <input type="number" name="pricePerKg" min="0.01" step="0.01" value={form.pricePerKg} onChange={handleChange} required />
            </label>

            <label>
              Available quantity
              <input type="number" name="availableQuantity" min="0" step="0.01" value={form.availableQuantity} onChange={handleChange} required />
            </label>

            <label>
              Harvest date
              <input type="date" name="harvestDate" value={form.harvestDate} onChange={handleChange} required />
            </label>

            <label>
              Availability
              <select name="isAvailable" value={String(form.isAvailable)} onChange={handleChange}>
                <option value="true">Available</option>
                <option value="false">Unavailable</option>
              </select>
            </label>

            <button type="submit">
              {editingId === null ? 'Add product' : 'Save changes'}
            </button>

            {editingId !== null && (
                <button
                    type="button"
                    onClick={() => {
                      setEditingId(null)
                      setForm(emptyForm())
                    }}
                >
                  Cancel edit
                </button>
            )}
          </form>
        </section>

        <section className="panel">
          <h2>Product list</h2>
          <button type="button" onClick={loadProducts}>Refresh list</button>

          {loading ? (
              <p>Loading…</p>
          ) : products.length === 0 ? (
              <p>No products yet. Add one using the form above.</p>
          ) : (
              <div className="table-scroll">
                <table>
                  <thead>
                  <tr>
                    <th>Name</th>
                    <th>Category</th>
                    <th>Code</th>
                    <th>Price/kg</th>
                    <th>Quantity</th>
                    <th>Available</th>
                    <th>Actions</th>
                  </tr>
                  </thead>
                  <tbody>
                  {products.map((product) => (
                      <tr key={product.productId}>
                        <td>{product.productName}</td>
                        <td>{product.productCategory}</td>
                        <td>{product.productCode}</td>
                        <td>{product.pricePerKg}</td>
                        <td>{product.availableQuantity}</td>
                        <td>{product.isAvailable ? 'Yes' : 'No'}</td>
                        <td>
                          <button type="button" onClick={() => startEdit(product)}>Edit</button>
                          <button type="button" onClick={() => handleDelete(product)}>Delete</button>
                        </td>
                      </tr>
                  ))}
                  </tbody>
                </table>
              </div>
          )}
        </section>
      </main>
  )
}