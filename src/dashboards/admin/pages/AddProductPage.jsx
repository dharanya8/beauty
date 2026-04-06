import { useState } from "react"; // updated
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowLeft, Upload, X, Plus } from "lucide-react";
import { useLocalProducts } from "@/hooks/useLocalProducts";
import { useToast } from "@/hooks/use-toast";

const categoryOptions = ["Skincare", "Haircare", "Makeup", "Fragrance", "Wellness"];
const brandOptions = ["Luna Beauty", "Glow Ritual", "SilkAura", "Botaniq", "Velvet Bloom"];
const usageOptions = ["Daily", "Night", "Weekly", "Travel Size"];
const skinHairOptions = ["Dry", "Oily", "Combination", "Normal", "Sensitive", "All Hair Types", "Curly", "Straight"];

const selectClass = "flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

export default function AddProductPage() {
  const navigate = useNavigate();
  const { addProduct, clearAllProducts } = useLocalProducts();
  const { toast } = useToast();

  const [form, setForm] = useState({
    name: "",
    category: "Skincare",
    brand: "Luna Beauty",
    price: "",
    discount: "",
    stock: "",
    description: "",
    ingredients: "",
    usage: "Daily",
    skinHairType: "Dry",
    images: [],
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({ ...prev, [name]: type === "checkbox" ? checked : value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files || []);
    files.forEach((file) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        setForm((prev) => ({ ...prev, images: [...prev.images, reader.result] }));
        if (errors.images) setErrors((prev) => ({ ...prev, images: "" }));
      };
      reader.readAsDataURL(file);
    });
    e.target.value = "";
  };

  const removeImage = (index) => {
    setForm((prev) => ({ ...prev, images: prev.images.filter((_, idx) => idx !== index) }));
  };

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = "Required";
    if (!form.price || Number(form.price) <= 0) errs.price = "Required";
    if (!form.stock && form.stock !== "0") errs.stock = "Required";
    if (!form.description.trim()) errs.description = "Required";
    if (!form.ingredients.trim()) errs.ingredients = "Required";
    if (form.images.length === 0) errs.images = "Add at least one image";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate() || submitting) return;

    setSubmitting(true);

    const price = Number(form.price);
    const discount = Number(form.discount) || 0;
    const finalPrice = discount > 0 ? price - Math.round((price * discount) / 100) : price;

    const product = {
      id: `beauty-${Date.now()}`,
      name: form.name.trim(),
      category: form.category,
      brand: form.brand,
      price: finalPrice,
      discount,
      stock: Number(form.stock),
      description: form.description.trim(),
      ingredients: form.ingredients.trim(),
      usage: form.usage,
      skinHairType: form.skinHairType,
      images: form.images,
      thumbnail: form.images[0] || "",
    };

    const result = await addProduct(product);
    setSubmitting(false);

    if (result.ok) {
      toast({ title: "Product added", description: `${product.name} is live in the catalog.` });
      navigate("/admin/products");
      return;
    }

    if (result.reason === "quota") {
      const confirmClear = window.confirm("Browser storage is full. Clear existing product data to continue?");
      if (confirmClear) {
        clearAllProducts();
        toast({ title: "Storage cleared", description: "Please add the product again." });
      }
      return;
    }

    toast({ title: "Save failed", description: "Unable to add product. Try again.", variant: "destructive" });
  };

  return (
    <div className="space-y-5 max-w-3xl">
      <div className="flex items-center gap-4">
        <button onClick={() => navigate("/admin/products")} className="p-2 hover:bg-secondary rounded-lg">
          <ArrowLeft className="h-5 w-5" />
        </button>
        <div>
          <h1 className="text-lg font-semibold text-foreground">Add New Product</h1>
          <p className="text-sm text-muted-foreground">Create a new product listing for the store</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Basic Info */}
        <div className="border border-border rounded-lg p-5 space-y-4 bg-card">
          <h3 className="text-base font-semibold text-foreground">Basic Information</h3>
          <div>
            <label className="block text-sm font-medium text-foreground mb-1.5">Product Name *</label>
            <Input name="name" value={form.name} onChange={handleChange} placeholder="e.g. Red Silk Banarasi Saree" />
            {errors.name && <p className="text-xs text-destructive mt-1">{errors.name}</p>}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-1.5">Category *</label>
              <select name="category" value={form.category} onChange={handleCategoryChange} className={selectClass}>
                {categoryOptions.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-1.5">Subcategory *</label>
              <select name="subCategory" value={form.subCategory} onChange={handleChange} className={selectClass}>
                <option value="">Select subcategory</option>
                {currentSubcategories.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
              {errors.subCategory && <p className="text-xs text-destructive mt-1">{errors.subCategory}</p>}
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-foreground mb-1.5">Description *</label>
            <textarea
              name="description" value={form.description} onChange={handleChange} rows={3}
              placeholder="Describe the product..."
              className="flex w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />
            {errors.description && <p className="text-xs text-destructive mt-1">{errors.description}</p>}
          </div>
        </div>

        {/* Pricing */}
        <div className="border border-border rounded-lg p-5 space-y-4 bg-card">
          <h3 className="text-base font-semibold text-foreground">Pricing & Inventory</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-1.5">Price (₹) *</label>
              <Input name="price" type="number" min="0" value={form.price} onChange={handleChange} placeholder="12999" />
              {errors.price && <p className="text-xs text-destructive mt-1">{errors.price}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-1.5">MRP (₹) *</label>
              <Input name="mrp" type="number" min="0" value={form.mrp} onChange={handleChange} placeholder="18999" />
              {errors.mrp && <p className="text-xs text-destructive mt-1">{errors.mrp}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-1.5">Stock *</label>
              <Input name="stock" type="number" min="0" value={form.stock} onChange={handleChange} placeholder="50" />
              {errors.stock && <p className="text-xs text-destructive mt-1">{errors.stock}</p>}
            </div>
          </div>
          {form.price && form.mrp && Number(form.mrp) > 0 && (
            <div className="bg-secondary rounded-md px-4 py-2.5">
              <span className="text-sm text-muted-foreground">Discount: </span>
              <span className="text-sm font-semibold text-accent">
                {Math.round(((Number(form.mrp) - Number(form.price)) / Number(form.mrp)) * 100)}% OFF
              </span>
            </div>
          )}
        </div>

        {/* Product Details */}
        <div className="border border-border rounded-lg p-5 space-y-4 bg-card">
          <h3 className="text-base font-semibold text-foreground">Product Details</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {form.category !== "Jewellery" && (
              <div>
                <label className="block text-sm font-medium text-foreground mb-1.5">Fabric *</label>
                <select name="fabric" value={form.fabric} onChange={handleChange} className={selectClass}>
                  <option value="">Select fabric</option>
                  {(fabricOptions[form.category] || []).map((f) => <option key={f} value={f}>{f}</option>)}
                </select>
                {errors.fabric && <p className="text-xs text-destructive mt-1">{errors.fabric}</p>}
              </div>
            )}
            <div>
              <label className="block text-sm font-medium text-foreground mb-1.5">Color *</label>
              <select name="color" value={form.color} onChange={handleChange} className={selectClass}>
                <option value="">Select color</option>
                {colorOptions.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
              {errors.color && <p className="text-xs text-destructive mt-1">{errors.color}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-1.5">Work</label>
              <select name="work" value={form.work} onChange={handleChange} className={selectClass}>
                <option value="">Select work type</option>
                {(workOptions[form.category] || []).map((w) => <option key={w} value={w}>{w}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-1.5">Pattern</label>
              <select name="pattern" value={form.pattern} onChange={handleChange} className={selectClass}>
                <option value="">Select pattern</option>
                {(patternOptions[form.category] || []).map((p) => <option key={p} value={p}>{p}</option>)}
              </select>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-foreground mb-1.5">Available Sizes</label>
            <div className="flex flex-wrap gap-2">
              {sizeOptions.map((size) => (
                <button key={size} type="button" onClick={() => toggleSize(size)}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors ${
                    form.sizes.includes(size)
                      ? "bg-primary text-primary-foreground border-primary"
                      : "bg-background text-foreground border-border hover:bg-secondary"
                  }`}>
                  {size}
                </button>
              ))}
            </div>
          </div>
        </div>

        <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900 mb-4">Images</h2>
          <div className="grid gap-4 sm:grid-cols-3">
            {form.images.map((image, index) => (
              <div key={index} className="group relative overflow-hidden rounded-3xl border border-slate-200 bg-slate-50">
                <img src={image} alt={`Preview ${index + 1}`} className="h-48 w-full object-cover" />
                <button
                  type="button"
                  onClick={() => removeImage(index)}
                  className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white text-rose-600 shadow-sm transition hover:bg-rose-50"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            ))}
            <label className="flex min-h-[190px] flex-col items-center justify-center gap-3 rounded-3xl border-dashed border-2 border-slate-300 bg-slate-50 p-4 text-center text-slate-500 transition hover:border-rose-300 hover:text-rose-600">
              <Upload className="h-6 w-6" />
              <span className="text-sm">Upload product images</span>
              <span className="text-[11px] text-slate-400">Supports PNG, JPG, JPEG</span>
              <input type="file" accept="image/*" multiple onChange={handleImageUpload} className="hidden" />
            </label>
          </div>
          {errors.images && <p className="text-xs text-rose-600">{errors.images}</p>}
        </section>

        <Button type="submit" className="w-full" disabled={submitting}>
          {submitting
            ? <><span className="animate-spin mr-2 inline-block w-4 h-4 border-2 border-white border-t-transparent rounded-full" />Saving & compressing images...</>
            : <><Plus className="w-4 h-4 mr-2" />Add Product</>
          }
        </Button>
      </form>
    </div>
  );
}