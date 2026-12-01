import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto grid min-h-[70vh] max-w-xl place-items-center gutter text-center">
      <div>
        <p className="font-mono text-sm text-accent">404</p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight">Página no encontrada</h1>
        <p className="mt-3 text-muted">La página que buscas no existe o fue movida.</p>
        <Link href="/" className="mt-6 inline-block text-sm font-medium text-accent hover:underline">Volver al inicio</Link>
      </div>
    </div>
  );
}
