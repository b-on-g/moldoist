namespace $.$$ {
	$mol_style_define($bog_moldoist, {
		Sidebar: {
			padding: '10px',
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
			color: 'inherit',// colorSidebar
			marginRight: '10px',
			backgroundColor: 'currentColor',
    		fill: '#0b1e2a',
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
