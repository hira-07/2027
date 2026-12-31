function shareWhatsApp() {
  const message =
    "🎉 শুভ নৱবৰ্ষ ২০২৭! 🎉\n\n" +
    "ASOMI ENTERPRISEৰ তৰফৰ পৰা " +
    "নৱবৰ্ষৰ আন্তৰিক শুভেচ্ছা। ❤️\n\n" +
    "Visit our New Year Greeting:\n" +
    window.location.href;

  window.open(
    "https://wa.me/?text=" + encodeURIComponent(message),
    "_blank"
  );
}
