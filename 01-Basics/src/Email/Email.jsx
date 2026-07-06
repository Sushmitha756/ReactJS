import React, { useRef, useState } from 'react';
import emailjs from '@emailjs/browser';
import './Email.css';

const Email = () => {
  const form = useRef();
  const [status, setStatus] = useState('');

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        'service_9tafpid',
        'template_lqpp95b',
        form.current,
        {
          publicKey: 'fSB_wfM2v6awp5j_J',
        }
      )
      .then(
        () => {
          alert('Message sent successfully!');
          form.current.reset();
        },
        () => {
          setStatus('Failed to send message!');
        }
      );
  };

  return (
    <div>
      <form ref={form} onSubmit={sendEmail}>
        <label>Name</label>
        <input type="text" name="user_name" />

        <label>Email</label>
        <input type="email" name="user_email" />

        <label>Message</label>
        <textarea name="message" />

        <input type="submit" value="Send" />
      </form>

      <p>{status}</p>
    </div>
  );
};

export default Email;