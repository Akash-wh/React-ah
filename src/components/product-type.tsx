interface Props {
  heading: String;
  description: String;
  images: String[];
}

function ProductType({ heading, description, images }: Props) {
  return (
    <>
      <div className="padding-y-axis">
        <h2 className="text-center primary">{heading}</h2>
        <p className="text-center subtext">{description} </p>
      </div>
      <div className="container text-center">
        <div className="row row-cols-4">
          {images.map((p_img) => (
            <div className="col">
              <img src={p_img as string} height="" width="" />
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default ProductType;
