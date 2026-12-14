namespace $ {
	
	export class $bog_moldoist_storage extends $giper_baza_dict.with({
		Tasks: $giper_baza_list_link.to( ()=>  $bog_moldoist_task),
	}) {
	}
	
}
