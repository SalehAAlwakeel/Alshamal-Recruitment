export default function PageHeader({
  title,
  children,
}: {
  title: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="bg-primary-700 text-white">
      <div className="wrap py-12 md:py-16">
        <h1 className="text-balance text-4xl font-extrabold leading-snug md:text-5xl md:leading-snug">
          {title}
        </h1>
        {children && (
          <p className="mt-3 max-w-2xl text-lg leading-relaxed text-primary-100">
            {children}
          </p>
        )}
      </div>
    </div>
  );
}
