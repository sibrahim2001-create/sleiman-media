export function Section({ id, children, className = "", alt = false }) {
  return (
    <section
      id={id}
      className={`relative py-20 sm:py-28 ${alt ? "surface-2" : ""} ${className}`}
    >
      <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8">
        {children}
      </div>
    </section>
  );
}
