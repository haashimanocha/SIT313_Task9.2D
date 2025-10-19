import './Header.css';
import img5 from "./images/img5.webp";
import img6 from "./images/img6.webp";
import img7 from "./images/img7.webp";
function Header()
{
   return (
    <div className='d'>
<div className="d1">Explore
       <div className='e'>
    <p>Home</p>
      <p>Questions</p>
        <p>Articles</p>
          <p>Tutorials</p>
</div>
</div>
<div className="d2">Support
    <div className='e1'>
      <p>FAQs</p>
        <p>Help</p>
          <p>Contact Us</p>
</div>
</div>
<div className="d3">
  Stay Connected
  <div className='im'>
    <img className='im1' src={img5} alt="" />
    <img className='im2' src={img6} alt="" />
    <img className='im2' src={img7} alt="" />
  </div>
</div>

    </div>
  );
}

export default Header;