import React from 'react'
import RestaurantCard from './RestaurantCard'

const RestaurantList = ({ data }) => {
  return (
    <div className="grid md:grid-cols-3 gap-6">
        {data.map((item)=>(
            <RestaurantCard key={item.id} data={item}/>
        ))}
    </div>
  )
}

export default RestaurantList