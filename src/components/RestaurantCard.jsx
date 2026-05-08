import React from "react";

const RestaurantCard = ({ data }) => {
  const renderStars = (rating) => {
    const full = Math.floor(rating);
    const half = rating % 1 >= 0.5;

    let stars = [];
    for (let i = 0; i < 5; i++) {
      if (i < full) stars.push("★");
      else if (i === full && half) stars.push("☆");
      else stars.push("✩");
    }
    return stars.join(" ");
  };

  return (
    <div className="bg-white rounded-xl shadow-md p-4 hover:scale-105 transition">
      <img
        src={data.image}
        alt={data.name}
        className="w-full h-40 object-cover rounded"
      />

      <h3 className="font-bold mt-2">{data.name}</h3>
      <p className="text-sm text-gray-500">{data.address}</p>

      <p className="text-yellow-500">{renderStars(data.rating)}</p>

      <div className="flex flex-wrap gap-1 my-2">
        {data.categories.map((c, i) => (
          <span key={i} className="bg-gray-100 px-2 py-1 text-xs rounded">
            {c}
          </span>
        ))}
      </div>

      <div className="flex justify-between">
        <span className="text-red-500 font-bold">
          ₹{data.cost_for_two}
        </span>

        <span className="text-green-500 text-sm">
          {data.payment.card && "💳"}
          {data.payment.cash && "💵"}
          {data.payment.upi && "📱"}
        </span>
      </div>
    </div>
  );
};

export default RestaurantCard;