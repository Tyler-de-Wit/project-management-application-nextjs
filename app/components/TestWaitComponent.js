const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export default async function TestWaitComponent() {
  await delay(4000);

  return (
    <div className="card">
      <div className="card-body">
        <h2 className="card-title fs-5">Card title</h2>
        <h3 className="card-subtitle mb-2 text-body-secondary fs-6">
          Card subtitle
        </h3>
        <p className="card-text">
          Some quick example text to build on the card title and make up the
          bulk of the card&apos;s content.
        </p>
        <a href="#" className="card-link">
          Card link
        </a>
        <a href="#" className="card-link">
          Another link
        </a>
      </div>
    </div>
  );
}
