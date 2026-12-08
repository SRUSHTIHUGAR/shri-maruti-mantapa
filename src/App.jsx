const handleBooking = async (e) => {
    e.preventDefault();
    const form = e.target;

    const bookingData = {
      name: form[0].value,
      phone: form[1].value,
      eventType: form[2].value,
      eventDate: form[3].value,
      location: form[4].value,
      guests: form[5].value,
      requirements: form[6].value,
    };

    try {
      const res = await fetch("https://shri-maruti-backend-2.onrender.com/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(bookingData),
      });

      if (res.ok) {
        
        const msg = `New Booking!%0AName: ${bookingData.name}%0APhone: ${bookingData.phone}%0AEvent: ${bookingData.eventType}%0ADate: ${bookingData.eventDate}%0ALocation: ${bookingData.location}%0AGuests: ${bookingData.guests}`;
        window.open(`https://wa.me/918867833469?text=${msg}`, "_blank");
        alert("Booking Successful! We will contact you soon!");
        form.reset();
      } else {
        alert("Booking Failed! Try again");
      }
    } catch (err) {
      alert("Server starting... Please try after 30 sec");
    }
  };
