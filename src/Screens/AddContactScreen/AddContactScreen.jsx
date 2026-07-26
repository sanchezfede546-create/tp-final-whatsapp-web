import { useContext } from "react"
import { useNavigate, Link } from "react-router"
import WhatsappSidebar from "../../Components/WhatsappSidebar/WhatsappSidebar"
import { ContactContext } from "../../Context/ContactContext"

function AddContactScreen() {
    const { createContact } = useContext(ContactContext)
    const navigate = useNavigate()

    function handleSubmit(event) {
        event.preventDefault()
        createContact(event.target.name.value)
        navigate("/")
    }

    return (
        <div className="app-layout show-chat">
            <WhatsappSidebar />
            <div className="chat-area">
                <Link className="back-link" to="/">← Volver</Link>
                <h1>Agregar nuevo contacto</h1>
                <form className="add-contact-page-form" onSubmit={handleSubmit}>
                    <label htmlFor="name">Nombre del contacto:</label>
                    <input id="name" name="name" type="text" placeholder="Ej: Pedro López" required />
                    <button type="submit">Guardar contacto</button>
                </form>
            </div>
        </div>
    )
}

export default AddContactScreen