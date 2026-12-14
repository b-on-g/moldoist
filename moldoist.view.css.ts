namespace $.$$ {

	// '@': {
	// 		mol_theme: {
	// 			'$mol_theme_light': {
	// 				'--mol_theme_back': '#ebded4',
	// 			},
	// 		},
	// 	},
	
	$mol_style_define($bog_moldoist, {
		'@': {
			'moldoist_sidebar_hidden': {
				"true": {
					Sidebar:{
						display: 'none',
					},
					IconB:{
						display:'flex'
					}
				}
			},
		},
		background: {
			color: $mol_theme.back
			
		},
		Sidebar: {
			width: '280px',
			maxWidth: '280px',
			height: '100vh',
			backgroundColor: '#272624',
		},
		IconB:{
			display:'none'
		}

	})
}
