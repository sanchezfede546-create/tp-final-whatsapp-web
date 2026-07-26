import React, { useContext } from 'react'
import { Link, useSearchParams } from 'react-router'
import { ContactContext } from '../../Context/ContactContext'

const WhatsappSidebar = () => {
    const {contacts} = useContext(ContactContext)
    const [searchParams, setSearchParams] = useSearchParams()

    const search = searchParams.get('search') || ''

    function handleSearchChange(event) {
        setSearchParams({ search: event.target.value })
    }

    const contacts_filtered = contacts.filter(
        (contact) => contact.name.toLowerCase().includes(search.toLowerCase())
    )

    return (
        <aside className="sidebar">
            <h2>Whatsapp</h2>
            <h3 className="sidebar-subtitle">Mensajes</h3>

            <input
                className="search-input"
                type="text"
                placeholder="Buscar contacto..."
                value={search}
                onChange={handleSearchChange}
            />

            <div className="contact-list">
                {
                    contacts_filtered.map(
                        (contact) => {
                            return (
                                <Link className="contact-item" to={`/contact/${contact.id}`} key={contact.id}>
                                    <h3>{contact.name}</h3>
                                    <p>{contact.lastMessage}</p>
                                </Link>
                            )
                        }
                    )
                }
            </div>

            <Link className="add-contact-link" to="/add-contact">Agregar Contacto</Link>
        </aside>
    )
}

export default WhatsappSidebar