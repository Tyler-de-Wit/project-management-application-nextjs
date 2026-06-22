"use client";

import { useState, useEffect } from "react";

export default function LoadStatusComponent({ error, message }) {
  const [visible, setVisible] = useState(true);

  // (If there wasn't an error) Once component is rendered wait 3 seconds then change state to unrender it
  useEffect(() => {
    if (error) {
      return;
    }

    const timer = setTimeout(() => {
      setVisible(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, [error]);

  return (
    visible && (
      <div
        className={`load-status-alert alert border border-2 ${error ? "alert-danger border-danger" : "alert-success border-success"}`}
      >
        <p className="m-0 text-center">{message}</p>
        {message.includes("429") && (
          <p className="m-0 text-center">
            Too many requests. Wait a minute then try again.
          </p>
        )}
        {message.includes("404") && (
          <p className="m-0 text-center">
            Your requested page or data could not be found.
          </p>
        )}
      </div>
    )
  );
}
