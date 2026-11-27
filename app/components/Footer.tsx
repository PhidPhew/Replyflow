import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="border-t border-rose">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 text-[15px] text-ink sm:px-8 md:flex-row md:items-start md:justify-between">
        <div>
          <Logo className="text-pine" />
          <p className="mt-3 max-w-md">
            Concept project. Replyflow is not a real product. The stores, people, quotes and
            numbers on this page are made up to show how the page would work.
          </p>
        </div>
        <div className="md:text-right">
          <p>
            Designed and built by{" "}
            <span className="font-semibold text-pine">
              Nannam Studio
            </span>
          </p>
          <p className="mt-1">Shopify is a trademark of Shopify Inc., used here only to describe the concept.</p>
        </div>
      </div>
    </footer>
  );
}
