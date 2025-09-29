interface Props {
  heading: String;
  description: String;
  images: String[];
}

function Cards({ heading, description, images }: Props) {
  return (
    <>
      <div className="padding-y-axis">
        <h2 className="text-center primary">{heading}</h2>
        <p className="text-center subtext">{description}</p>
      </div>
      <div className="container text-center">
        <div className="row row-cols-5">
          {images.map((item) => (
            <div className="col">
              <img src={item as string} height="" width=""></img>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default Cards;
