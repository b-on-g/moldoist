namespace $.$$ {
	export class $bog_moldoist_task_row extends $.$bog_moldoist_task_row {

		
		task_title() {
			return this.task()?.Title( null )?.text() ?? ''
		}
		
	}
}
