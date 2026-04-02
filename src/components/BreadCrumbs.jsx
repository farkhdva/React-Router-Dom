import { Link, useLocation } from 'react-router-dom'

function BreadCrumbs() {
	const location = useLocation()
	const links=[]


	const crumbs=location.pathname.split('/')
		.filter((crumb)=> crumb != '')
		.map((crumb)=>{
			links.push(`/${crumb}`)
			return(
				<span className='crumb' key={crumb}>
					<Link to={links.join('')}>{crumb}</Link>
				</span>
			)
		})
	return (
		<div className='breadcrumbs'>{crumbs}</div>
	)
}

export default BreadCrumbs