interface Props {
  heading: String;
  description: String;
  image: String;
  icon: {
    icon: String;
    i_text: String;
    i_description: String;
  }[];
}

function BusinessOpp({ heading, description, image, icon }: Props) {
  return (
    <>
      <div className="sub-container about-section padding-y-axis">
        <div className="container text-center">
          <div className="row row-cols-2">
            <div className="pcd-image-wrapper">
              <img src={image as string} height="" width=""></img>
            </div>
            <div className="pcd-content">
              <h2 className="pcd-title">{heading}</h2>
              <p className="pcd-description">{description}</p>
              {icon.map((item, index) => (
                <div className="pcd-info-block row row-cols-2 key={index}">
                  <div className="pcd-icon">
                    <img src={item.icon as string} height="" width=""></img>
                  </div>
                  <div className="pcd-icon-content">
                    <h2 className="patient-title">{item.i_text}</h2>
                    <p>{item.i_description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default BusinessOpp;
