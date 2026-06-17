import { Suspense } from "react";
import OrderSummaryContent from "@/components/orders/OrderSummaryContent"; // move your current component here

export default function OrderSummaryPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-surface flex items-center justify-center">
          <span className="material-symbols-outlined text-4xl animate-spin text-primary">
            progress_activity
          </span>
        </div>
      }
    >
      <OrderSummaryContent />
    </Suspense>
  );
}
