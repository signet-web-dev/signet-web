import { IndianRupee, Truck, BadgePercent, Package } from "lucide-react";
import Link from "next/link";

const benefits = [
  {
    title: "Wholesale Pricing",
    description:
      "Tiered pricing structures designed for large-scale procurement and manufacturing needs.",
    icon: IndianRupee,
  },
  {
    title: "Priority Logistics",
    description:
      "Dedicated shipping lanes for bulk shipments to ensure zero downtime for your production line.",
    icon: Truck,
  },
  {
    title: "Custom Core Printing",
    description:
      "Promote your brand with custom-printed tape cores and outer packaging on volume orders.",
    icon: BadgePercent,
  },
];

export default function BulkOrderBenefits() {
  return (
    <section className="bg-surface-container-low py-24">
      <div className="max-w-container-max mx-auto px-gutter-desktop">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div>
            <h2 className="font-headline-lg text-headline-lg text-primary mb-6">
              Bulk Order Benefits
            </h2>

            <div className="space-y-8">
              {benefits.map((benefit) => {
                const Icon = benefit.icon;

                return (
                  <div key={benefit.title} className="flex gap-4">
                    <div className="bg-secondary-container text-on-secondary-container w-12 h-12 flex items-center justify-center rounded-lg shrink-0">
                      <Icon className="w-6 h-6" />
                    </div>

                    <div>
                      <h4 className="font-label-bold text-label-bold mb-1">
                        {benefit.title}
                      </h4>

                      <p className="font-body-md text-body-md text-on-surface-variant">
                        {benefit.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right CTA Card */}
          <div className="bg-white p-1 border border-outline-variant shadow-lg">
            <div className="border-[12px] border-surface-container p-12 text-center space-y-6">
              <Package className="w-16 h-16 mx-auto text-secondary" />

              <h3 className="font-headline-md text-headline-md">
                Start Your Bulk Quote
              </h3>

              <p className="font-body-md text-on-surface-variant">
                Connect with our industrial sales team for a customized proposal
                within 24 hours.
              </p>

              <a
                href="https://wa.me/919876543210"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-primary text-on-primary py-4 rounded font-label-bold text-label-bold hover:bg-secondary transition-colors flex items-center justify-center"
              >
                CONTACT SALES DESK
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
