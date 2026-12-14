namespace $.$$ {
	export class $bog_moldoist_task_row extends $.$bog_moldoist_task_row {
		
		@$mol_mem
		task_input(next?: string): string {
			return next ?? ''
		}
		
		task_add(next?) {
			if (next) { 
				this.storage().Tasks('auto').make()
				this.task_input("")
				return
			}
			return null
		}
	}
}


