import { useContext } from "react"
import WhatsappSidebar from "../../Components/WhatsappSidebar/WhatsappSidebar"
import { ContactContext } from "../../Context/ContactContext"

function HomeScreen (){
    return (
        <div className="app-layout show-list">
            <WhatsappSidebar/>
            <div className="chat-area">
                <p>Seleccioná un contacto para empezar a chatear</p>
            </div>
        </div>
    )
}

export default HomeScreen