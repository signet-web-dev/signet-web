"use client";

const clients = [
  {
    name: "Uber",
    type: "image",
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuBOBtDbhVlaLykDTVghpNrcHVJ_158oEuNTbS5R-cklpQ_eIBCeFIc4GzJwg_538QlzrYqmiGAmTIJrGvK5RJ6xml8f1w1KSI7k9eYVFh_DPF9D228EZEVTK8J4f6UclX2rGQwvoaSiCnLHFP7clkEiaoRAm7nBT35kqFjdeGxM1aNTSWR2yAn05YuHPTc3WfPhbY1ObDa6QhNlr_P7WpvjDbcFzyVY6JPqS5PNr08CmeBMThnRxr_EI1jtPteustKXXswvhHF6z7A",
    className: "h-8",
  },
  {
    name: "Shyam Steel",
    type: "image",
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuD0GJ4l1GmIsa9rvLrdo6fhqHvLyPevWlKK7vq0ZxhsGt6dkMNjyzen5SgyP8MYE8KGOMCJzjCPUO2vgYy3ciD3UkRbZ_MqtyCc6M-lz-et8ppf_FEI1i3Ypi8rE0f0xJPQ2iZ3iJwdvam8U_eVkZr9Qsy0S3cLKxklOkZB5kKoTcaTmKSIkQZ_iVHYKrFWgGx6eMBoRkBd5H4d0fUhpj0Bp4sAUmr-3BiZAfFIJKAdpbqe4IhYO5GeFOoXe1slOWatdK7MarvlZfc",
    className: "h-10",
  },
  {
    name: "CRED",
    type: "text",
    className:
      "font-black italic uppercase tracking-tighter text-2xl text-black/60",
  },
  {
    name: "HALDIRAM'S",
    type: "text",
    className: "font-black uppercase tracking-tight text-2xl text-black/60",
  },
  {
    name: "Swiggy",
    type: "image",
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuCTajsN60N8O2wU1hLawJg-TVbOGWvAGHtiTVXwhXnrZhA9zvJdOVeUDRlwD9qmOWao8htnJ5LeAvMGDv9MRlKoUznzYPPe5nuUR4xYih5npBkkLOHGkxgGzlFh_yarULbcOEB975dHYzS2C55n9-30j7xXezagWhndGYGu6R5biwB3pMT5vWJbfLO5XEiSVeuVdfNpEk65ouVFDPdY84wPgCdb5MpFOOgRUZ5nAsjoWHfZNw5JqvtHp0EtTROuyMO1ehQ5htcOS28",
    className: "h-8",
  },
  {
    name: "LinkedIn",
    type: "image",
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuDsyKykc4oC6Gn88LL7qREudphtLCVUxX_6hxf4Hbm_WBd1k9Ctl9Dp1nUnuj9HwIc6Rhg4UGqabxYQqLWbwBx5sFwgPp8GWQhULjqj-COyVkdjh0_u_vRaoDrv7SNhPb_0WvZSjVme4SDJX8X200i0l_CmfDqPX2pwiB4nZ7zHLhu7AazBxkOtlncJa_Lrp0Lrrmv-d0Rbq8bD1vF2EdCKz4fbAx9Ve5ZTvP4cWmiOIyBqOjLc06I9EA5jNXL_-0yODWHensjaj48",
    className: "h-8",
  },
];

export default function ClientsMarquee() {
  return (
    <section className="border-y border-outline-variant bg-surface-container-low overflow-hidden py-12">
      <div className="relative flex overflow-hidden">
        {/* LEFT FADE */}
        <div className="absolute left-0 top-0 z-10 h-full w-24 bg-gradient-to-r from-surface-container-low to-transparent pointer-events-none" />

        {/* RIGHT FADE */}
        <div className="absolute right-0 top-0 z-10 h-full w-24 bg-gradient-to-l from-surface-container-low to-transparent pointer-events-none" />

        {/* TRACK */}
        <div className="flex min-w-max animate-marquee items-center gap-20 pr-20">
          {[...clients, ...clients].map((client, index) => (
            <div
              key={index}
              className="
                flex
                shrink-0
                items-center
                justify-center
                grayscale
                opacity-70
                transition-all
                duration-300
                hover:grayscale-0
                hover:opacity-100
              "
            >
              {client.type === "image" ? (
                <img
                  src={client.src}
                  alt={client.name}
                  className={`${client.className} w-auto object-contain`}
                />
              ) : (
                <span className={client.className}>{client.name}</span>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
