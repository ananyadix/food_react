import React from 'react'
import './header.css'

const Header = () => {
  return (
    <div className='header'>
      <div className="header-content">
        <h2>Order your favourite food here!</h2>
        <p>Choose your food from our diverse range of dishes, crafted to satisfy every craving and mood.
From sizzling appetizers to hearty main courses and indulgent desserts, our menu offers something for everyone.
Each dish is prepared with fresh ingredients and authentic flavors to ensure a delightful experience.
Whether you prefer classic favorites or want to try something new, you’ll find plenty to explore.
Enjoy the perfect blend of taste, variety, and quality in every bite.</p>
        <button>View Menu</button>
      </div>
    </div>
  )
}

export default Header
