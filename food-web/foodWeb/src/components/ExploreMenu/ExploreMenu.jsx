import React from 'react'
import './ExploreMenu.css'
import {menu_list} from '../../assets/assets'

const ExploreMenu = ({category,setCategory}) => {
  return (
    <div className='explore-menu' id='explore-menu'>
        <h1>Explore Our Menu</h1>
        <p className='explore-menu-text'>Explore our menu and discover a world of flavors made to delight your senses.
From vibrant starters to wholesome meals and decadent desserts, every item is crafted with care.
We bring together the finest ingredients and authentic recipes to create something truly special.
Whether you crave comfort food or want to try something adventurous, we have it all.
Take a journey through taste and find your next favorite dish today.</p>
<div className='explore-menu-list'>
    {
        menu_list.map(
            (item,index)=>{
                return(
                    <div onClick={()=>setCategory(prev=>prev===item.menu_name?"All":item.menu_name)} key={index} className='explore-menu-list-menu'>
                        <img className={category===item.menu_name?"active":""} src={item.menu_image}></img>
                        <p>{item.menu_name}</p>
                    </div>
                )
            }
        )
    }
</div>
<hr></hr>
    </div>
  )
}

export default ExploreMenu
