import React from 'react'
import ServiceList from '../services/ServiceList'
import { Container, Row, Col, CardSubtitle } from 'reactstrap'
import experienceImg from '../assets/images/experience.png'
import Subtitle from '../shared/subtitle'
import Testimonials from '../components/Testimonial/Testimonials'
import CommonSection from '../shared/CommonSection'
import MasonryImagesGallery from '../components/Image-gallery/MasonryImagesGallery'

const Gallery = () => {
    return (
        <div>
            <CommonSection title={"Gallery"} />
            <section>
                <Container>
                    <Row>
                        <Col lg='12'>
                            <Subtitle subtitle={'Gallery'} />
                            <h2 className="gallery__title">Visit our customers tour gallery</h2>
                        </Col>
                        <Col lg='12'>
                            <MasonryImagesGallery />
                        </Col>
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

export default Gallery