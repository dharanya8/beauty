import { useState } from "react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Search, Star, Trash2, CheckCircle2 } from "lucide-react";

const initialReviews = [
  { id: 1, customer: "Aanya Kapoor", product: "Radiance Glow Serum", rating: 5, comment: "My skin looks luminous after just one week.", date: "Apr 2, 2026", status: "Published" },
  { id: 2, customer: "Rohit Nair", product: "Aloe Repair Shampoo", rating: 4, comment: "Soft lather and gentle fragrance.", date: "Apr 1, 2026", status: "Published" },
  { id: 3, customer: "Sana Iyer", product: "Complexion Correcting Day Cream", rating: 3, comment: "Good texture, but needs more hydration.", date: "Mar 29, 2026", status: "Hidden" },
  { id: 4, customer: "Meera Patel", product: "Velvet Matte Lip Tint", rating: 5, comment: "Long-lasting and elegant finish.", date: "Mar 27, 2026", status: "Published" },
  { id: 5, customer: "Varun Singh", product: "Botanical Hair Oil", rating: 4, comment: "Strong nourishment with a natural scent.", date: "Mar 24, 2026", status: "Published" },
];

const statusStyle = {
  Published: "inline-flex rounded-full bg-emerald-100 px-3 py-1 text-[11px] font-semibold text-emerald-700",
  Hidden: "inline-flex rounded-full bg-slate-100 px-3 py-1 text-[11px] font-semibold text-slate-700",
};

export default function ReviewsPage() {
  const [search, setSearch] = useState("");
  const [reviews, setReviews] = useState(initialReviews);

  const filtered = reviews.filter((review) =>
    review.customer.toLowerCase().includes(search.toLowerCase()) ||
    review.product.toLowerCase().includes(search.toLowerCase()) ||
    review.comment.toLowerCase().includes(search.toLowerCase())
  );

  const toggleStatus = (id) => {
    setReviews(reviews.map((review) => review.id === id ? { ...review, status: review.status === "Published" ? "Hidden" : "Published" } : review));
  };

  const handleDelete = (id) => {
    setReviews(reviews.filter((review) => review.id !== id));
  };

  return (
    <div className="space-y-6">
      <div className="page-header">
        <h1 className="page-title">Reviews</h1>
        <p className="page-subtitle">Moderate product reviews, publish feedback, and remove low quality comments.</p>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Total reviews</p>
          <h2 className="mt-4 text-3xl font-semibold text-slate-900">{reviews.length}</h2>
          <p className="mt-3 text-sm text-slate-600">Review volume across beauty, skincare, and personal care products.</p>
        </div>
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Average rating</p>
          <h2 className="mt-4 text-3xl font-semibold text-slate-900">4.2 / 5</h2>
          <p className="mt-3 text-sm text-slate-600">Consistent positive sentiment from verified customers.</p>
        </div>
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Pending actions</p>
          <h2 className="mt-4 text-3xl font-semibold text-slate-900">2</h2>
          <p className="mt-3 text-sm text-slate-600">Reviews waiting for approval or status updates.</p>
        </div>
      </div>

      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="relative w-full max-w-md">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <Input
            placeholder="Search reviews by customer or product"
            className="pl-10"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </div>
        <Button variant="secondary">
          <CheckCircle2 className="mr-2 h-4 w-4" /> Publish All
        </Button>
      </div>

      <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200 text-left text-sm text-slate-700">
            <thead className="bg-slate-50 text-xs uppercase tracking-[0.16em] text-slate-500">
              <tr>
                <th className="px-6 py-4">Customer</th>
                <th className="px-6 py-4">Product</th>
                <th className="px-6 py-4">Rating</th>
                <th className="px-6 py-4">Comment</th>
                <th className="px-6 py-4">Date</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 bg-white">
              {filtered.map((review) => (
                <tr key={review.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4 font-medium text-slate-900">{review.customer}</td>
                  <td className="px-6 py-4 text-slate-600">{review.product}</td>
                  <td className="px-6 py-4">
                    <div className="inline-flex items-center gap-1 text-amber-500">
                      {Array.from({ length: review.rating }).map((_, index) => (
                        <Star key={index} className="h-4 w-4" />
                      ))}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-slate-600">{review.comment}</td>
                  <td className="px-6 py-4 text-slate-500">{review.date}</td>
                  <td className="px-6 py-4">{<span className={statusStyle[review.status]}>{review.status}</span>}</td>
                  <td className="px-6 py-4">
                    <div className="flex flex-wrap gap-2">
                      <Button variant="outline" size="sm" onClick={() => toggleStatus(review.id)}>
                        {review.status === "Published" ? "Hide" : "Publish"}
                      </Button>
                      <Button variant="destructive" size="sm" onClick={() => handleDelete(review.id)}>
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
    </div>
  );
}
