import React from "react";
import { Container, Row, Col, Image } from "react-bootstrap";

import ProfilImage from "./profilImage.jpg";

function About() {
    return (
        <div className="about tc">
            <Container>
                <Row className="tc">
                    <Col sm={"12"} md={"6"} xs={"12"}>
                        <Image src={ProfilImage} roundedCircle fluid className="imgLogo" />
                    </Col>
                    <Col className="tc" sm={"12"} md={"6"} xs={"12"}>
                        <div className="tc animate__animated animate__zoomInUp animate__delay-2s">
                            <div className="titleAbout tc">
                                <h1>
                                    About me
                                </h1>
                            </div>

                            <div className="description f3">
                                    {/**Write how are you*/}
                                    I am Ric from Philippines, Software Engineer(AI Focused).<br />
                                    I have some experience in LLM based AI system development, CRM, and project management.<br />
                                    I value the attitude of continuous daily learning: first observing the field, summarizing the challenge in a single sentence, and quickly creating a minimal prototype that contains only the essential elements. I then verify how it is actually used, repeating cycles of improvement and testing. I use AI as a tool, applying it appropriately to accelerate research and drafting, while ensuring that the final decisions are always corrected and refined based on on-site measurements and validations. Through this iterative process, I aim to systematize continuous improvement and steadily reduce everyday burdens.
                                    Through my research in the Advanced Course, my short-term study abroad experience, and freelance contract work, I have consistently focused on user centered design.
                                    "
                            </div>
                        </div>
                    </Col>
                </Row> 
            </Container>
            
        </div>
        
    );
}

export default About