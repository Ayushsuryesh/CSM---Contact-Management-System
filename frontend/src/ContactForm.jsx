
import React, { useEffect, useState } from "react";
import "./ContactForm.css";

const ContactForm = ({
    existingContact = {},
    updateCallback,
    onContactCreated,
    onCancel
}) => {

    const updating = existingContact?.id != null;

    const [firstName, setFirstName] = useState(
        existingContact.firstName || ""
    );

    const [lastName, setLastName] = useState(
        existingContact.lastName || ""
    );

    const [email, setEmail] = useState(
        existingContact.email || ""
    );

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");


    // Keep form fields synchronized with selected contact
    useEffect(() => {

        setFirstName(existingContact?.firstName || "");
        setLastName(existingContact?.lastName || "");
        setEmail(existingContact?.email || "");

        setError("");
        setSuccess("");

    }, [
        existingContact?.id,
        existingContact?.firstName,
        existingContact?.lastName,
        existingContact?.email
    ]);


    // CREATE / UPDATE CONTACT
    const onSubmit = async (e) => {

        e.preventDefault();

        setError("");
        setSuccess("");

        const data = {
            firstName: firstName.trim(),
            lastName: lastName.trim(),
            email: email.trim()
        };

        setLoading(true);

        try {

            const url = updating
                ? `http://127.0.0.1:5000/update_contact/${existingContact.id}`
                : "http://127.0.0.1:5000/create_contact";

            const response = await fetch(url, {

                method: updating ? "PATCH" : "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify(data)

            });

            const result = await response.json().catch(() => ({}));

            if (!response.ok) {

                throw new Error(
                    result.message ||
                    result.error ||
                    "Unable to save contact."
                );

            }


            const message = updating
                ? "Contact updated successfully!"
                : "Contact created successfully!";

            setSuccess(message);


            // Notify parent component if provided
            if (!updating && onContactCreated) {
                onContactCreated(result);
            }


            // Refresh contacts and close modal
            if (updateCallback) {
                await updateCallback();
            }

        } catch (err) {

            setError(
                err.message || "Something went wrong. Please try again."
            );

        } finally {

            setLoading(false);

        }
    };


    return (

        <div className="contact-form-page">

            <div className="contact-form-container">


                {/* PAGE HEADER */}
                <div className="contact-form-header">

                    <div>

                        <span className="form-header-tag">
                            CONTACT MANAGEMENT
                        </span>

                        <h1>
                            {updating ? "Update Contact" : "Add New Contact"}
                        </h1>

                        <p>
                            {updating
                                ? "Update the details of your existing contact."
                                : "Expand your network by adding a new connection."}
                        </p>

                    </div>

                    <div className="form-header-icon">
                        ♙
                    </div>

                </div>


                {/* FORM CARD */}
                <div className="contact-form-card">

                    <div className="form-card-heading">

                        <div className="form-heading-icon">
                            ✦
                        </div>

                        <div>

                            <h2>
                                {updating
                                    ? "Edit Contact Information"
                                    : "Contact Information"}
                            </h2>

                            <p>
                                Enter the contact details below.
                            </p>

                        </div>

                    </div>


                    {/* SUCCESS MESSAGE */}
                    {success && (
                        <div className="form-alert form-success">
                            <span>✓</span>
                            {success}
                        </div>
                    )}


                    {/* ERROR MESSAGE */}
                    {error && (
                        <div className="form-alert form-error">
                            <span>!</span>
                            {error}
                        </div>
                    )}


                    {/* CONTACT FORM */}
                    <form
                        className="modern-contact-form"
                        onSubmit={onSubmit}
                    >

                        <div className="form-section-title">
                            PERSONAL DETAILS
                        </div>


                        {/* FIRST AND LAST NAME */}
                        <div className="form-fields-grid">

                            <div className="form-field">

                                <label htmlFor="firstName">
                                    First Name <span>*</span>
                                </label>

                                <div className="input-wrapper">

                                    <span className="input-icon">
                                        ♙
                                    </span>

                                    <input
                                        type="text"
                                        id="firstName"
                                        placeholder="Enter first name"
                                        value={firstName}
                                        onChange={(e) =>
                                            setFirstName(e.target.value)
                                        }
                                        maxLength={100}
                                        autoComplete="given-name"
                                        required
                                    />

                                </div>

                            </div>


                            <div className="form-field">

                                <label htmlFor="lastName">
                                    Last Name <span>*</span>
                                </label>

                                <div className="input-wrapper">

                                    <span className="input-icon">
                                        ♙
                                    </span>

                                    <input
                                        type="text"
                                        id="lastName"
                                        placeholder="Enter last name"
                                        value={lastName}
                                        onChange={(e) =>
                                            setLastName(e.target.value)
                                        }
                                        maxLength={100}
                                        autoComplete="family-name"
                                        required
                                    />

                                </div>

                            </div>

                        </div>


                        {/* EMAIL FIELD */}
                        <div className="form-field email-field">

                            <label htmlFor="email">
                                Email Address <span>*</span>
                            </label>

                            <div className="input-wrapper">

                                <span className="input-icon">
                                    ✉
                                </span>

                                <input
                                    type="email"
                                    id="email"
                                    placeholder="example@email.com"
                                    value={email}
                                    onChange={(e) =>
                                        setEmail(e.target.value)
                                    }
                                    maxLength={254}
                                    autoComplete="email"
                                    required
                                />

                            </div>

                            <small>
                                We'll use this email address to identify your contact.
                            </small>

                        </div>


                        {/* FORM ACTIONS */}
                        <div className="form-actions">

                            {onCancel && (

                                <button
                                    type="button"
                                    className="form-cancel-btn"
                                    onClick={onCancel}
                                    disabled={loading}
                                >
                                    Cancel
                                </button>

                            )}


                            <button
                                type="submit"
                                className="form-submit-btn"
                                disabled={loading}
                            >

                                {loading ? (

                                    <>
                                        <span className="button-spinner"></span>

                                        {updating
                                            ? "Updating..."
                                            : "Creating..."}
                                    </>

                                ) : (

                                    <>
                                        <span>{updating ? "✓" : "+"}</span>

                                        {updating
                                            ? "Save Changes"
                                            : "Create Contact"}
                                    </>

                                )}

                            </button>

                        </div>

                    </form>

                </div>


                {/* FOOTER */}
                <div className="form-footer">
                    <span>✦</span>
                    Keep your connections organized, one contact at a time.
                </div>

            </div>

        </div>

    );
};

export default ContactForm;
