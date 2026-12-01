import React from 'react'
import { Link } from 'react-router-dom'
import card1 from '../../assets/card-1.png'
import card2 from '../../assets/card-2.png'
import card3 from '../../assets/card-3.png'

const HeroSection = () => {
    const cards = [
        {
            id: 1,
            image: card1,
            trend: '2025 Trend',
            title: 'Womens Shirt',
        },
        {
            id: 2,
            image: card2,
            trend: '2025 Trend',
            title: 'Womens Dessess',
        },
        {
            id: 3,
            image: card3,
            trend: '2025 Trend',
            title: 'Womens Casuals',
        }

    ]
  return (
    <div className='section__container hero__container'>
        {
            cards.map((card) => (
                <div key={card.id} className='hero__card'>
                    <img src={card.image} alt="" />
                    <div className='hero__content'>
                        <p>{card.trend}</p>
                        <h4>{card.title}</h4>
                        <Link to="/shop">Discover More</Link>
                    </div>
                </div>
            ))
        }
    </div>
  )
}

export default HeroSection