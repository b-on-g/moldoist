namespace $.$$ {
	export class $bog_moldoist_task_list extends $.$bog_moldoist_task_list {

		task_rows() {
			return this.tasks().map(task => this.Row( task )  )
		}
		
		task( task: $bog_moldoist_task ) {
			return task
		}
		
	}
}
