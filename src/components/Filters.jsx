/** @format */

import React from 'react';

const Filters = ({ setRatingFilter, setPaymentFilter, setSortOrder }) => {
	return (
		<div className="bg-white p-6 rounded-xl shadow-md mb-8">
			<h2 className="text-xl font-bold mb-4">Filters</h2>
			{/* rating */}
			<div className="mb-4">
				{[1, 2, 3, 4].map((rating) => (
					<button
						key={rating}
						className="px-3 py-2 m-1 bg-gray-200 rounded cursor-pointer hover:bg-gray-400"
                        onClick={()=>setRatingFilter(rating)}>
						{rating}+Stars
					</button>
				))}
			</div>
			{/* payment */}
			<div className="mb-4">
				{['all', 'cash', 'card', 'upi'].map((payment) => (
					<button
						key={payment}
						className="px-3 py-2 m-1 bg-gray-200 rounded cursor-pointer hover:bg-gray-400"
                        onClick={()=>setPaymentFilter(payment)}>
						{payment}
					</button>
				))}
			</div>

			{/* sorting */}
			<div>
				<button className="px-3 py-2 m-1 bg-gray-200 rounded cursor-pointer hover:bg-gray-400"
                onClick={()=>setSortOrder("asc")}>
					Low to High
				</button>
				<button className="px-3 py-2 m-1 bg-gray-200 rounded cursor-pointer hover:bg-gray-400"
				  onClick={()=>setSortOrder("desc")}>
					High to Low
				</button>
			</div>
		</div>
	);
};

export default Filters;
