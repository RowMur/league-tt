import Link from "next/link";

type Crumb = {
  label: string;
  href?: string;
};

type Props = {
  crumbs: Crumb[];
};

export const Breadcrumb = (props: Props) => {
  return (
    <div className="flex gap-2 text-sm mb-8 flex-wrap">
      {props.crumbs.map((crumb, index) => {
        const isLast = index === props.crumbs.length - 1;
        return (
          <span key={index} className="crumb">
            {crumb.href && !isLast ? (
              <Link href={crumb.href}>{crumb.label}</Link>
            ) : (
              crumb.label
            )}
            {!isLast && <span> &gt;</span>}
          </span>
        );
      })}
    </div>
  );
};
