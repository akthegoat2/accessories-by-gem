"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { supabase } from "@/lib/supabase";
import { generateSlug } from "@/lib/utils";
import type { Product, Category, BundleItem } from "@/types";

interface ProductFormProps {
  product?: Product;
  categories: Category[];
}

export function ProductForm({ product, categories }: ProductFormProps) {
  const router = useRouter();
  const isEditing = !!product;

  const [name, setName] = useState(product?.name || "");
  const [description, setDescription] = useState(product?.description || "");
  const [price, setPrice] = useState(product?.price?.toString() || "");
  const [categoryId, setCategoryId] = useState(product?.category_id || "");
  const [type, setType] = useState<"single" | "bundle">(product?.type || "single");
  const [allowIndividualPurchase, setAllowIndividualPurchase] = useState(product?.allow_individual_purchase || false);
  const [stockStatus, setStockStatus] = useState(product?.stock_status || "in_stock");
  const [isRequestItem, setIsRequestItem] = useState(product?.is_request_item || false);
  const [isPreOrder, setIsPreOrder] = useState(product?.is_pre_order || false);
  const [preOrderNote, setPreOrderNote] = useState(product?.pre_order_note || "");
  const [featured, setFeatured] = useState(product?.featured || false);
  const [images, setImages] = useState<string[]>(product?.images || [""]);
  const [imageFiles, setImageFiles] = useState<File[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [bundleItems, setBundleItems] = useState<(Partial<BundleItem> & { _key: string })[]>(
    product?.bundle_items?.map((bi) => ({ ...bi, _key: bi.id })) || [{ name: "", price: 0, stock: 0, _key: "new-1" }]
  );

  const [uploadedUrls, setUploadedUrls] = useState<string[]>(product?.images || []);

  const addBundleItem = () => {
    setBundleItems([...bundleItems, { name: "", price: 0, stock: 0, _key: `new-${Date.now()}` }]);
  };

  const removeBundleItem = (key: string) => {
    setBundleItems(bundleItems.filter((bi) => bi._key !== key));
  };

  const updateBundleItem = (key: string, field: string, value: string | number) => {
    setBundleItems(bundleItems.map((bi) => (bi._key === key ? { ...bi, [field]: value } : bi)));
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    for (const file of Array.from(files)) {
      const fileExt = file.name.split(".").pop();
      const fileName = `${Date.now()}-${Math.random().toString(36).substring(2)}.${fileExt}`;

      const { data, error } = await supabase.storage
        .from("product-images")
        .upload(fileName, file);

      if (error) {
        setError("Upload failed: " + error.message + ". Check that the 'product-images' bucket exists and is public.");
        console.error("Supabase upload error:", error);
        continue;
      }

      const { data: { publicUrl } } = supabase.storage
        .from("product-images")
        .getPublicUrl(fileName);

      setUploadedUrls((prev) => [...prev, publicUrl]);
    }
  };

  const removeImage = (index: number) => {
    setUploadedUrls((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    if (!name.trim()) { setError("Product name is required"); setLoading(false); return; }

    try {
      const slug = generateSlug(name) + (isEditing ? "" : `-${Date.now()}`);
      const productData = {
        name: name.trim(),
        slug: isEditing ? product!.slug : slug,
        description,
        price: type === "single" ? (price ? parseFloat(price) : null) : null,
        category_id: categoryId || null,
        images: uploadedUrls,
        type,
        allow_individual_purchase: type === "bundle" ? allowIndividualPurchase : false,
        stock_status: stockStatus,
        is_request_item: isRequestItem,
        is_pre_order: isPreOrder,
        pre_order_note: preOrderNote || null,
        featured,
        updated_at: new Date().toISOString(),
      };

      let productId = product?.id;

      if (isEditing) {
        const { error: updateError } = await supabase
          .from("products")
          .update(productData)
          .eq("id", product.id);

        if (updateError) throw updateError;
      } else {
        const { data, error: insertError } = await supabase
          .from("products")
          .insert(productData)
          .select()
          .single();

        if (insertError) throw insertError;
        productId = data.id;
      }

      if (type === "bundle" && productId) {
        await supabase.from("bundle_items").delete().eq("bundle_id", productId);

        const validItems = bundleItems.filter((bi) => bi.name?.trim());
        if (validItems.length > 0) {
          const { error: biError } = await supabase.from("bundle_items").insert(
            validItems.map((bi) => ({
              bundle_id: productId,
              name: bi.name?.trim(),
              price: bi.price || 0,
              stock: bi.stock || 0,
            }))
          );
          if (biError) throw biError;
        }
      }

      router.push("/admin/products");
      router.refresh();
    } catch (err: any) {
      setError(err.message || "An error occurred");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {error && (
        <div className="p-4 bg-red-50 border border-red-200 rounded-lg text-sm text-red-700">{error}</div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <Input label="Product Name" value={name} onChange={(e) => setName(e.target.value)} required />

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={4}
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-gold focus:border-transparent"
            />
          </div>

          <Select
            label="Category"
            value={categoryId}
            onChange={(e) => setCategoryId(e.target.value)}
            placeholder="Select category"
            options={categories.map((c) => ({ value: c.id, label: c.name }))}
          />

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Type</label>
            <div className="flex gap-3">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="radio" name="type" value="single" checked={type === "single"} onChange={() => setType("single")} className="text-brand-gold" />
                <span className="text-sm">Single Product</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="radio" name="type" value="bundle" checked={type === "bundle"} onChange={() => setType("bundle")} className="text-brand-gold" />
                <span className="text-sm">Bundle</span>
              </label>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          {type === "single" && (
            <Input
              label="Price (₦)"
              type="number"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              placeholder="e.g. 50000"
            />
          )}

          <Select
            label="Stock Status"
            value={stockStatus}
            onChange={(e) => setStockStatus(e.target.value as "in_stock" | "low_stock" | "out_of_stock")}
            options={[
              { value: "in_stock", label: "In Stock" },
              { value: "low_stock", label: "Low Stock" },
              { value: "out_of_stock", label: "Out of Stock" },
            ]}
          />

          <div className="flex items-center gap-4">
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" checked={isRequestItem} onChange={(e) => setIsRequestItem(e.target.checked)} className="text-brand-gold rounded" />
              <span className="text-sm">Request Item</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" checked={isPreOrder} onChange={(e) => setIsPreOrder(e.target.checked)} className="text-brand-gold rounded" />
              <span className="text-sm">Pre-order</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" checked={featured} onChange={(e) => setFeatured(e.target.checked)} className="text-brand-gold rounded" />
              <span className="text-sm">Featured</span>
            </label>
          </div>

          {isPreOrder && (
            <Input label="Pre-order Note" value={preOrderNote} onChange={(e) => setPreOrderNote(e.target.value)} placeholder="e.g. Ships in 2 weeks" />
          )}

          {type === "bundle" && (
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" checked={allowIndividualPurchase} onChange={(e) => setAllowIndividualPurchase(e.target.checked)} className="text-brand-gold rounded" />
              <span className="text-sm">Allow individual item purchase</span>
            </label>
          )}
        </div>
      </div>

      {/* Images */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Images</label>
        <input type="file" accept="image/*" multiple onChange={handleImageUpload} className="text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-medium file:bg-brand-gold/10 file:text-brand-gold hover:file:bg-brand-gold/20" />
        {uploadedUrls.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-3">
            {uploadedUrls.map((url, i) => (
              <div key={i} className="relative w-20 h-20 rounded-lg overflow-hidden border border-gray-200">
                <img src={url} alt="" className="w-full h-full object-cover" />
                <button type="button" onClick={() => removeImage(i)} className="absolute top-0.5 right-0.5 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs">x</button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Bundle Items */}
      {type === "bundle" && (
        <div>
          <div className="flex items-center justify-between mb-3">
            <label className="block text-sm font-medium text-gray-700">Bundle Items</label>
            <Button type="button" variant="ghost" size="sm" onClick={addBundleItem}>+ Add Item</Button>
          </div>
          <div className="space-y-3">
            {bundleItems.map((bi) => (
              <div key={bi._key} className="flex items-center gap-3">
                <input
                  placeholder="Item name"
                  value={bi.name}
                  onChange={(e) => updateBundleItem(bi._key, "name", e.target.value)}
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-gold"
                />
                <input
                  type="number"
                  placeholder="Price"
                  value={bi.price || ""}
                  onChange={(e) => updateBundleItem(bi._key, "price", parseFloat(e.target.value) || 0)}
                  className="w-32 px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-gold"
                />
                <input
                  type="number"
                  placeholder="Stock"
                  value={bi.stock ?? ""}
                  onChange={(e) => updateBundleItem(bi._key, "stock", parseInt(e.target.value) || 0)}
                  className="w-24 px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-gold"
                />
                <button type="button" onClick={() => removeBundleItem(bi._key)} className="text-red-500 hover:text-red-700 p-1">&times;</button>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="flex gap-3 pt-4">
        <Button type="submit" loading={loading} size="lg">
          {isEditing ? "Update Product" : "Create Product"}
        </Button>
        <Button type="button" variant="outline" size="lg" onClick={() => router.back()}>
          Cancel
        </Button>
      </div>
    </form>
  );
}
