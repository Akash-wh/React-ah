interface Props {
  image: String;
  heading: String;
  description: String;
  bullets: String[];
  note_image: String;
  note_text: String;
}

function AboutCard({
  image,
  heading,
  description,
  bullets,
  note_image,
  note_text,
}: Props) {
  return (
    <>
      <div className="sub-container about-section padding-y-axis">
        <div className="container text-center">
          <div className="about-container about-container row row-cols-2 img-fluid ">
            <div className="abou-left">
              <div className="container-image-sec">
                <img src={image as string} height="" width="" />
              </div>
            </div>
            <div className="about-right">
              <h2>{heading}</h2>
              <p>{description}</p>
              <div className="bullets">
                {bullets.map((bullet) => (
                  <div className="bullet-wrapper">
                    <span className="bullet-item">✔</span>
                    <span className="bullet-text">{bullet}</span>
                  </div>
                ))}
              </div>
              <div className="about-note row row-cols-2">
                <img
                  className="img-fluid"
                  src={note_image as string}
                  height=""
                  width=""
                />
                <p className="about-note-desc">{note_text}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default AboutCard;
