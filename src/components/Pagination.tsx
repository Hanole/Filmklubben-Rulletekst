import Link from "next/link";

type Props = {
  currentPage: number;
  totalPages: number;
  basePath: string;
};

export function Pagination({ currentPage, totalPages, basePath }: Props) {
  if (totalPages <= 1) {
    return null;
  }

  const hrefFor = (page: number) =>
    page === 1 ? basePath : `${basePath}?side=${page}`;

  const hasPrev = currentPage > 1;
  const hasNext = currentPage < totalPages;

  return (
    <nav className="pagination">
      {hasPrev ? (
        <Link
          className="button-link"
          href={hrefFor(currentPage - 1)}
          rel="prev"
        >
          Forrige
        </Link>
      ) : (
        <span className="button-link" aria-disabled="true">
            Forrige
        </span>
      )}

      <span className="pagination_status">
        Side {currentPage} av {totalPages}
      </span>
      {hasNext ? (
        <Link
          className="button-link"
          href={hrefFor(currentPage + 1)}
          rel="next"
        >
          Neste
        </Link>
      ) : (
        <span className="button-link" aria-disabled="true">
            Neste
        </span>
      )}
    </nav>
  );
}
