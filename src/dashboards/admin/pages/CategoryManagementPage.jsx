import { useState } from "react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Search, Plus, Edit, Trash2 } from "lucide-react";

const initialCategories = [
  { id: 1, name: "Skincare", products: 82, status: "Active" },
  { id: 2, name: "Haircare", products: 46, status: "Active" },
  { id: 3, name: "Makeup", products: 58, status: "Inactive" },
  { id: 4, name: "Fragrance", products: 21, status: "Active" },
  { id: 5, name: "Wellness", products: 13, status: "Active" },
];

const statusStyle = {
  Active: "inline-flex items-center rounded-full bg-rose-100 px-3 py-1 text-[11px] font-semibold text-rose-700",
  Inactive: "inline-flex items-center rounded-full bg-slate-100 px-3 py-1 text-[11px] font-semibold text-slate-700",
};

export default function CategoryManagementPage() {
  const [categories, setCategories] = useState(initialCategories);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [newCategory, setNewCategory] = useState({ name: "", products: 0, status: "Active" });

  const filtered = categories.filter((category) =>
    category.name.toLowerCase().includes(search.toLowerCase())
  );

  const handleAddCategory = () => {
    if (!newCategory.name.trim()) return;
    const nextCategory = {
      id: Date.now(),
      name: newCategory.name.trim(),
      products: Number(newCategory.products) || 0,
      status: newCategory.status,
    };
    setCategories([nextCategory, ...categories]);
    setNewCategory({ name: "", products: 0, status: "Active" });
    setShowForm(false);
  };

  const handleDelete = (id) => {
    setCategories(categories.filter((category) => category.id !== id));
  };

  return (
    <div className="space-y-6">
      <div className="page-header">
        <h1 className="page-title">Categories</h1>
        <p className="page-subtitle">Organize your beauty products into elegant, easy-to-manage categories.</p>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Total categories</p>
          <h2 className="mt-4 text-3xl font-semibold text-slate-900">{categories.length}</h2>
          <p className="mt-3 text-sm text-slate-600">A curated collection of product groups for cosmetics, skincare, haircare, and wellness.</p>
        </div>
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Top category</p>
          <h2 className="mt-4 text-3xl font-semibold text-slate-900">Skincare</h2>
          <p className="mt-3 text-sm text-slate-600">Most active category with premium formulations and best-selling serums.</p>
        </div>
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Performance</p>
          <h2 className="mt-4 text-3xl font-semibold text-slate-900">82 products</h2>
          <p className="mt-3 text-sm text-slate-600">Live products currently managed under beauty and personal care categories.</p>
        </div>
      </div>

      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="relative w-full max-w-sm">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <Input
            placeholder="Search categories..."
            className="pl-10"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </div>

        <div className="flex items-center gap-3">
          <Button variant="secondary" onClick={() => setShowForm(!showForm)}>
            <Plus className="mr-2 h-4 w-4" /> Add Category
          </Button>
        </div>
      </div>

      {showForm && (
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="grid w-full gap-4 lg:grid-cols-3">
              <label className="space-y-2 text-sm text-slate-700">
                <span>Category name</span>
                <Input
                  value={newCategory.name}
                  onChange={(event) => setNewCategory({ ...newCategory, name: event.target.value })}
                  placeholder="e.g. Clean Beauty"
                />
              </label>
              <label className="space-y-2 text-sm text-slate-700">
                <span>Products</span>
                <Input
                  type="number"
                  value={newCategory.products}
                  onChange={(event) => setNewCategory({ ...newCategory, products: event.target.value })}
                />
              </label>
              <label className="space-y-2 text-sm text-slate-700">
                <span>Status</span>
                <select
                  className="flex h-10 w-full rounded-md border border-slate-300 bg-white px-3 text-sm text-slate-900 outline-none focus:border-rose-300"
                  value={newCategory.status}
                  onChange={(event) => setNewCategory({ ...newCategory, status: event.target.value })}
                >
                  <option>Active</option>
                  <option>Inactive</option>
                </select>
              </label>
            </div>
            <div className="flex gap-3">
              <Button variant="secondary" size="sm" onClick={() => setShowForm(false)}>Cancel</Button>
              <Button size="sm" onClick={handleAddCategory}>Save Category</Button>
            </div>
          </div>
        </div>
      )}

      <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200 text-left text-sm text-slate-700">
            <thead className="bg-slate-50 text-xs uppercase tracking-[0.16em] text-slate-500">
              <tr>
                <th className="px-6 py-4">Category</th>
                <th className="px-6 py-4">Products</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 bg-white">
              {filtered.map((category) => (
                <tr key={category.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4 font-semibold text-slate-900">{category.name}</td>
                  <td className="px-6 py-4">{category.products}</td>
                  <td className="px-6 py-4">
                    <span className={statusStyle[category.status]}>{category.status}</span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2 text-slate-500">
                      <button className="inline-flex items-center gap-1 rounded-full border border-slate-200 px-3 py-1 text-xs transition hover:border-rose-300 hover:text-rose-700">
                        <Edit className="h-3.5 w-3.5" /> Edit
                      </button>
                      <button
                        onClick={() => handleDelete(category.id)}
                        className="inline-flex items-center gap-1 rounded-full border border-slate-200 px-3 py-1 text-xs text-rose-600 transition hover:bg-rose-50"
                      >
                        <Trash2 className="h-3.5 w-3.5" /> Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
