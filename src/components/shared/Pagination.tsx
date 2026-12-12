import Link from "next/link";

export function Pagination({ page = 1, total = 3, basePath }: { page?: number; total?: number; basePath: string }) {
  const pages = Array.from({ length: total }, (_, index) => index + 1);
  return (
    <nav className="pagination" aria-label="Paginación">
      {pages.map((value) =>
        value === page ? (
          <span key={value} className="active" aria-current="page">
            {value}
          </span>
        ) : (
          <Link key={value} href={`${basePath}?pagina=${value}`}>
            {value}
          </Link>
        ),
      )}
    </nav>
  );
}
