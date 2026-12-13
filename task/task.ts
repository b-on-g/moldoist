namespace $ {
	export class $bog_moldoist_task extends $giper_baza_dict.with({
		Title: $giper_baza_text,
		Descr: $giper_baza_text,
		Tasks: $giper_baza_list_link.to( ()=>  $bog_moldoist_task),
		// Project: -- отд таблица
		Date: $giper_baza_atom_time,
		Priority: $giper_baza_atom.of($mol_schema_enum(Object.keys($bog_moldoist_task_priority.make({}).priorityes()))),
		// Comments: --- отд таблица
	}) {
	}

}
