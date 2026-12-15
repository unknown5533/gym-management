import React, { Suspense } from "react";

/**
 * Loadable HOC for lazy-loaded components
 * Wraps React.lazy with Suspense
 */


///shubham chnages 1
const Loadable = (Component) => (props) => {
  return (
    <Suspense
      fallback={
        <div style={{ padding: "2rem", textAlign: "center" }}>
          Loading...
        </div>
      }
    >
      <Component {...props} />
    </Suspense>
  );
};

export default Loadable;
