import Link from "next/link";
import Image from "next/image";

export default function NotFound() {
  return (
    <section className="interior missing">
      <div className="innerLead">
        <div className="innerScenery">
          <Image src="/twilight.webp" fill sizes="100vw" preload alt="" />
        </div>
        <div className="wrap innerCopy">
          <div className="eyebrow">404</div>
          <h1>
            Page <em>not found.</em>
          </h1>
          <Link className="pill" href="/">
            ← Back to Seereen AI
          </Link>
        </div>
      </div>
    </section>
  );
}
