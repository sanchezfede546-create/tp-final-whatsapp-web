import { useContext, useState } from "react"
import MessagesList from "./MessagesList"
import { ContactContext } from "../../Context/ContactContext"

function Messages() {

    const {contact_selected, deleteMessageById, deleteAllMessages, createMessage} = useContext(ContactContext)

    function handleCreateMessage (event) {
        event.preventDefault()
        createMessage(event.target.message.value, true)
        event.target.reset()
    }
    return (
        <div className="messages-container">
            <div className="chat-toolbar">
                <button className="clear-history-btn" onClick={deleteAllMessages}>Eliminar historial</button>
            </div>
            <MessagesList />

            <form className="message-form" onSubmit={handleCreateMessage}>
                <textarea className="message-input" id="message" name="message" placeholder="Escribe un mensaje" />
                <button className="send-btn" type="submit">Enviar</button>
            </form>

        </div>
    )
}

export default Messages