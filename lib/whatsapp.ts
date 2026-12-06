const MEMORY_MAKERS_WHATSAPP_NUMBER = '917000016941';

export function productEnquiryHref(productName: string) {
  const message = `Hi Memory Makers, I'm interested in ${productName}. Please share more details.`;
  return `https://wa.me/${MEMORY_MAKERS_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
