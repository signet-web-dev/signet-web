export default function Testimonials() {
  const testimonials = [
    {
      id: 1,
      name: "Graham N.",
      reviewTitle: "GOOD VALUE AND SERVICE",
      review: "good value and service",
      product: "Signet's Silver Staple Polyethylene Rope Spool 12mm x 100m",
      image:
        "https://cdn-yotpo-images-production.yotpo.com/Product/222007142/157527421/square.jpg",
    },
    {
      id: 2,
      name: "Cedella T.",
      reviewTitle: "ALWAYS GREAT SERVICE AND FAST",
      review: "Always great service and fast delivery",
      product: "Signet",
      image: null,
    },
    {
      id: 3,
      name: "Cedella T.",
      reviewTitle: "GOOD PRODUCT, GREAT PRICE",
      review: "Glides across paper and good colour blue",
      product: "Bic Ball-Point Pens - Blue",
      image:
        "https://cdn-yotpo-images-production.yotpo.com/Product/221998676/157518830/square.jpg",
    },
  ];

  return (
    <section className="bg-surface-container-low py-20">
      <div className="max-w-container-max mx-auto px-gutter-desktop">
        {/* TOP BAR */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5 mb-10">
          {/* REVIEWS SUMMARY */}
          <div className="flex items-center gap-3">
            <div className="flex items-center text-secondary-fixed-dim text-3xl tracking-wide">
              ★★★★★
            </div>

            <span className="text-body-lg text-primary">9582 reviews</span>
          </div>

          {/* CTA */}
          <button
            className="
              text-body-lg
              text-primary
              transition-opacity
              duration-250
              hover:opacity-70
            "
          >
            See all reviews
          </button>
        </div>

        {/* TESTIMONIAL GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="
                bg-surface
                border
                border-outline-variant
                rounded-xl
                p-8
                min-h-[420px]
                flex
                flex-col
                transition-all
                duration-250
                hover:shadow-soft
              "
            >
              {/* REVIEWER */}
              <div className="flex items-center gap-2 mb-5">
                <span className="font-semibold text-primary">
                  {testimonial.name}
                </span>

                <span className="text-on-surface-variant">Verified Buyer</span>
              </div>

              {/* STARS */}
              <div className="text-secondary-fixed-dim text-2xl mb-5">
                ★★★★★
              </div>

              {/* TITLE */}
              <h3
                className="
                  font-headline
                  text-headline-lg
                  text-primary
                  uppercase
                  leading-tight
                  mb-4
                "
              >
                {testimonial.reviewTitle}
              </h3>

              {/* REVIEW */}
              <p
                className="
                  text-body-lg
                  text-on-surface
                  leading-relaxed
                "
              >
                {testimonial.review}
              </p>

              {/* PRODUCT */}
              <div className="mt-auto pt-10 flex items-center gap-4">
                {testimonial.image && (
                  <img
                    src={testimonial.image}
                    alt={testimonial.product}
                    className="
                      w-10
                      h-10
                      object-cover
                      rounded-md
                      shrink-0
                    "
                  />
                )}

                <span
                  className="
                    text-body-md
                    text-on-surface-variant
                  "
                >
                  {testimonial.product}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
