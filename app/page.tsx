export default function Inicio() {
  return (
    <main className="mx-auto max-w-xl px-5 py-16">
      <h1 className="text-3xl font-semibold">Mi producto</h1>
      <p className="mt-3 text-neutral-600">
        Cambia este texto por el problema que vas a resolver.
      </p>
      <a
        className="mt-8 inline-block rounded-lg bg-neutral-900 px-5 py-3 text-white"
        href="/api/saludo"
      >
        Probar la conexión
      </a>
    </main>
  );
}
