
import React, { useState } from "react";
import "./ContactList.css";

const ContactList = ({
    contacts = [],
    updateContact,
    updateCallback,
    onCreateContact
}) => {

    const [deletingId, setDeletingId] = useState(null);
    const [deleteError, setDeleteError] = useState("");

    const getInitials = (firstName, lastName) => {
        return `${firstName?.charAt(0) || ""}${lastName?.charAt(0) || ""}`
            .toUpperCase();
    };


    // DELETE CONTACT
    const onDelete = async (id) => {

        const confirmed = window.confirm(
            "Are you sure you want to delete this contact?"
        );

        if (!confirmed) return;

        setDeletingId(id);
        setDeleteError("");

        try {

            const response = await fetch(
                `http://127.0.0.1:5000/delete_contact/${id}`,
                {
                    method: "DELETE"
                }
            );

            const result = await response.json().catch(() => ({}));

            // Accept any successful HTTP status (200-299)
            if (!response.ok) {
                throw new Error(
                    result.message || "Failed to delete contact"
                );
            }

            // Refresh the contact list immediately
            if (updateCallback) {
                await updateCallback();
            }

        } catch (error) {

            setDeleteError(error.message);

        } finally {

            setDeletingId(null);

        }
    };


    return (
        <div className="contact-page">

            <div className="contact-container">


                {/* HEADER */}
                <div className="contact-header">

                    <div>
                        <span className="header-tag">
                            CONTACT MANAGEMENT
                        </span>

                        <h1>My Contacts</h1>

                        <p>
                            Manage and organize all your contacts in one place.
                        </p>
                    </div>


                    {/* HEADER ACTIONS */}
                    <div className="contact-header-actions">

                        <div className="contact-count">
                            <span className="count-number">
                                {contacts.length}
                            </span>

                            <span className="count-label">
                                Total Contacts
                            </span>
                        </div>


                        {/* CREATE BUTTON */}
                        <button
                            className="create-contact-btn"
                            type="button"
                            onClick={onCreateContact}
                        >
                            <span className="create-icon">+</span>
                            Create New Contact
                        </button>

                    </div>

                </div>


                {/* CONTACT TABLE CARD */}
                <div className="contact-card">

                    <div className="card-heading">

                        <div>
                            <h2>Contact Directory</h2>
                            <p>Your saved contact information</p>
                        </div>

                        <span className="contact-badge">
                            {contacts.length} Contacts
                        </span>

                    </div>


                    {/* DELETE ERROR */}
                    {deleteError && (
                        <div className="contact-delete-error" role="alert">
                            {deleteError}
                        </div>
                    )}


                    {/* CONTACT TABLE */}
                    {contacts.length > 0 ? (

                        <div className="table-responsive">

                            <table className="contact-table">

                                <thead>
                                    <tr>
                                        <th>CONTACT</th>
                                        <th>EMAIL ADDRESS</th>
                                        <th>ACTIONS</th>
                                    </tr>
                                </thead>


                                <tbody>

                                    {contacts.map((contact) => (

                                        <tr key={contact.id}>

                                            <td>

                                                <div className="contact-info">

                                                    <div className="contact-avatar">
                                                        {getInitials(
                                                            contact.firstName,
                                                            contact.lastName
                                                        )}
                                                    </div>

                                                    <div className="contact-name">

                                                        <strong>
                                                            {contact.firstName}{" "}
                                                            {contact.lastName}
                                                        </strong>

                                                        <span>
                                                            Contact ID: #{contact.id}
                                                        </span>

                                                    </div>

                                                </div>

                                            </td>


                                            <td>
                                                <a
                                                    href={`mailto:${contact.email}`}
                                                    className="email-link"
                                                >
                                                    {contact.email}
                                                </a>
                                            </td>


                                            <td>

                                                <div className="action-group">

                                                    {/* UPDATE BUTTON */}
                                                    <button
                                                        type="button"
                                                        className="update-btn"
                                                        onClick={() =>
                                                            updateContact(contact)
                                                        }
                                                    >
                                                        <span>✎</span>
                                                        Update
                                                    </button>


                                                    {/* DELETE BUTTON */}
                                                    <button
                                                        type="button"
                                                        className="delete-btn"
                                                        disabled={deletingId === contact.id}
                                                        onClick={() =>
                                                            onDelete(contact.id)
                                                        }
                                                    >
                                                        <span>✕</span>

                                                        {deletingId === contact.id
                                                            ? "Deleting..."
                                                            : "Delete"}
                                                    </button>

                                                </div>

                                            </td>

                                        </tr>

                                    ))}

                                </tbody>

                            </table>

                        </div>

                    ) : (

                        <div className="empty-state">

                            <div className="empty-icon">👥</div>

                            <h3>No Contacts Found</h3>

                            <p>
                                Your contact list is currently empty.
                            </p>

                            <span>
                                Add a new contact to get started!
                            </span>

                        </div>

                    )}

                </div>


                {/* FOOTER */}
                <div className="footer-text">
                    Keeping your connections organized, one contact at a time.
                </div>

            </div>

        </div>
    );
};

export default ContactList;
