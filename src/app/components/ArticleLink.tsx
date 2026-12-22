import { Link } from "react-router";
import clsx from "clsx";
import { articlePath } from "../data/categories";

type ArticleLinkProps = React.PropsWithChildren<{
  /** Category label shown on the card; decides the label on the article page. */
  label: string;
  className?: string;
  onClick?: () => void;
}>;

export default function ArticleLink({ label, className, onClick, children }: ArticleLinkProps) {
  return (
    <Link to={articlePath(label)} onClick={onClick} className={clsx("transition-opacity hover:opacity-80", className ?? "block w-full")}>
      {children}
    </Link>
  );
}
