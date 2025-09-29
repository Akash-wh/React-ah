interface Props {
  image: string;
}

function Hero({ image }: Props) {
  return (
    <>
      <div className="bg-auto flex">
        <img className="img-fluid" src={image} height="" width=""></img>
      </div>
    </>
  );
}

export default Hero;
