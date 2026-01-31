function openWhatsApp() {
  const phone = "09161112862";
  const message = encodeURIComponent(
    "Hello Ten to Ten Restaurant, I would like to place an order."
  );
  window.open(`https://wa.me/${phone}?text=${message}`, "_blank");
}
