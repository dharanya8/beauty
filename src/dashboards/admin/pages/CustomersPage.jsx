import { useMemo, useState } from "react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Search, Plus, Eye, Edit, Trash2 } from "lucide-react";

const initialCustomers = [
  { id: 1, name: "Aanya Kapoor", email: "aanya.kapoor@email.com", phone: "+91 98765 43210", orders: 14, status: "Active" },
  { id: 2, name: "Rohit Nair", email: "rohit.nair@email.com", phone: "+91 81234 56789", orders: 9, status: "Active" },
  { id: 3, name: "Sana Iyer", email: "sana.iyer@email.com", phone: "+91 99876 54321", orders: 5, status: "Inactive" },
  { id: 4, name: "Meera Patel", email: "meera.patel@email.com", phone: "+91 70123 45678", orders: 22, status: "Active" },
  { id: 5, name: "Varun Singh", email: "varun.singh@email.com", phone: "+91 76123 45678", orders: 7, status: "Active" },
  { id: 6, name: "Leena Shah", email: "leena.shah@email.com", phone: "+91 74123 45678", orders: 12, status: "Active" },
];

const statusStyle = {
  Active: "inline-flex rounded-full bg-rose-100 px-3 py-1 text-[11px] font-semibold text-rose-700",
  Inactive: "inline-flex rounded-full bg-slate-100 px-3 py-1 text-[11px] font-semibold text-slate-700",
};

export default function CustomersPage() {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [customers, setCustomers] = useState(initialCustomers);
  const pageSize = 5;

  const filteredCustomers = useMemo(() => {
    return customers.filter((customer) =>
      customer.name.toLowerCase().includes(search.toLowerCase()) ||
      customer.email.toLowerCase().includes(search.toLowerCase()) ||
      customer.phone.includes(search)
    );
  }, [customers, search]);

  const pages = Math.ceil(filteredCustomers.length / pageSize);
  const visibleCustomers = filteredCustomers.slice((page - 1) * pageSize, page * pageSize);

  return (
    <div className="space-y-6">
      <div className="page-header">
        <h1 className="page-title">Customers</h1>
        <p className="page-subtitle">View customer profiles, order history, and engagement status.</p>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Total customers</p>
          <h2 className="mt-4 text-3xl font-semibold text-slate-900">{customers.length}</h2>
          <p className="mt-3 text-sm text-slate-600">Active shoppers currently registered on the beauty storefront.</p>
        </div>
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Top buyer</p>
          <h2 className="mt-4 text-3xl font-semibold text-slate-900">Meera Patel</h2>
          <p className="mt-3 text-sm text-slate-600">Highest order count with premium beauty cart preferences.</p>
        </div>
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Returning rate</p>
          <h2 className="mt-4 text-3xl font-semibold text-slate-900">68%</h2>
          <p className="mt-3 text-sm text-slate-600">Percentage of repeat customers in the last 30 days.</p>
        </div>
      </div>

      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="relative w-full max-w-md">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <Input
            placeholder="Search by name, email or phone"
            className="pl-10"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </div>
        <Button variant="secondary">
          <Plus className="mr-2 h-4 w-4" /> Add Customer
        </Button>
      </div>

      <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200 text-left text-sm text-slate-700">
            <thead className="bg-slate-50 text-xs uppercase tracking-[0.16em] text-slate-500">
              <tr>
                <th className="px-6 py-4">Name</th>
                <th className="px-6 py-4">Email</th>
                <th className="px-6 py-4">Contact</th>
                <th className="px-6 py-4">Orders</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 bg-white">
              {visibleCustomers.map((customer) => (
                <tr key={customer.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4 font-medium text-slate-900">{customer.name}</td>
                  <td className="px-6 py-4 text-slate-600">{customer.email}</td>
                  <td className="px-6 py-4 text-slate-600">{customer.phone}</td>
                  <td className="px-6 py-4">{customer.orders}</td>
                  <td className="px-6 py-4">
                    <span className={statusStyle[customer.status]}>{customer.status}</span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex flex-wrap gap-2">
                      <Button variant="outline" size="sm">
                        <Eye className="mr-2 h-3.5 w-3.5" />View
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Edit className="mr-2 h-3.5 w-3.5" />Edit
                      </Button>
                      <Button variant="destructive" size="sm" onClick={() => setCustomers(customers.filter((item) => item.id !== customer.id))}>
                        <Trash2 className="mr-2 h-3.5 w-3.5" />Delete
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="flex items-center justify-between rounded-3xl border border-slate-200 bg-white p-4 text-sm text-slate-600 shadow-sm">
        <p>Showing {visibleCustomers.length} of {filteredCustomers.length} customers</p>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" disabled={page === 1} onClick={() => setPage(page - 1)}>
            Previous
          </Button>
          <span>{page} / {pages || 1}</span>
          <Button variant="outline" size="sm" disabled={page >= pages} onClick={() => setPage(page + 1)}>
            Next
          </Button>
        </div>
      </div>
    </div>
  );
}
