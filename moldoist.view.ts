namespace $.$$ {
	export class $bog_moldoist extends $.$bog_moldoist {
		@$mol_mem // TODO: task_input? \
		task_input(next?: string): string {
			return next ?? ''
		}
		@$mol_mem // TODO: tasks? *boolean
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
		task_add(next?: Event | null) { // сначала строка 29, потом next можно удалить, потому что не используется
			if (next) { // TODO: условие всегда true, потому что $mol_button::click всегда его передает 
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
			if (next) { // то же что на строке 29
				// ага через атребут
				// <mol_page bog_moldoist="sidebar-open" mol_view>
				// 		<mol_view bog_moldoist_sidebar mol_view></mol_view>
				// </mol_page>
				
				// тут надо переписать на мол стайл вариант
				// лучше привязать класс сайдбара к полю, и переключать поле
				// условно class <= sidebar_class \active
				// override sidebar_class() {
				//		return this.sidebar_is_open() ? "active" : ""
				// }
				return this.sidebar_hidden(!this.sidebar_hidden())// насколько это верное решение ? я хз. но главное что работает
			}
			return null
		}
	}
}



// 
// function useSignal(defaultValue: number) { 
// 	let value = defaultValue
// 	return (new_value?: number) => {
// 		if (new_value === undefined) {
// 			console.log("get") 
// 				return value
// 		} else {
// 			value = new_value
// 			return value
// 		}
// 	}
// }
