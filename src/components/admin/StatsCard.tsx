import type { ReactNode } from "react";
import { Card, CardContent } from "@/components/ui/Card";

interface StatsCardProps {
  title: string;
  value: string | number;
  icon: ReactNode;
  trend?: string;
}

export function StatsCard({ title, value, icon, trend }: StatsCardProps) {
  return (
    <Card>
      <CardContent className="p-5">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs text-gray-500 uppercase tracking-wider font-medium">{title}</p>
            <p className="text-2xl font-bold text-brand-black mt-1">{value}</p>
            {trend && <p className="text-xs text-green-600 mt-1">{trend}</p>}
          </div>
          <div className="p-3 bg-brand-gold/10 rounded-lg text-brand-gold">
            {icon}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
