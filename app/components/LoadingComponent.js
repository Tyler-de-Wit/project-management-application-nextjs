import LoadingSpinner from "./LoadingSpinner";

export default function LoadingComponent({ message }) {
  return (
    <>
      <p className="text-center fs-3">{message}</p>
      <LoadingSpinner />
    </>
  );
}
