interface PageHeaderProps {
  section: string;
  title: string;
  description: string;
  note?: string;
}

export function PageHeader({ section, title, description, note }: PageHeaderProps) {
  return (
    <section className="bg-[#172B4D] tech-grid-dark text-[#FFFFFF] border-b border-[#1F3861]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <p className="font-sans text-xs font-medium tracking-widest uppercase text-[#7BA3F7]">
          {section}
        </p>
        <h1 className="mt-4 font-serif text-3xl sm:text-5xl font-semibold tracking-tight text-white max-w-3xl leading-[1.15]">
          {title}
        </h1>
        <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#DCE4EF] max-w-2xl">
          {description}
        </p>
        {note && (
          <p className="mt-5 text-xs text-[#B0BFCF]">
            {note}
          </p>
        )}
      </div>
    </section>
  );
}
