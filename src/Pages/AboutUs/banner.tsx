import React from "react";

interface Props {
  image: String;
}

export default function AboutBanner({ image }: Props) {
  return (
    <div>
      <div className="container text-center">
        <img src={image as string} height="" width="" />
      </div>
    </div>
  );
}
