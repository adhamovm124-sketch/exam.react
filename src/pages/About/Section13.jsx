import React from 'react'
import './Section13.css'
import { IoEllipseOutline } from "react-icons/io5";
import about2 from '../../assets/about2.png'
import shop from '../../assets/shop.png'
import barg from '../../assets/barg.png'
import phone from '../../assets/phone.png'
import cart from '../../assets/cart.png'


const Section13 = () => {
  return (
    <div className='section13'>
        <section className='sec13'>
        <div className="sec13text">
            <i>Why Choose us?</i>
            <h1>We do not buy from the <br />
            open market & traders.</h1>
            <p>Simply dummy text of the printing and typesetting industry. Lorem had ceased <br />
            to been the industry's standard 1500s, when an unknown</p>
            <button className='natural-btn'> <IoEllipseOutline color='#7EB693' size={30} /> 100% Natural Product</button>
            <h3>Simply dummy text of the printing and typesetting <br /> industry Lorem Ipsum</h3>
            <button className='resistance-btn'>  <IoEllipseOutline color='#7EB693' size={30} /> Increases resistance</button>
            <h3>Filling, and temptingly healthy, our Biona Organic <br /> Granola with Wild Berries is just the thing</h3>
        </div>
        <img src={about2} alt="" />
    </section>
    <div className='card-container'>
        <div className="carda">
            <img src={shop} alt="" />
            <h2>Return Policy</h2>
            <p>Simply dummy text of <br /> the printintypesetting <br /> industry.</p>
        </div>
        <div className="carda">
            <img src={barg} alt="" />
            <h2>100% Fresh</h2>
            <p>Simply dummy text of <br /> the printintypesetting <br /> industry.</p>
        </div>
        <div className="carda">
            <img src={phone} alt="" />
            <h2>Support 24/7</h2>
            <p>Simply dummy text of <br /> the printintypesetting <br /> industry.</p>
        </div>
        <div className="carda">
            <img src={cart} alt="" />
            <h2>Secured Payment</h2>
            <p>Simply dummy text of <br /> the printintypesetting <br /> industry.</p>
        </div>
    </div>
    </div>
  )
}

export default Section13