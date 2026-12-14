namespace $.$$ {
	export class $bog_moldoist extends $.$bog_moldoist {

		// тут мы создаем обьект хранилище для всего приложения на основе класса стораджа
		// без @mol_mem / из за него ошибка будет
		storage(){
			return this.$.$giper_baza_glob.home().land().Data( $bog_moldoist_storage )
		}
		
		@$mol_mem // TODO: task_input? \
		task_input(next?: string): string {
			return next ?? ''
		}
		
		tasks() {
			return this.storage().Tasks(null)?.remote_list()
		} 
		
		task_add(next?) { // сначала строка 29, потом next можно удалить, потому что не используется
			if (next) { // TODO: условие всегда true, потому что $mol_button::click всегда его передает 00
				this.storage().Tasks('auto').make()
				this.task_input("")
				return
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
