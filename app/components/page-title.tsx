import Link from "next/link";

type PageTitleProps = {
  title: string;
  current: string;
};

export function PageTitle({ title, current }: PageTitleProps) {
  return (
    <div
      className="page-title dark-background"
      style={{ backgroundImage: "url(/assets/img/page-title-bg.jpg)" }}
    >
      <div className="container position-relative">
        <h1>{title}</h1>
        <nav className="breadcrumbs" aria-label="breadcrumb">
          <ol>
            <li>
              <Link href="/">Trang Chủ</Link>
            </li>
            <li className="current">{current}</li>
          </ol>
        </nav>
      </div>
    </div>
  );
}
