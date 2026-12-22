import Link from "next/link";
import Arrow from "~/components/Arrow";
import Page from "~/components/Page";

export default function NotFound() {
  return (
    <Page title="Page not found." lead="There is nothing at this address.">
      <Link href="/" className="btn btn-primary">
        Back to home <Arrow />
      </Link>
    </Page>
  );
}
