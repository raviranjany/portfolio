import Link from "next/link";

export default function NotFound() {
  return <main className="enter-page container-custom min-h-[70vh] pt-40">
    <p className="section-label">404</p>
    <h1 className="section-title">Page not found</h1>
    <div className="mt-8"><Link href="/" className="btn-primary">Back to home</Link></div>
  </main>;
}
