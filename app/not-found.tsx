import Link from "next/link";

export default function NotFound() {
  return (
    <section className="panel">
      <h1>Game Not Found</h1>
      <p>ไม่พบเกมที่คุณเลือก ลองกลับไปดูในหน้า catalog อีกครั้ง</p>
      <Link href="/all-games" className="button button-primary">
        Back to All Games
      </Link>
    </section>
  );
}
