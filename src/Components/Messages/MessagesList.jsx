import { useContext } from "react"
import { ContactContext } from "../../Context/ContactContext"

function MessagesList() {
    const {contact_selected, deleteMessageById} = useContext(ContactContext)
    if(contact_selected.messages.length === 0){
        return (
            <h2>Aun no hay historial de mensajes</h2>
        )
    }
    return (
        <div className="messages-list">
            {contact_selected.messages.map(
                (message) => {
                    return (
                        <div key={message.id} className={message.sendByMe ? "message-bubble sent" : "message-bubble received"}>
                            <p className="message-author">{message.sendByMe ? 'Tu' : contact_selected.name}</p>
                            <p className="message-content">{message.content}</p>
                            <button className="delete-message-btn" onClick={() => { deleteMessageById(message.id) }}>Eliminar</button>
                        </div>
                    )
                }
            )}
        </div>
    )
}

export default MessagesList