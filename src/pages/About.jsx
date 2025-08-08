import React from 'react'
import ServiceList from '../services/ServiceList'
import { Container, Row, Col, CardSubtitle } from 'reactstrap'
import experienceImg from '../assets/images/experience.png'
import Subtitle from './../shared/subtitle'
import Testimonials from '../components/Testimonial/Testimonials'
import CommonSection from '../shared/CommonSection'

const About = () => {
    return (
        <div>
            <CommonSection title={"About Us"} />
            <section>
                <Container>
                    <Row>
                        <Col lg='6'>
                            <div className="experience__content">
                                <Subtitle subtitle={'Experience'} />
                                <h2>With our all experience <br /> we will serve you</h2>
                                <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit.
                                    <br /> Quas aliquam, hic tempora inventore suscipit unde. </p>
                            </div>

                            <div className="counter__wrapper d-flex align-items-center gap-5">
                                <div className="counter__box">
                                    <span>12k+</span>
                                    <h6>Successful trip</h6>
                                </div>
                                <div className="counter__box">
                                    <span>2k+</span>
                                    <h6>Regular clients</h6>
                                </div>
                                <div className="counter__box">
                                    <span>15</span>
                                    <h6>Year experience</h6>
                                </div>
                            </div>
                        </Col>
                        <Col lg='6'>
                            <div className="experience__img">
                                <img src={experienceImg} alt="" />
                            </div>
                        </Col>
                    </Row>
                </Container>
            </section>
             <section>
                <Container>
                    <Row>
                        <Col lg='3'>
                            <h5 className="services__subtitle">What we serve</h5>
                            <h2 className="services__title">We offer our best services</h2>
                        </Col>
                        <ServiceList />
                    </Row>
                </Container>
            </section>
            <section>
                <Container>
                    <Row>
                        <Col lg='12'>
                            <Subtitle subtitle={'Fans Love'} />
                            <h2 className="testimonial__title">What our fans say about us</h2>
                        </Col>
                        <Col lg='12'>
                            <Testimonials />
                        </Col>
                    </Row>
                </Container>
            </section>
        </div>
    )
}

export default About