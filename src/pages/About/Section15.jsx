import React from 'react'
import './Section15.css'
import spicy from '../../assets/spicy.png';
import nuts from '../../assets/nuts.png';
import fruits from '../../assets/fruits.png';

const Section15 = () => {
  return (
    <section className='sec15'>
        <i>About Us</i>
        <h1>What We Offer for You</h1>
        <div className="frukts">
            <div className="spicy">
                <img src={spicy} alt="" />
                <h2>Spicy</h2>
            </div>
            <div className="spicy">
                <img src={nuts} alt="" />
                <h2>Nuts & Seeds</h2>
            </div>
            <div className="spicy">
                <img src={fruits} alt="" />
                <h2>Fruits</h2>
            </div>
            <div className="spicy">
                <img src={nuts} alt="" />
                <h2>Vegetable</h2>
            </div>
        </div>
    </section>
  )
}

export default Section15