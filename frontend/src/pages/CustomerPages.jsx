import { Link } from "react-router-dom";
import { HiArrowUpRight, HiOutlineChatBubbleLeftRight, HiOutlineClipboardDocumentList } from "react-icons/hi2";

export function Orders() {
  return (
    <section className="page-wrap commerce-page flex flex-col items-center justify-center text-center">
      <HiOutlineClipboardDocumentList className="mb-5 h-12 w-12" aria-hidden="true" />
      <h1 className="page-heading">My orders</h1>
      <p className="page-lede">Order history is currently unavailable. Need help with a purchase?</p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Link className="button-primary" to="/contact">Contact Us</Link>
        <Link className="button-outline" to="/products">Continue shopping</Link>
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <section className="page-wrap commerce-page flex flex-col items-center justify-center text-center">
      <HiOutlineChatBubbleLeftRight className="mb-5 h-12 w-12" aria-hidden="true" />
      <h1 className="page-heading">Contact us</h1>
      <p className="page-lede">Reach out on LinkedIn or X. Keep order and payment details out of public posts.</p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <a className="button-primary" href="https://www.linkedin.com/in/amitbhardwaj0/" target="_blank" rel="noopener noreferrer">
          LinkedIn <HiArrowUpRight aria-hidden="true" />
        </a>
        <a className="button-outline" href="https://x.com/Amit_bhardwaj0" target="_blank" rel="noopener noreferrer">
          X (Twitter) <HiArrowUpRight aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
