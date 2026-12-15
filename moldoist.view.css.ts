namespace $.$$ {
	$mol_style_define($bog_moldoist, {
		Sidebar: {
			width: '280px',
			maxWidth: '280px',
			height: '100vh',
			background: {
				color: $mol_theme.card,
			},
			flex: { direction: 'column' },
		},
		AddTask: {
			color: '#cd7f30',
		},
		AddTaskIcon: {
			width: '24px',
			height: '24px',
			borderRadius: '50%',
			backgroundColor: '#cd7f30',
			color: '#0b1e2a',// colorSidebar
			marginRight: '10px',
	    },
		SDHead: {
			justifyContent: 'space-between',
		},
		BHead: {
			justifyContent: 'space-between',
		},
		Body: {
			Head: {
				display: 'none',
			},
		},
		'@': {
			moldoist_sidebar_hidden: {
				true: {
					Sidebar: {
						display: 'none',
					},
					IconB: {
						display: 'flex',
					},
					Body: {
						Head: {
							display: 'flex',
						},
					},
				},
			},
		},
	})
}
