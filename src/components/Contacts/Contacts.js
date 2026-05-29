import React, { useRef, useState } from "react";
import { Container, Form, Button, Alert } from "react-bootstrap";
import { FaPaperPlane } from "react-icons/fa";
import emailjs from "@emailjs/browser";

const SERVICE_ID = process.env.REACT_APP_EMAILJS_SERVICE_ID;
const TEMPLATE_ID = process.env.REACT_APP_EMAILJS_TEMPLATE_ID;
const PUBLIC_KEY = process.env.REACT_APP_EMAILJS_PUBLIC_KEY;

const Contacts = () => {
    const form = useRef();
    const [status, setStatus] = useState(null);
    const [sending, setSending] = useState(false);

    const sendEmail = (e) => {
        e.preventDefault();
        setStatus(null);

        if (!SERVICE_ID || !TEMPLATE_ID || !PUBLIC_KEY) {
            setStatus({
                type: "danger",
                message:
                    "Email is not configured yet. Add your EmailJS keys to a .env file (see .env.example).",
            });
            return;
        }

        setSending(true);

        emailjs
            .sendForm(SERVICE_ID, TEMPLATE_ID, form.current, PUBLIC_KEY)
            .then(() => {
                setStatus({
                    type: "success",
                    message: "Message sent! I will get back to you soon.",
                });
                form.current.reset();
            })
            .catch(() => {
                setStatus({
                    type: "danger",
                    message: "Could not send message. Please try again later.",
                });
            })
            .finally(() => {
                setSending(false);
            });
    };

    return (
        <div className="contacts">
            <Container className="tc form">
                <h1 className=" white tc">Contact me</h1>
                {status && (
                    <Alert variant={status.type} className="mb-3">
                        {status.message}
                    </Alert>
                )}
                <Form ref={form} className="tc" onSubmit={sendEmail}>
                    <Form.Group className="mb-2" controlId="formGroupName">
                        <Form.Control
                            required
                            type="text"
                            name="user_name"
                            placeholder="Full name"
                            size="lg"
                            id="fullName"
                            disabled={sending}
                        />
                    </Form.Group>
                    <Form.Group className="mb-2" controlId="formGroupEmail">
                        <Form.Control
                            required
                            type="email"
                            name="user_email"
                            placeholder="Email"
                            size="lg"
                            id="email"
                            disabled={sending}
                        />
                    </Form.Group>
                    <Form.Group className="mb-2" controlId="exampleForm.ControlTextarea1">
                        <Form.Control
                            required
                            as="textarea"
                            rows={8}
                            name="message"
                            placeholder="Message"
                            id="message"
                            disabled={sending}
                        />
                    </Form.Group>
                    <Form.Group className="mb-3 tc">
                        <Button
                            className="sendBtn tc"
                            type="submit"
                            variant="trasparent"
                            disabled={sending}
                        >
                            <FaPaperPlane className="sendIcon" />
                            <b>{sending ? "Sending..." : "Send"}</b>
                        </Button>
                    </Form.Group>
                </Form>
            </Container>
        </div>
    );
};

export default Contacts;
