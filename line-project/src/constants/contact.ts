/** Troque pelo número com DDI + DDD, só dígitos. Ex.: 5511999999999 */
export const WHATSAPP_NUMBER = "5500000000000";
export const INSTAGRAM_URL = "https://www.instagram.com/";
export const CONTACT_EMAIL = "contato@lineatelie.com";

export const whatsappUrl = (text?: string) => {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`;
  if (!text) return base;
  return `${base}?text=${encodeURIComponent(text)}`;
};
