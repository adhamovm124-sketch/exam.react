import React from 'react'
import about1 from '../../assets/about1.png'
import './Section12.css'
import traktor from '../../assets/traktor.svg'
import zavod from '../../assets/zavod.svg'

const Section12 = () => {
  return (
    <section className='sec12'>
        <img src={about1} alt="" />
        <div className="sec12text">
            <i>About Us</i>
            <h1>We do Creative  <br />Things for Success</h1>
            <p>Simply dummy text of the printing and typesetting industry. Lorem had ceased <br /> 
            to been the industry's standard dummy text ever since the 1500s, when an <br /> 
            unknown printer took a galley. <br /><br />
            Simply dummy text of the printing and typesetting industry. Lorem had ceased <br /> 
            to been the industry's standard dummy text ever since the 1500s, when an <br /> 
            unknown printer took a galley.</p>
            <div className='sec12icons  '>
                <div className='traktor'>
                    <img src={traktor} alt="" />
                    <h2>Modern Agriculture <br />Equipment</h2>
                </div>
                <div className='zavod'>
                    <img src={zavod} alt="" />
                    <h2>No growth <br /> hormones are used</h2>
                </div>
            </div>
            <button className='explore-button'>Explore More</button>
        </div>
    </section>
  )
}

export default Section12