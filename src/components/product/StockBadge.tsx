import { Badge } from "@/components/ui/Badge";
import { STOCK_STATUS_LABELS, STOCK_STATUS_COLORS } from "@/lib/constants";

interface StockBadgeProps {
  status: string;
  isRequestItem?: boolean;
  isPreOrder?: boolean;
}

export function StockBadge({ status, isRequestItem, isPreOrder }: StockBadgeProps) {
  if (isRequestItem) {
    return <Badge variant="warning">Request Item</Badge>;
  }
  if (isPreOrder) {
    return <Badge variant="gold">Pre-order</Badge>;
  }

  const variant = status === "in_stock" ? "success" : status === "low_stock" ? "warning" : "danger";
  return <Badge variant={variant}>{STOCK_STATUS_LABELS[status] || status}</Badge>;
}
