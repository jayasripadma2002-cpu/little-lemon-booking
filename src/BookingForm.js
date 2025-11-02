import React, { useState } from 'react';

function BookingForm() {
  const [form, setForm] = useState({ name: '', date: '', time: '', guests: '' });
  const [errors, setErrors] = useState({});
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };
  const validate = () => {
    let errs = {};
    if (!form.name) errs.name = 'Name required';
    if (!form.date || new Date(form.date) < new Date()) errs.date = 'Choose a valid future date';
    if (!form.time) errs.time = 'Time required';
    if (!form.guests || form.guests < 1 || form.guests > 8) errs.guests = 'Guests: 1-8 allowed';
    return errs;
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length === 0) {
      alert('Booking successful!');
    }
  };
  return (
    <form aria-label="Table Booking Form" onSubmit={handleSubmit}>
      <h2>Book a Table</h2>
      <div>
        <label htmlFor="name">Name</label>
        <input name="name" id="name" value={form.name} onChange={handleChange} aria-label="Full Name" required />
        {errors.name && <span>{errors.name}</span>}
      </div>
      <div>
        <label htmlFor="date">Date</label>
        <input name="date" id="date" type="date" value={form.date} onChange={handleChange} aria-label="Date" required />
        {errors.date && <span>{errors.date}</span>}
      </div>
      <div>
        <label htmlFor="time">Time</label>
        <input name="time" id="time" type="time" value={form.time} onChange={handleChange} aria-label="Time" required />
        {errors.time && <span>{errors.time}</span>}
      </div>
      <div>
        <label htmlFor="guests">Guests</label>
        <input name="guests" id="guests" type="number" min="1" max="8" value={form.guests} onChange={handleChange} aria-label="Number of Guests" required />
        {errors.guests && <span>{errors.guests}</span>}
      </div>
      <button type="submit">Book Table</button>
    </form>
  );
}

export default BookingForm;
