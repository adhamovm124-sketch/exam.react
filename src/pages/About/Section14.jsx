import React from 'react'
import './Section14.css';
import member1 from '../../assets/member1.png';
import member2 from '../../assets/member2.png';
import member3 from '../../assets/member3.png';
import { FaFacebook } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";




const Section14 = () => {
  return (
    <section className='sec14'>
        <i>Team</i>
        <h1>Our Organic Experts</h1>
        <p>Simply dummy text of the printing and typesetting industry. Lorem had ceased to been the industry's <br />
        standard dummy text ever since the 1500s, when an unknown printer took a galley.</p>
        <div className="team-members">
            <div className='member1'>
                <img src={member1} alt="" />
                <h3>Giovani Bacardo</h3>
                <div className='icons'>
                    <i>Farmer</i>
                    <div className='icons2'>
                    <FaFacebook  size={20}/>
                    <FaTwitter size={20}/>
                    </div>
                </div>
            </div>
            <div className='member2'>
                <img src={member2} alt="" />
                <h3>Marianne Loreno</h3>
                <div className='icons'>
                    <i>Designer</i>
                    <div className='icons2'>
                    <FaInstagram size={20}/> 
                    <FaFacebook size={20}/>
                    <FaTwitter size={20}/>
                    </div>
                </div>
            </div>
            <div className='member1'>
                <img src={member3} alt="" />
                <h3>Riga Pelore</h3>
                <div className='icons'>
                    <i>Farmer</i>
                    <div className='icons2'>
                    <FaInstagram size={20}/>
                    <FaFacebook size={20}/>
                    <FaTwitter size={20}/>
                    </div>
                </div>
            </div>
        </div>
    </section>
  )
}

export default Section14