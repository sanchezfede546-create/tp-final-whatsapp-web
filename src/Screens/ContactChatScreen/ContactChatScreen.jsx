import React, { useContext } from 'react'
import { Link, useParams } from 'react-router'
import WhatsappSidebar from '../../Components/WhatsappSidebar/WhatsappSidebar'
import Messages from '../../Components/Messages/Messages'
import { ThemeContext } from '../../Context/ThemeContext'
import { ContactContext } from '../../Context/ContactContext'

const ContactChatScreen = () => {
    const {contact_selected} = useContext(ContactContext)
    if (!contact_selected) {
        return (
            <div className="app-layout show-chat">
                <WhatsappSidebar />
                <div className="chat-area">
                    <Link className="back-link" to="/">← Volver</Link>
                    <h2>Contacto no encontrado</h2>
                    <Link to="/">Volver a inicio</Link>
                </div>
            </div>
        )
    }
    return (
        <div className="app-layout show-chat">
            <WhatsappSidebar />
            <div className="chat-area">
                <Link className="back-link" to="/">← Volver</Link>
                <h1>{contact_selected.name}</h1>
                <Messages/>
            </div>
        </div>
    )
}

export default ContactChatScreen