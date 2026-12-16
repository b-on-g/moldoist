namespace $.$$ {
	export class $bog_moldoist extends $.$bog_moldoist {

		// тут мы создаем обьект хранилище для всего приложения на основе класса стораджа
		// без @mol_mem / из за него ошибка будет
		storage(){
			return this.$.$giper_baza_glob.home().land().Data( $bog_moldoist_storage )
		}
		
		tasks() {
			return this.storage().Tasks(null)?.remote_list()
		} 
		task_add() {
			if (!this.tasks()) {
			
			} 
			return $giper_baza_list_link.make()
			
		}
		
	}
}
