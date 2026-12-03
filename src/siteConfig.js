// Central place to update contact details before publishing.

// Central place to update contact details before publishing.

// export const WHATSAPP_NUMBER = "+13524005170";
// export const WHATSAPP_MESSAGE =
//   "Hi Sean, I'm interested in EV financing options.";

// export const whatsappLink = (customMessage) => {
//   const message = encodeURIComponent(
//     customMessage || WHATSAPP_MESSAGE
//   );

//   return `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;
// };


// Central place to update contact details before publishing.

export const WHATSAPP_NUMBER = "+13524005170";
export const WHATSAPP_MESSAGE =
  "Hi Sean, I'm interested in EV financing options.";

export const whatsappLink = (customMessage) => {
  const message = encodeURIComponent(
    customMessage || WHATSAPP_MESSAGE
  );

  // "?&body=" works on both iOS and Android
  return `sms:${WHATSAPP_NUMBER}?&body=${message}`;
};