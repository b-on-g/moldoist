namespace $.$$ {
	export class $bog_moldoist extends $.$bog_moldoist {
		@$mol_mem
		task_input(next?: string): string {
			return next ?? ''
		}
		@$mol_mem
		tasks(next?: Record<string, boolean>) {
			return next ?? {}
		} 
		
		@$mol_mem
		tasks_sub() {
			return {}
			// return Object.keys(this.tasks()).map(task => this.Task(task))
		}
		task_value(id: string) {
			return id
		}
		task_done(id : string, next?: boolean) {
			if (next === undefined) {
				return this.tasks()[id]
			}
			
			this.tasks({...this.tasks(), [id] : next})
			return next
		}
		// могу подсказать если интернетует
		task_add(next?: Event | null) {
			if (next) {
				this.tasks({...this.tasks(), [this.task_input()]: false})
				this.task_input("")
				return
			}
			return null
		}
		tasks_json() {
			return JSON.stringify(this.tasks(), null, 4)
		}
		sidebar_toggle(next?: Event | null) {
			if (next) {
				this.Sidebar().dom_node().classList.toggle('active')
			}
			return null
		}
	}
}
