interface Props {
    image: String;
    heading: String;
    tag: String;
    description: String;
}

export default function MeetCeo({image, heading, tag,  description}: Props) {
  return (
    <div>
        <div className="container">
            <div className="flex">
                <div className="left">
                    <div className="img-name">
                        <img className="" src={image as string} height="" width=""/>
                    </div>
                </div>

                <div className="right">
                    <div className="content-main">
                        <span className="text-sky-600 font-medium">{tag}</span>
                        <h2 className="text-black">{heading}</h2>
                        <p className="text-black font-light">{description}</p>
                    </div>

                </div>
            </div>
        </div>
    </div>
  )
}
