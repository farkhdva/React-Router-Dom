import { NavLink, Outlet } from 'react-router-dom'

function ContactLayout() {
	return (
		<div>
			<h1>Contact</h1>
			<p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Exercitationem qui reiciendis recusandae tempore blanditiis, reprehenderit cum eveniet numquam labore porro fugit doloribus pariatur! Inventore voluptatem nostrum saepe hic cupiditate iste.
				Provident officiis, sunt impedit similique incidunt officia rerum laborum, at et quam non soluta consequatur dolores ipsam tempore nemo vel molestiae dolorum. Sapiente ipsa id amet commodi atque, repellat ad!
				Quo nisi veniam exercitationem voluptatem blanditiis saepe, placeat pariatur et odio corrupti nihil quam praesentium animi adipisci explicabo consequatur repellat consectetur dolore! Eveniet dolores sed quos laboriosam similique fugiat sunt!</p>

			<nav>
				<NavLink to="faq">FAQ</NavLink>
				<NavLink to="form">Form</NavLink>
			</nav>
			<Outlet/>
		</div>
	)
}

export default ContactLayout