/** @format */

import React, { useEffect, useState } from 'react';
import Header from './components/Header';
import Filters from './components/Filters';
import restaurantData from './data';
import RestaurantList from './components/RestaurantList';
const App = () => {
	const [restaurants] = useState(restaurantData);
	const [filtered, setFiltered] = useState(restaurantData);
	const [ratingFilter, setRatingFilter] = useState(0);
	const [paymentFilter, setPaymentFilter] = useState('all');
	const [sortOrder, setSortOrder] = useState('');

	useEffect(() => {
		let result = [...restaurants];
		if (ratingFilter > 0) {
			result = result.filter((res) => res.rating >= ratingFilter);
		}
		if (paymentFilter !== 'all') {
			result = result.filter((res) =>
				res.payment[paymentFilter],
			);
		}
		if (sortOrder === 'asc') {
			result.sort((a, b) => a.cost_for_two - b.cost_for_two);
		} else if (sortOrder === 'desc') {
			result.sort((a, b) => b.cost_for_two - a.cost_for_two);
		}

		setFiltered(result);
	}, [ratingFilter, paymentFilter, sortOrder, restaurants]);

	return (
		<div className="bg-gray-50 min-h-screen">
			<Header />
			<main className="container mx-auto px-4 py-8">
				<Filters
					setPaymentFilter={setPaymentFilter}
					setRatingFilter={setRatingFilter}
					setSortOrder={setSortOrder}
				/>
				<RestaurantList data={filtered}/>
			</main>
		</div>
	);
};

export default App;
