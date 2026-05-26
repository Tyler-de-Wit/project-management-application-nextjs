import { Suspense } from "react";
import Loading from "./loading";
import TestWaitComponent from "../components/TestWaitComponent";

export default function MilestonesPage() {
  return (
    <section>
      <h1>Milestones Page</h1>

      <div className="container mt-4">
        <div className="row mb-4">
          <div className="col-6">
            <Suspense fallback={<Loading />}>
              <TestWaitComponent />
            </Suspense>
          </div>
          <div className="col-6">
            <Suspense fallback={<Loading />}>
              <TestWaitComponent />
            </Suspense>
          </div>
        </div>
        <div className="row mb-4">
          <div className="col-6">
            <Suspense fallback={<Loading />}>
              <TestWaitComponent />
            </Suspense>
          </div>
          <div className="col-6">
            <Suspense fallback={<Loading />}>
              <TestWaitComponent />
            </Suspense>
          </div>
        </div>
      </div>
    </section>
  );
}
