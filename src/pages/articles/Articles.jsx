import React from 'react'
import { useFetch } from '../../hooks/useFetch'
import { NavLink } from 'react-router-dom'

function Articles() {
	const { data : articles, loading, error } = useFetch('http://localhost:3000/articles')

	if (loading) return <div>Loading...</div>
	if (error) return <div>Error: {error}</div>

	return (
		<div>
			{articles && articles.map((article)=>{
				return(
					<div className='card' key={article.id}>
						<h2>Title: {article.title}</h2>
						<p>Author: {article.author}</p>
						<NavLink to={`/articles/${article.id}`}>Read More</NavLink>
					</div>
				)
			})}
		</div>
	)
}

export default Articles