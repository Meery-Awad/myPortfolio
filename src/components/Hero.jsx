
import waving from '../images/waving.gif'
import './Hero.scss'

const Hero =() => {
  return (
    <div className="greet">
      <h1 className="font-28px">Hello.. I am Meery   <i ><img src={waving} alt="waving " /></i></h1>
      <h2 className="font-36px">I am a Software Engineer | Full Stack Web Developer </h2>
    </div>
  );
}
export default Hero;