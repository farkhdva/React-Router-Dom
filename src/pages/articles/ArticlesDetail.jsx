import React from 'react'
import { useParams } from 'react-router-dom'
import { useFetch } from '../../hooks/useFetch'

function ArticlesDetail() {
	const { id } = useParams()
	const { data: article, loading, error } = useFetch(`http://localhost:3000/articles/${id}`)
	return (
		<div>
			{loading && <div>Loading...</div>}
			{error && <div>Error: {error}</div>}
			{article && <>
				<img src={article.image} alt={article.title} />
				<h2>{article.title}</h2>
				<p>By {article.author}</p>
				<p>{article.body}</p>
			</>}
		</div>
	)
}

export default ArticlesDetail