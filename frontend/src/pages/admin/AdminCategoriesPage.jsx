import { useState } from 'react';
import AdminLayout from '../../components/admin/AdminLayout';
import { useStore } from '../../context/StoreContext';

export default function AdminCategoriesPage() {
  const { categories, products, addCategory, updateCategory, deleteCategory } =
    useStore();
  const [form, setForm] = useState({ title: '', slug: '', description: '' });
  const [error, setError] = useState('');

  const handleCreate = (e) => {
    e.preventDefault();
    if (!form.title.trim()) return;
    const slug =
      form.slug.trim() || form.title.trim().toLowerCase().replace(/\s+/g, '-');
    addCategory({
      title: form.title.trim(),
      slug,
      description: form.description.trim(),
      subtitle: 'Curated Collection',
      published: true,
    });
    setForm({ title: '', slug: '', description: '' });
  };

  const handleDelete = (id) => {
    const res = deleteCategory(id);
    if (!res.ok) {
      setError(res.error);
      setTimeout(() => setError(''), 4000);
    }
  };

  return (
    <AdminLayout title="Categories" breadcrumb="Categories">
      {error && (
        <div className="mb-4 border border-red-700/40 bg-red-50 px-4 py-3 text-xs text-red-800">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <form
          onSubmit={handleCreate}
          className="lg:col-span-4 bg-[#f5f1eb] border border-[#6e655d]/20 p-5 space-y-4 self-start"
        >
          <h2 className="font-display text-2xl font-light">Add Category</h2>
          <input
            type="text"
            placeholder="Category Name *"
            required
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            className="w-full border border-[#6e655d]/35 px-3 py-2 text-xs bg-white"
          />
          <input
            type="text"
            placeholder="Slug (optional)"
            value={form.slug}
            onChange={(e) => setForm({ ...form, slug: e.target.value })}
            className="w-full border border-[#6e655d]/35 px-3 py-2 text-xs bg-white"
          />
          <textarea
            rows={2}
            placeholder="Description"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            className="w-full border border-[#6e655d]/35 px-3 py-2 text-xs bg-white"
          />
          <button
            type="submit"
            className="w-full bg-[#0b0a09] text-[#f5f1eb] py-2.5 text-xs uppercase tracking-[0.18em] cursor-pointer"
          >
            Create Category
          </button>
        </form>

        <div className="lg:col-span-8 border border-[#6e655d]/20 bg-white overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#f5f1eb] border-b border-[#6e655d]/20 uppercase text-[#6e655d]">
              <tr>
                <th className="p-3">Title</th>
                <th className="p-3">Slug</th>
                <th className="p-3">Products</th>
                <th className="p-3">Status</th>
                <th className="p-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {categories.map((c) => {
                const count = products.filter(
                  (p) => p.category === c.slug
                ).length;
                return (
                  <tr key={c.id} className="border-b border-[#6e655d]/10">
                    <td className="p-3 font-medium">{c.title}</td>
                    <td className="p-3 text-[#6e655d]">{c.slug}</td>
                    <td className="p-3">{count}</td>
                    <td className="p-3">
                      <button
                        type="button"
                        onClick={() =>
                          updateCategory(c.id, { published: !c.published })
                        }
                        className="underline cursor-pointer"
                      >
                        {c.published ? 'Published' : 'Hidden'}
                      </button>
                    </td>
                    <td className="p-3 text-right">
                      <button
                        type="button"
                        onClick={() => handleDelete(c.id)}
                        className="underline text-red-700 cursor-pointer"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </AdminLayout>
  );
}
