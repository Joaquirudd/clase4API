import React from 'react';

function Card({ title, onClick, children }) {
	return (
		<div style={{ border: '1px solid #ccc', borderRadius: '8px', padding: '16px', margin: '16px', boxShadow: '0 2px 8px #eee' }}>
			<h2>{title}</h2>
			<button onClick={onClick} style={{ marginBottom: '12px' }}>Acción</button>
			<div>{children}</div>
		</div>
	);
}

export default Card;
