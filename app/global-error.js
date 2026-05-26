"use client";

export default function GlobalError({ error, reset }) {
  return (
    <html>
      <body className="bg-danger-subtle">
        <section className="py-5">
          <div className="container text-center">
            <h1 className="h1">Global Error</h1>
            <p>{error.message}</p>
            <button className="btn btn-primary" onClick={() => reset()}>
              Retry
            </button>
          </div>
        </section>
      </body>
    </html>
  );
}
