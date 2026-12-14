namespace $ {
	export class $bog_moldoist_task_list extends $giper_baza_dict.with({
		Tasks: $giper_baza_list_link.to( ()=>  $bog_moldoist_task),
	}) {
	}

	
	export type $bog_moldoist_task_priorities = keyof ReturnType< $bog_moldoist_task_priority['priorityes'] >
	
	export class $bog_moldoist_task extends $giper_baza_dict.with({
		Title: $giper_baza_text,
		Descr: $giper_baza_text,
		Done: $giper_baza_atom_bool,
		SubTasks: $giper_baza_list_link.to( ()=>  $bog_moldoist_task),
		// Project: -- отд таблица
		Date: $giper_baza_atom_time,
		Priority: $giper_baza_atom.of($mol_schema_enum(Object.keys($bog_moldoist_task_priority.make({}).priorityes())as readonly $bog_moldoist_task_priorities[] ) ),
		// Comments: --- отд таблица
	}) {
	}

}
