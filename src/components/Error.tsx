import React from "react";
import { useAsyncError, useNavigate, useRouteError } from "react-router-dom";

export default function Error() {
  const err = useRouteError();
  const Navigate = useNavigate();

  const Return = () => {

    
    Navigate(-1);
  };

  const Home = () => {
    Navigate("/");
  };

  //   console.log(err);
  return (
    <div>
      <h1> Looking for Meals </h1>
      <button className="btn" onClick={Return}>
        Go Back
      </button>

      <button className="btn" onClick={Home}>
        Go To Home Page
      </button>
    </div>
  );
}
