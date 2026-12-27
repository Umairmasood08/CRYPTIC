import { useMemo, useState } from 'react';
import AdminLayout from '../../components/admin/AdminLayout';
import { useStore } from '../../context/StoreContext';
import { formatPKR } from '../../data/mockData';
import { downloadCsv } from '../../utils/csvExport';

const EMPTY_FORM = {
  name: '',
  slug: '',
  sku: '',
  category: 'rings',
  material: '18k Yellow Gold',
  description: '',
  price: 150000,
  costPrice: 82500,
  stock: 5,
  sizes: '5, 6, 7',
  published: true,
};

export default function AdminProductsPage() {
  const {
    products,
    categories,
    addProduct,
    updateProduct,
    deleteProduct,
    toggleProductPublish,
  } = useStore();

  const [search, setSearch] = useState('');
  const [catFilter, setCatFilter] = useState('all');
  const [pubFilter, setPubFilter] = useState('all');
  const [page, setPage] = useState(1);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return products.filter((p) => {
      if (
        q &&
        !p.name.toLowerCase().includes(q) &&
        !(p.sku || '').toLowerCase().includes(q)
      ) {
        return false;
      }
      if (catFilter !== 'all' && p.category !== catFilter) return false;
      if (pubFilter === 'published' && !p.published) return false;
      if (pubFilter === 'unpublished' && p.published) return false;
      return true;
    });
  }, [products, search, catFilter, pubFilter]);

  const perPage = 10;
  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
  const paginated = filtered.slice((page - 1) * perPage, page * perPage);

  const openCreate = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setModalOpen(true);
  };

  const openEdit = (p) => {
    setEditingId(p.id);
    setForm({
      name: p.name,
      slug: p.slug,
      sku: p.sku || '',
      category: p.category,
      material: p.material,
      description: p.description,
      price: p.price,
      costPrice: p.costPrice || Math.round(p.price * 0.55),
      stock: p.stock,
      sizes: (p.sizes || []).join(', '),
      published: p.published,
    });
    setModalOpen(true);
  };

  const handleSave = (e) => {
    e.preventDefault();
    const payload = {
      name: form.name.trim(),
      slug:
        form.slug.trim() ||
        form.name.trim().toLowerCase().replace(/\s+/g, '-'),
      sku: form.sku.trim() || `CRY-${Date.now().toString().slice(-4)}`,
      category: form.category,
      material: form.material.trim(),
      description: form.description.trim(),
      price: Math.max(0, Number(form.price) || 0),
      costPrice: Math.max(0, Number(form.costPrice) || 0),
      stock: Math.max(0, Number(form.stock) || 0),
      sizes: form.sizes
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      published: Boolean(form.published),
      image: products[0]?.image || '',
    };

    if (editingId) {
      updateProduct(editingId, payload);
    } else {
      addProduct(payload);
    }
    setModalOpen(false);
  };

  const handleExport = () => {
    downloadCsv(
      'cryptic-products.csv',
      ['SKU', 'Name', 'Category', 'Material', 'Price (PKR)', 'Cost (PKR)', 'Stock', 'Published'],
      filtered.map((p) => [
        p.sku,
        p.name,
        p.category,
        p.material,
        p.price,
        p.costPrice,
        p.stock,
        p.published ? 'Yes' : 'No',
      ])
    );
  };

  return (
    <AdminLayout title="Products" breadcrumb="Catalogue">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div className="flex flex-wrap gap-3">
          <input
            type="text"
            placeholder="Search name or SKU..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            className="border border-[#6e655d]/35 px-3 py-2 text-xs bg-white focus:outline-none"
          />
          <select
            value={catFilter}
            onChange={(e) => {
              setCatFilter(e.target.value);
              setPage(1);
            }}
            className="border border-[#6e655d]/35 px-3 py-2 text-xs bg-white"
          >
            <option value="all">All Categories</option>
            {categories.map((c) => (
              <option key={c.id} value={c.slug}>
                {c.title}
              </option>
            ))}
          </select>
          <select
            value={pubFilter}
            onChange={(e) => {
              setPubFilter(e.target.value);
              setPage(1);
            }}
            className="border border-[#6e655d]/35 px-3 py-2 text-xs bg-white"
          >
            <option value="all">All Status</option>
            <option value="published">Published</option>
            <option value="unpublished">Unpublished</option>
          </select>
        </div>

        <div className="flex gap-3">
          <button
            type="button"
            onClick={handleExport}
            className="border border-[#0b0a09] px-4 py-2 text-xs uppercase tracking-[0.16em] cursor-pointer"
          >
            Export CSV
          </button>
          <button
            type="button"
            onClick={openCreate}
            className="bg-[#0b0a09] text-[#f5f1eb] px-4 py-2 text-xs uppercase tracking-[0.16em] cursor-pointer"
          >
            + Add Product
          </button>
        </div>
      </div>

      <div className="overflow-x-auto border border-[#6e655d]/20 bg-white">
        <table className="w-full text-left text-xs">
          <thead className="bg-[#f5f1eb] border-b border-[#6e655d]/20 uppercase text-[#6e655d]">
            <tr>
              <th className="p-3">SKU</th>
              <th className="p-3">Name</th>
              <th className="p-3">Category</th>
              <th className="p-3">Price</th>
              <th className="p-3">Stock</th>
              <th className="p-3">Status</th>
              <th className="p-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {paginated.map((p) => (
              <tr key={p.id} className="border-b border-[#6e655d]/10">
                <td className="p-3 text-[#6e655d]">{p.sku}</td>
                <td className="p-3 font-medium">{p.name}</td>
                <td className="p-3 capitalize">{p.category}</td>
                <td className="p-3">{formatPKR(p.price)}</td>
                <td className="p-3">{p.stock}</td>
                <td className="p-3">
                  <button
                    type="button"
                    onClick={() => toggleProductPublish(p.id)}
                    className={`px-2 py-0.5 text-[10px] uppercase tracking-wider cursor-pointer ${
                      p.published
                        ? 'bg-[#0b0a09] text-[#f5f1eb]'
                        : 'bg-[#6e655d]/20 text-[#3d352e]'
                    }`}
                  >
                    {p.published ? 'Published' : 'Draft'}
                  </button>
                </td>
                <td className="p-3 text-right space-x-3">
                  <button
                    type="button"
                    onClick={() => openEdit(p)}
                    className="underline cursor-pointer"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (window.confirm(`Delete ${p.name}?`)) {
                        deleteProduct(p.id);
                      }
                    }}
                    className="underline text-red-700 cursor-pointer"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {totalPages > 1 && (
        <div className="mt-4 flex justify-end gap-2">
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => setPage(n)}
              className={`px-3 py-1 text-xs border cursor-pointer ${
                page === n ? 'bg-[#0b0a09] text-white' : 'bg-white'
              }`}
            >
              {n}
            </button>
          ))}
        </div>
      )}

      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-[#0b0a09]/50 flex items-center justify-center p-4">
          <form
            onSubmit={handleSave}
            className="bg-[#faf8f5] border border-[#6e655d]/30 w-full max-w-lg p-6 space-y-4 max-h-[90vh] overflow-y-auto"
          >
            <h2 className="font-display text-3xl font-light">
              {editingId ? 'Edit Product' : 'New Product'}
            </h2>
            <div className="grid grid-cols-2 gap-3 text-xs">
              <input
                type="text"
                placeholder="Name *"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="col-span-2 border p-2.5 bg-white"
              />
              <input
                type="text"
                placeholder="SKU"
                value={form.sku}
                onChange={(e) => setForm({ ...form, sku: e.target.value })}
                className="border p-2.5 bg-white"
              />
              <select
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                className="border p-2.5 bg-white"
              >
                {categories.map((c) => (
                  <option key={c.id} value={c.slug}>
                    {c.title}
                  </option>
                ))}
              </select>
              <input
                type="number"
                placeholder="Selling Price (PKR)"
                value={form.price}
                onChange={(e) => setForm({ ...form, price: e.target.value })}
                className="border p-2.5 bg-white"
              />
              <input
                type="number"
                placeholder="Cost Price (PKR)"
                value={form.costPrice}
                onChange={(e) =>
                  setForm({ ...form, costPrice: e.target.value })
                }
                className="border p-2.5 bg-white"
              />
              <input
                type="number"
                placeholder="Stock"
                value={form.stock}
                onChange={(e) => setForm({ ...form, stock: e.target.value })}
                className="border p-2.5 bg-white"
              />
              <input
                type="text"
                placeholder="Sizes (comma-separated)"
                value={form.sizes}
                onChange={(e) => setForm({ ...form, sizes: e.target.value })}
                className="border p-2.5 bg-white"
              />
              <textarea
                placeholder="Description"
                rows={2}
                value={form.description}
                onChange={(e) =>
                  setForm({ ...form, description: e.target.value })
                }
                className="col-span-2 border p-2.5 bg-white"
              />
            </div>
            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="border px-4 py-2 text-xs uppercase cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="bg-[#0b0a09] text-white px-5 py-2 text-xs uppercase cursor-pointer"
              >
                Save
              </button>
            </div>
          </form>
        </div>
      )}
    </AdminLayout>
  );
}
