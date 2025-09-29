interface Props {
  heading: String;
  description: String;
  b_images: String[];
}

function ChooseUs({ heading, description, b_images }: Props) {
  return (
    <>
      <div className="padding-y-axis">
        <h2 className="text-center primary">{heading}</h2>
        <p className="text-center subtext">{description} </p>
      </div>
      <div className="container text-center">
        <div className="row row-cols-3">
          {b_images.map((b_img) => (
            <div className="col">
              <img src={b_img as string} height="" width="" />
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default ChooseUs;
