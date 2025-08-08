import React, { useState, useContext } from 'react'
import './booking.css'
import { FormGroup, ListGroup, ListGroupItem, Button } from 'reactstrap'
import { useNavigate } from 'react-router-dom'
import { AuthContext } from '../../context/AuthContext'
import { BASE_URL } from '../../utils/config'

const Booking = ({ tour, avgRating }) => {
  const { price, reviews, title } = tour
  const navigate = useNavigate()
  const { user } = useContext(AuthContext)

  const [booking, setBooking] = useState({
    userId: user?._id || '',
    userEmail: user?.email || '',
    tourName: title || '',
    fullName: '',
    phone: '',
    guestSize: 1,
    bookAt: ''
  })

  // Update booking state on input change
  const handleChange = e => {
    const { id, value } = e.target
    setBooking(prev => ({ ...prev, [id]: value }))
  }

  const serviceFee = 10
  const totalAmount = Number(price) * Number(booking.guestSize) + serviceFee

  // Submit booking form handler
  const handleSubmit = async e => {
    e.preventDefault()

    if (!user) {
      return alert('Please sign in to book a tour.')
    }

    // Validate phone number (basic)
    const phoneRegex = /^[0-9]{7,15}$/
    if (!phoneRegex.test(booking.phone)) {
      return alert('Please enter a valid phone number (digits only).')
    }

    // Validate bookAt date
    if (!booking.bookAt) {
      return alert('Please select a booking date.')
    }

    const bookingData = {
      ...booking,
      guestSize: Number(booking.guestSize),
      bookAt: new Date(booking.bookAt).toISOString(),
    }

    try {
      const res = await fetch(`${BASE_URL}/booking`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify(bookingData)
      })

      const result = await res.json()

      if (!res.ok) {
        return alert(result.message || 'Booking failed. Please try again.')
      }

      navigate('/thank-you')
    } catch (error) {
      alert('Something went wrong. Please try again later.')
      console.error('Booking creation error:', error)
    }
  }

  return (
    <div className='booking'>
      <div className="booking__top d-flex align-items-center justify-content-between">
        <h3>${price} <span>/per person</span></h3>
        <span className="tour__rating d-flex align-items-center">
          <i className='ri-star-fill' style={{ color: 'var(--secondary-color)' }}></i>
          {avgRating === 0 ? null : avgRating} ({reviews?.length || 0})
        </span>
      </div>

      <div className="booking__form">
        <h5>Information</h5>
        <form className='booking__info-form' onSubmit={handleSubmit}>
          <FormGroup>
            <input
              type="text"
              placeholder='Full Name'
              id='fullName'
              required
              value={booking.fullName}
              onChange={handleChange}
            />
          </FormGroup>
          <FormGroup>
            <input
              type="tel"
              placeholder='Phone'
              id='phone'
              required
              value={booking.phone}
              onChange={handleChange}
              pattern="[0-9]{7,15}"
              title="Phone number should contain only digits and be 7 to 15 characters long"
            />
          </FormGroup>
          <FormGroup className='d-flex align-items-center gap-3'>
            <input
              type="date"
              id='bookAt'
              required
              value={booking.bookAt}
              onChange={handleChange}
              min={new Date().toISOString().split("T")[0]}
            />
            <input
              type="number"
              placeholder='Guest'
              id='guestSize'
              required
              value={booking.guestSize}
              min={1}
              onChange={handleChange}
            />
          </FormGroup>

          <Button type="submit" className='btn primary__btn w-100 mt-4'>Book Now</Button>
        </form>
      </div>

      <div className="booking__bottom">
        <ListGroup>
          <ListGroupItem className='border-0 px-0'>
            <h5 className='d-flex align-items-center gap-1'>${price} <i className='ri-close-line'></i> 1 person</h5>
            <span>${price}</span>
          </ListGroupItem>
          <ListGroupItem className='border-0 px-0'>
            <h5>Service charge</h5>
            <span>${serviceFee}</span>
          </ListGroupItem>
          <ListGroupItem className='border-0 px-0 total'>
            <h5>Total</h5>
            <span>${totalAmount}</span>
          </ListGroupItem>
        </ListGroup>
      </div>
    </div>
  )
}

export default Booking
