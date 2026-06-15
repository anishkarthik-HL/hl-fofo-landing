export function OfferBannerSection() {
  return (
    <section className="w-full">
      <a
        href="#"
        onClick={(e) => {
          e.preventDefault();
          window.dispatchEvent(new Event("open-floating-lead-form"));
        }}
        className="block w-full cursor-pointer"
        aria-label="View franchise offer"
      >
        <img
          src="/images/offer-banner.webp"
          alt="HomeLane Franchise Offer"
          className="w-full h-auto block"
          style={{ display: 'block' }}
        />
      </a>
    </section>
  );
}
