"use client";

import { useState } from "react";
import { ShoppingCart, Check } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { useCart } from "@/contexts/CartContext";
import { formatPrice } from "@/lib/utils";
import type { BundleItem } from "@/types";

interface BundleOptionsProps {
  bundleId: string;
  bundleName: string;
  bundleImage: string;
  items: BundleItem[];
  allowIndividualPurchase: boolean;
}

export function BundleOptions({ bundleId, bundleName, bundleImage, items, allowIndividualPurchase }: BundleOptionsProps) {
  const { addItem } = useCart();
  const [selectedItems, setSelectedItems] = useState<Record<string, number>>({});
  const [selectAll, setSelectAll] = useState(!allowIndividualPurchase);

  const bundleTotal = items.reduce((sum, item) => sum + item.price, 0);

  const toggleItem = (itemId: string) => {
    setSelectedItems((prev) => ({
      ...prev,
      [itemId]: prev[itemId] ? 0 : 1,
    }));
  };

  const updateQty = (itemId: string, qty: number) => {
    setSelectedItems((prev) => ({
      ...prev,
      [itemId]: Math.max(0, qty),
    }));
  };

  const handleBuySet = () => {
    items.forEach((item) => {
      addItem({
        id: `${bundleId}-${item.id}`,
        product_id: bundleId,
        name: `${bundleName} - ${item.name}`,
        price: item.price,
        quantity: 1,
        image: bundleImage,
        type: "bundle",
        bundle_item_id: item.id,
        bundle_item_name: item.name,
      });
    });
  };

  const handleBuySelected = () => {
    items.forEach((item) => {
      const qty = selectedItems[item.id] || 0;
      if (qty > 0) {
        addItem({
          id: `${bundleId}-${item.id}`,
          product_id: bundleId,
          name: `${bundleName} - ${item.name}`,
          price: item.price,
          quantity: qty,
          image: bundleImage,
          type: "bundle",
          bundle_item_id: item.id,
          bundle_item_name: item.name,
        });
      }
    });
  };

  const selectedCount = Object.values(selectedItems).filter((q) => q > 0).length;
  const selectedTotal = items
    .filter((item) => (selectedItems[item.id] || 0) > 0)
    .reduce((sum, item) => sum + item.price * (selectedItems[item.id] || 0), 0);

  return (
    <div className="bg-gray-50 rounded-xl p-5 sm:p-6">
      <h3 className="text-lg font-semibold text-brand-black mb-4">Bundle Items</h3>

      <div className="space-y-3 mb-6">
        {items.map((item) => (
          <div key={item.id} className="flex items-center justify-between bg-white rounded-lg p-3 sm:p-4 border border-gray-100">
            <div className="flex items-center gap-3">
              {allowIndividualPurchase && (
                <input
                  type="checkbox"
                  checked={(selectedItems[item.id] || 0) > 0}
                  onChange={() => toggleItem(item.id)}
                  className="w-4 h-4 rounded border-gray-300 text-brand-gold focus:ring-brand-gold"
                />
              )}
              <div>
                <p className="text-sm font-medium text-brand-black">{item.name}</p>
                <p className="text-sm font-semibold text-brand-gold">{formatPrice(item.price)}</p>
              </div>
            </div>

            {allowIndividualPurchase && (selectedItems[item.id] || 0) > 0 && (
              <div className="flex items-center gap-2">
                <button
                  onClick={() => updateQty(item.id, (selectedItems[item.id] || 1) - 1)}
                  className="w-7 h-7 rounded-full border border-gray-300 flex items-center justify-center text-sm hover:bg-gray-100"
                >
                  -
                </button>
                <span className="text-sm font-medium w-6 text-center">{selectedItems[item.id]}</span>
                <button
                  onClick={() => updateQty(item.id, (selectedItems[item.id] || 0) + 1)}
                  className="w-7 h-7 rounded-full border border-gray-300 flex items-center justify-center text-sm hover:bg-gray-100"
                >
                  +
                </button>
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="space-y-3">
        <Button
          onClick={handleBuySet}
          className="w-full"
          size="lg"
        >
          <ShoppingCart className="w-4 h-4 mr-2" />
          Buy Full Set - {formatPrice(bundleTotal)}
        </Button>

        {allowIndividualPurchase && selectedCount > 0 && (
          <Button
            onClick={handleBuySelected}
            variant="outline"
            className="w-full"
            size="lg"
          >
            <Check className="w-4 h-4 mr-2" />
            Add Selected ({selectedCount}) - {formatPrice(selectedTotal)}
          </Button>
        )}

        {allowIndividualPurchase && (
          <p className="text-xs text-gray-400 text-center mt-2">
            Select individual items above or buy the complete set.
          </p>
        )}
        {!allowIndividualPurchase && (
          <p className="text-xs text-gray-400 text-center mt-2">
            This bundle is only available as a complete set.
          </p>
        )}
      </div>
    </div>
  );
}
