export default function LoadStatusComponent({ error, message }) {
  return (
    <div className={`alert ${error ? "alert-danger" : "alert-success"}`}>
      <p className="m-0 text-center">{message}</p>
    </div>
  );
}
