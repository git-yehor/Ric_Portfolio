import React from "react";
import Container  from "react-bootstrap/Container";
import { FaGithub, FaLinkedinIn, FaTwitter, FaStackOverflow, FaCopyright} from "react-icons/fa";



function Footer() {
    return (
        <Container className="footer tc">
                {/** In each URL write the URL of your account*/}
                <a href="https://github.com/ric-padua" target="_blank">
                  <FaGithub  className="icon ma3"/>  
                </a>
                <a href="https://www.linkedin.com/in/ric-vinci-padua-bb733b365/" target="_blank">
                   <FaLinkedinIn  className="icon ma3"/> 
                </a>
                
                <hr/>

                <h6 className="mt3">
                    <FaCopyright  className="copy"/>
                    <a href="https://bluebutterflies.github.io/portfolio/" target="_blank">
                        2023 Ric Vinci Padua <span>Software Developer</span>
                    </a>
                </h6>
        </Container>
    );

}

export default Footer