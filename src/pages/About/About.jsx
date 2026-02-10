import React from 'react';
import Header from '../../components/Header/Header';
import Section11 from '../About/Section11';
import Section12 from '../About/Section12';
import Section13 from '../About/Section13';
import Section14 from '../About/Section14';
import Section15 from '../About/Section15';
import Section10 from '../Home/Section10';
import Footer from '../Home/Footer';


import './About.css';

const About = () => {
    return (
        <>
        <Section11 />
        <Section12 />
        <Section13 />
        <Section14 />
        <Section15 />
        <Section10 />
        <Footer/>
        </>
    );
};

export default About;