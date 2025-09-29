interface Props {
  heading: String;
  description: String;
  c_images: String[];
}

function Certificate({ heading, description, c_images }: Props) {
  return (
    <>
      <div className="padding-y-axis">
        <h2 className="text-center primary">{heading}</h2>
        <p className="text-center subtext">{description} </p>
      </div>
      <div className="container text-center">
        <div className="row row-cols-6">
          {c_images.map((c_image) => (
            <div className="col">
              <img src={c_image as string} height="" width=""></img>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default Certificate;
