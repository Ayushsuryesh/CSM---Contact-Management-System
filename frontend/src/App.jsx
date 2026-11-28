
import { useState, useEffect, useCallback } from "react";

import ContactList from "./ContactList";
import ContactForm from "./ContactForm";
import "./App.css";

function App() {

    const [contacts, setContacts] = useState([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [currentContact, setCurrentContact] = useState(null);
    const [loadError, setLoadError] = useState("");

    // Fetch contacts from Flask backend
    const fetchContacts = useCallback(async () => {
        try {
            const response = await fetch(
                "http://127.0.0.1:5000/contacts"
            );

            if (!response.ok) {
                throw new Error("Unable to fetch contacts");
            }

            const data = await response.json();

            setContacts(
                Array.isArray(data.contacts) ? data.contacts : []
            );

            setLoadError("");
            return true;

        } catch (error) {
            setLoadError(error.message);
            return false;
        }
    }, []);


    // Fetch contacts when application loads
    useEffect(() => {
        fetchContacts();
    }, [fetchContacts]);


    // Prevent background scrolling and support Escape key
    useEffect(() => {
        if (!isModalOpen) return;

        const previousOverflow = document.body.style.overflow;

        document.body.style.overflow = "hidden";

        const handleEscape = (event) => {
            if (event.key === "Escape") {
                closeModal();
            }
        };

        function closeModal() {
            setIsModalOpen(false);
            setCurrentContact(null);
        }

        window.addEventListener("keydown", handleEscape);

        return () => {
            document.body.style.overflow = previousOverflow;
            window.removeEventListener("keydown", handleEscape);
        };
    }, [isModalOpen]);


    // Close modal
    const closeModal = () => {
        setIsModalOpen(false);
        setCurrentContact(null);
    };


    // Open create contact modal
    const openCreateModal = () => {
        setCurrentContact(null);
        setIsModalOpen(true);
    };


    // Open update contact modal
    const openEditModal = (contact) => {
        setCurrentContact(contact);
        setIsModalOpen(true);
    };


    // Called after successfully creating or updating a contact
    const handleContactSaved = async () => {
        await fetchContacts();
        closeModal();
    };


    return (
        <>

            {/* CONTACT LIST */}
            {loadError && (
                <div className="app-error" role="alert">
                    {loadError}
                </div>
            )}

            <ContactList
                contacts={contacts}
                updateContact={openEditModal}
                updateCallback={fetchContacts}
                onCreateContact={openCreateModal}
            />


            {/* CREATE / UPDATE MODAL */}
            {isModalOpen && (

                <div
                    className="contact-modal-overlay"
                    onMouseDown={(event) => {
                        if (event.target === event.currentTarget) {
                            closeModal();
                        }
                    }}
                >

                    <div
                        className="contact-modal-dialog"
                        role="dialog"
                        aria-modal="true"
                        aria-label={
                            currentContact
                                ? "Update contact"
                                : "Create new contact"
                        }
                    >

                        {/* CLOSE BUTTON */}
                        <button
                            type="button"
                            className="contact-modal-close"
                            onClick={closeModal}
                            aria-label="Close modal"
                        >
                            &times;
                        </button>


                        {/* FORM */}
                        <ContactForm
                            key={currentContact?.id ?? "new-contact"}
                            existingContact={currentContact || {}}
                            updateCallback={handleContactSaved}
                            onCancel={closeModal}
                        />

                    </div>

                </div>
            )}

        </>
    );
}

export default App;
